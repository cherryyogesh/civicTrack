import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth/session';
import { Roles } from '@/lib/types';

export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const targetMuniId = searchParams.get('municipalityId') || session.municipalityId;

    if (!targetMuniId && session.role !== Roles.STATE_ADMIN && session.role !== Roles.SYSTEM_ADMIN) {
      return NextResponse.json({ error: 'Municipality context required' }, { status: 400 });
    }

    const whereMuni = targetMuniId ? { municipalityId: targetMuniId } : {};

    const [allComplaints, employees, wards] = await Promise.all([
      db.complaint.findMany({
        where: whereMuni,
        include: {
          category: true,
          ward: true,
          assignedEmployee: {
            select: { id: true, name: true, employeeId: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      db.user.findMany({
        where: {
          ...whereMuni,
          role: Roles.FIELD_EMPLOYEE,
        },
        select: {
          id: true,
          name: true,
          employeeId: true,
          phone: true,
          assignedWork: {
            where: { status: { notIn: ['RESOLVED', 'CLOSED'] } },
            select: { id: true },
          },
        },
      }),
      db.ward.findMany({
        where: targetMuniId ? { municipalityId: targetMuniId } : {},
      }),
    ]);

    const counts = {
      total: allComplaints.length,
      registered: allComplaints.filter((c) => c.status === 'REGISTERED').length,
      assigned: allComplaints.filter((c) => c.status === 'ASSIGNED').length,
      inProgress: allComplaints.filter((c) => c.status === 'IN_PROGRESS').length,
      completionSubmitted: allComplaints.filter((c) => c.status === 'COMPLETION_SUBMITTED').length,
      resolved: allComplaints.filter((c) => c.status === 'RESOLVED').length,
      reopened: allComplaints.filter((c) => c.status === 'REOPENED').length,
      overdue: allComplaints.filter((c) => c.slaStatus === 'OVERDUE' || c.slaStatus === 'ESCALATED').length,
    };

    const employeeWorkload = employees.map((emp) => ({
      id: emp.id,
      name: emp.name,
      employeeId: emp.employeeId,
      phone: emp.phone,
      activeCount: emp.assignedWork.length,
    }));

    return NextResponse.json({
      success: true,
      counts,
      complaints: allComplaints,
      employees: employeeWorkload,
      wards,
    });
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: 'Failed to fetch municipal dashboard data', details: errorMsg }, { status: 500 });
  }
}
