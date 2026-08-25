import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { generateUniqueTrackingCode } from '@/lib/complaints/tracking';
import { resolveJurisdiction } from '@/lib/gis/jurisdiction';
import { logAuditEvent } from '@/lib/audit/logger';
import { detectPossibleDuplicates } from '@/lib/complaints/duplicate';
import { ComplaintStatuses, SlaStatuses } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { categoryId, description, photoUrl, latitude, longitude, accuracy, addressText } = body;

    if (!categoryId || !photoUrl || latitude === undefined || longitude === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: categoryId, photoUrl, latitude, longitude' },
        { status: 400 }
      );
    }

    // 1. Resolve Jurisdiction via GIS Engine
    const jurisdiction = await resolveJurisdiction(latitude, longitude);

    // 2. Lookup Category & Default SLA
    const category = await db.complaintCategory.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      return NextResponse.json({ error: 'Invalid complaint category' }, { status: 400 });
    }

    const slaHours = category.defaultSlaHours || 48;
    const deadline = new Date(Date.now() + slaHours * 3600 * 1000);

    // 3. Generate Public Tracking Code
    const trackingCode = await generateUniqueTrackingCode('AP');

    // 4. Check potential duplicates
    const duplicates = await detectPossibleDuplicates(categoryId, latitude, longitude, 150);
    const isDuplicate = duplicates.length > 0;

    // 5. Create Complaint Record
    const complaint = await db.complaint.create({
      data: {
        publicTrackingCode: trackingCode,
        categoryId,
        description: description ? String(description).slice(0, 500) : null,
        photoUrl,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        accuracy: accuracy ? parseFloat(accuracy) : null,
        addressText: addressText || `${jurisdiction.wardName || 'Area'}, ${jurisdiction.municipalityName || 'Municipality'}`,
        municipalityId: jurisdiction.municipalityId || null,
        wardId: jurisdiction.wardId || null,
        status: jurisdiction.routingStatus === 'ROUTING_REVIEW_REQUIRED' ? ComplaintStatuses.ROUTING_REVIEW_REQUIRED : ComplaintStatuses.REGISTERED,
        slaHours,
        deadline,
        slaStatus: SlaStatuses.ON_TIME,
        isDuplicate,
      },
      include: {
        category: true,
        municipality: true,
        ward: true,
      },
    });

    // 6. Audit Trail
    await logAuditEvent({
      actorRole: 'CITIZEN_PUBLIC',
      action: 'CREATE_COMPLAINT',
      entity: 'COMPLAINT',
      entityId: complaint.id,
      metadata: {
        trackingCode,
        categoryId,
        latitude,
        longitude,
        routingStatus: jurisdiction.routingStatus,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Complaint successfully registered',
        complaint: {
          id: complaint.id,
          publicTrackingCode: complaint.publicTrackingCode,
          categoryName: complaint.category.name,
          municipalityName: complaint.municipality?.name || 'Unassigned Jurisdiction',
          wardName: complaint.ward?.name || 'Unassigned Ward',
          status: complaint.status,
          createdAt: complaint.createdAt,
          deadline: complaint.deadline,
        },
        possibleDuplicates: duplicates,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error('Error creating complaint:', errorMsg);
    return NextResponse.json({ error: 'Failed to process complaint creation', details: errorMsg }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const municipalityId = searchParams.get('municipalityId');
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit') || '50', 10);

    const whereClause: Record<string, unknown> = {};
    if (municipalityId) whereClause.municipalityId = municipalityId;
    if (status) whereClause.status = status;

    const complaints = await db.complaint.findMany({
      where: whereClause,
      include: {
        category: true,
        municipality: true,
        ward: true,
        assignedEmployee: {
          select: { id: true, name: true, employeeId: true, phone: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });

    return NextResponse.json({ success: true, count: complaints.length, complaints });
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: 'Failed to fetch complaints', details: errorMsg }, { status: 500 });
  }
}
