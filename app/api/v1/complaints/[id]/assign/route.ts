import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth/session';
import { logAuditEvent } from '@/lib/audit/logger';
import { ComplaintStatuses, Roles } from '@/lib/types';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();
    if (!session || (session.role !== Roles.MUNICIPAL_HEAD && session.role !== Roles.STATE_ADMIN)) {
      return NextResponse.json({ error: 'Unauthorized. Municipal Head access required.' }, { status: 403 });
    }

    const { id } = params;
    const body = await req.json();
    const { employeeId, priority, slaHours, internalInstructions } = body;

    const complaint = await db.complaint.findUnique({
      where: { id },
    });

    if (!complaint) {
      return NextResponse.json({ error: 'Complaint not found' }, { status: 404 });
    }

    // Verify jurisdiction isolation
    if (session.role === Roles.MUNICIPAL_HEAD && complaint.municipalityId !== session.municipalityId) {
      return NextResponse.json({ error: 'Access denied: Jurisdiction mismatch.' }, { status: 403 });
    }

    const newPriority = priority || complaint.priority;
    const effectiveSla = slaHours ? parseInt(slaHours, 10) : complaint.slaHours;
    const deadline = new Date(Date.now() + effectiveSla * 3600 * 1000);

    const updatedComplaint = await db.complaint.update({
      where: { id },
      data: {
        assignedEmployeeId: employeeId,
        priority: newPriority,
        slaHours: effectiveSla,
        deadline,
        status: ComplaintStatuses.ASSIGNED,
      },
      include: {
        assignedEmployee: true,
      },
    });

    // Record Work Update / History
    if (employeeId) {
      await db.workUpdate.create({
        data: {
          complaintId: complaint.id,
          employeeId: session.id,
          status: ComplaintStatuses.ASSIGNED,
          notes: internalInstructions || `Assigned to officer ${updatedComplaint.assignedEmployee?.name}`,
        },
      });
    }

    // Audit Trail
    await logAuditEvent({
      actorId: session.id,
      actorRole: session.role,
      action: 'ASSIGN_COMPLAINT',
      entity: 'COMPLAINT',
      entityId: complaint.id,
      metadata: {
        assignedToEmployeeId: employeeId,
        priority: newPriority,
        slaHours: effectiveSla,
      },
    });

    return NextResponse.json({ success: true, complaint: updatedComplaint });
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: 'Failed to assign complaint', details: errorMsg }, { status: 500 });
  }
}
