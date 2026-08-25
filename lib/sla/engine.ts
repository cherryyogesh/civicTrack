import { SlaStatuses, SlaStatusType } from '@/lib/types';
import { db } from '@/lib/db';

export interface SlaCalculation {
  deadline: Date;
  slaStatus: SlaStatusType;
  hoursRemaining: number;
}

export function calculateSlaStatus(deadline: Date, isResolved: boolean): SlaCalculation {
  const now = new Date();
  const diffMs = deadline.getTime() - now.getTime();
  const hoursRemaining = Math.round(diffMs / (1000 * 60 * 60));

  if (isResolved) {
    return { deadline, slaStatus: SlaStatuses.ON_TIME, hoursRemaining };
  }

  if (hoursRemaining < 0) {
    return { deadline, slaStatus: SlaStatuses.OVERDUE, hoursRemaining };
  }

  if (hoursRemaining <= 6) {
    return { deadline, slaStatus: SlaStatuses.APPROACHING_DEADLINE, hoursRemaining };
  }

  return { deadline, slaStatus: SlaStatuses.ON_TIME, hoursRemaining };
}

export async function processSlaEscalations() {
  const now = new Date();

  // Find complaints that are past deadline and not resolved
  const breachedComplaints = await db.complaint.findMany({
    where: {
      status: {
        notIn: ['RESOLVED', 'CLOSED'],
      },
      deadline: {
        lt: now,
      },
      slaStatus: {
        not: SlaStatuses.ESCALATED,
      },
    },
    include: {
      category: true,
      municipality: true,
    },
  });

  const escalationsCreated = [];

  for (const complaint of breachedComplaints) {
    // Update complaint SLA status to ESCALATED
    await db.complaint.update({
      where: { id: complaint.id },
      data: { slaStatus: SlaStatuses.ESCALATED },
    });

    // Create Escalation audit record
    const escalation = await db.escalation.create({
      data: {
        complaintId: complaint.id,
        level: 2,
        triggerReason: `SLA breach detected for ${complaint.category.name} (${complaint.publicTrackingCode}). Overdue by ${Math.abs(
          Math.round((now.getTime() - complaint.deadline.getTime()) / (1000 * 3600))
        )} hours.`,
        recipientRole: 'MUNICIPAL_HEAD',
        status: 'ACTIVE',
      },
    });

    // Log in Audit Trail
    await db.auditLog.create({
      data: {
        actorRole: 'SYSTEM_SLA_ENGINE',
        action: 'SLA_ESCALATED',
        entity: 'COMPLAINT',
        entityId: complaint.id,
        metadataJson: JSON.stringify({
          trackingCode: complaint.publicTrackingCode,
          deadline: complaint.deadline.toISOString(),
          escalatedAt: now.toISOString(),
        }),
      },
    });

    escalationsCreated.push(escalation);
  }

  return escalationsCreated;
}
