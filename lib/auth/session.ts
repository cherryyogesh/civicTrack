import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { RoleType, Roles } from '@/lib/types';

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: RoleType;
  employeeId?: string | null;
  municipalityId?: string | null;
  departmentId?: string | null;
}

const SESSION_COOKIE_NAME = 'civictrack_session';

export async function hashPassword(plainText: string): Promise<string> {
  return await bcrypt.hash(plainText, 10);
}

export async function verifyPassword(plainText: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(plainText, hash);
}

export function encodeSession(session: UserSession): string {
  const payload = JSON.stringify(session);
  return Buffer.from(payload).toString('base64');
}

export function decodeSession(token: string): UserSession | null {
  try {
    const payload = Buffer.from(token, 'base64').toString('utf-8');
    return JSON.parse(payload) as UserSession;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<UserSession | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return decodeSession(token);
}

export async function setSession(session: UserSession) {
  const cookieStore = cookies();
  const token = encodeSession(session);
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearSession() {
  const cookieStore = cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export function checkJurisdictionAccess(
  session: UserSession,
  targetMunicipalityId?: string | null
): boolean {
  if (session.role === Roles.STATE_ADMIN || session.role === Roles.SYSTEM_ADMIN) {
    return true;
  }
  if (session.role === Roles.MUNICIPAL_HEAD || session.role === Roles.FIELD_EMPLOYEE) {
    if (!targetMunicipalityId || !session.municipalityId) return false;
    return session.municipalityId === targetMunicipalityId;
  }
  return false;
}
