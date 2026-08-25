import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { logAuditEvent } from '@/lib/audit/logger';
import { ComplaintStatuses } from '@/lib/types';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await req.json();
    const { isResolved, rejectionReason, photoUrl, rating, feedback } = body;

    const complaint = await db.complaint.findFirst({
      where: {
        OR: [{ id }, { publicTrackingCode: id }],
      },
    });

    if (!complaint) {
      return NextResponse.json({ error: 'Complaint not found' }, { status: 404 });
    }

    const nextStatus = isResolved ? ComplaintStatuses.RESOLVED : ComplaintStatuses.REOPENED;

    const verification = await db.citizenVerification.create({
      data: {
        complaintId: complaint.id,
        isResolved: Boolean(isResolved),
        rejectionReason: !isResolved ? rejectionReason : null,
        photoUrl: photoUrl || null,
        rating: isResolved && rating ? parseInt(rating, 10) : null,
        feedback: feedback || null,
      },
    });

    const updatedComplaint = await db.complaint.update({
      where: { id: complaint.id },
      data: {
        status: nextStatus,
        isRecurring: !isResolved,
      },
    });

    // Audit Log
    await logAuditEvent({
      actorRole: 'CITIZEN_PUBLIC',
      action: isResolved ? 'CITIZEN_VERIFY_RESOLVED' : 'CITIZEN_REOPEN_COMPLAINT',
      entity: 'COMPLAINT',
      entityId: complaint.id,
      metadata: {
        isResolved,
        rating,
        rejectionReason,
      },
    });

    return NextResponse.json({
      success: true,
      message: isResolved ? 'Thank you! Complaint marked as Resolved.' : 'Complaint reopened and returned to municipal queue.',
      complaint: updatedComplaint,
      verification,
    });
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: 'Failed to record citizen verification', details: errorMsg }, { status: 500 });
  }
}
