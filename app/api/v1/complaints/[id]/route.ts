import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const complaint = await db.complaint.findFirst({
      where: {
        OR: [{ id: id }, { publicTrackingCode: id }],
      },
      include: {
        category: true,
        municipality: true,
        ward: true,
        department: true,
        assignedEmployee: {
          select: { id: true, name: true, employeeId: true, phone: true },
        },
        workUpdates: {
          include: {
            employee: {
              select: { name: true, employeeId: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        verifications: {
          orderBy: { createdAt: 'desc' },
        },
        escalations: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!complaint) {
      return NextResponse.json({ error: 'Complaint not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, complaint });
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: 'Failed to fetch complaint details', details: errorMsg },
      { status: 500 }
    );
  }
}
