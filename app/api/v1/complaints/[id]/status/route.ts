import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth/session';
import { logAuditEvent } from '@/lib/audit/logger';
import { generateEvidenceHash } from '@/lib/security/evidence-hash';
import { ComplaintStatuses, Roles } from '@/lib/types';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { id } = params;
    const body = await req.json();
    const { action, status, notes, photoUrl } = body;

    const complaint = await db.complaint.findUnique({
      where: { id },
    });

    if (!complaint) {
      return NextResponse.json({ error: 'Complaint not found' }, { status: 404 });
    }

    let nextStatus = status || complaint.status;
    let evidenceHash: string | undefined = undefined;

    if (action === 'START_WORK') {
      nextStatus = ComplaintStatuses.IN_PROGRESS;
    } else if (action === 'SUBMIT_COMPLETION') {
      if (!photoUrl) {
        return NextResponse.json({ error: 'Completion evidence photo is mandatory' }, { status: 400 });
      }
      nextStatus = ComplaintStatuses.COMPLETION_SUBMITTED;
      evidenceHash = generateEvidenceHash(`${photoUrl}-${session.id}-${Date.now()}`);
    } else if (action === 'APPROVE_COMPLETION') {
      if (session.role !== Roles.MUNICIPAL_HEAD && session.role !== Roles.STATE_ADMIN) {
        return NextResponse.json({ error: 'Only Municipal Head can approve completion' }, { status: 403 });
      }
      nextStatus = ComplaintStatuses.UNDER_VERIFICATION;
    } else if (action === 'RETURN_FOR_CORRECTION') {
      if (session.role !== Roles.MUNICIPAL_HEAD && session.role !== Roles.STATE_ADMIN) {
        return NextResponse.json({ error: 'Only Municipal Head can return work' }, { status: 403 });
      }
      nextStatus = ComplaintStatuses.IN_PROGRESS;
    }

    const updatedComplaint = await db.complaint.update({
      where: { id },
      data: { status: nextStatus },
    });

    // Record Work Update record
    await db.workUpdate.create({
      data: {
        complaintId: complaint.id,
        employeeId: session.id,
        status: nextStatus,
        notes: notes || `Status changed to ${nextStatus}`,
        photoUrl: photoUrl || null,
        evidenceHash: evidenceHash || null,
      },
    });

    // Audit Log
    await logAuditEvent({
      actorId: session.id,
      actorRole: session.role,
      action: `STATUS_CHANGE_${action || nextStatus}`,
      entity: 'COMPLAINT',
      entityId: complaint.id,
      metadata: {
        oldStatus: complaint.status,
        newStatus: nextStatus,
        evidenceHash,
      },
    });

    return NextResponse.json({ success: true, complaint: updatedComplaint });
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: 'Failed to update complaint status', details: errorMsg }, { status: 500 });
  }
}
