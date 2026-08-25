import { db } from '@/lib/db';

export interface AuditParams {
  actorId?: string | null;
  actorRole: string;
  action: string;
  entity: string;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
}

export async function logAuditEvent({
  actorId,
  actorRole,
  action,
  entity,
  entityId,
  metadata,
}: AuditParams) {
  try {
    return await db.auditLog.create({
      data: {
        actorId: actorId || null,
        actorRole,
        action,
        entity,
        entityId: entityId || null,
        metadataJson: metadata ? JSON.stringify(metadata) : null,
      },
    });
  } catch (error) {
    console.error('Failed to write audit log entry:', error);
  }
}
