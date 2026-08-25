import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { clearSession, setSession, verifyPassword } from '@/lib/auth/session';
import { logAuditEvent } from '@/lib/audit/logger';
import { RoleType } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const user = await db.user.findUnique({
      where: { email: String(email).trim().toLowerCase() },
    });

    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const isMatch = await verifyPassword(password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const sessionPayload = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role as RoleType,
      employeeId: user.employeeId,
      municipalityId: user.municipalityId,
      departmentId: user.departmentId,
    };

    await setSession(sessionPayload);

    await logAuditEvent({
      actorId: user.id,
      actorRole: user.role,
      action: 'LOGIN_SUCCESS',
      entity: 'USER',
      entityId: user.id,
    });

    return NextResponse.json({
      success: true,
      message: 'Login successful',
      user: sessionPayload,
    });
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: 'Authentication failed', details: errorMsg }, { status: 500 });
  }
}

export async function DELETE() {
  await clearSession();
  return NextResponse.json({ success: true, message: 'Logged out successfully' });
}
