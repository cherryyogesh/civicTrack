import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding CivicTrack V2.0 Database...');

  // Clean existing data
  await prisma.auditLog.deleteMany({});
  await prisma.escalation.deleteMany({});
  await prisma.citizenVerification.deleteMany({});
  await prisma.workUpdate.deleteMany({});
  await prisma.complaint.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.department.deleteMany({});
  await prisma.ward.deleteMany({});
  await prisma.municipality.deleteMany({});
  await prisma.district.deleteMany({});
  await prisma.complaintCategory.deleteMany({});
  await prisma.systemSetting.deleteMany({});

  // 1. Complaint Categories
  const categories = await Promise.all([
    prisma.complaintCategory.create({
      data: {
        code: 'GARBAGE',
        name: 'Garbage & Waste Accumulation',
        nameTelugu: 'చెత్త & వ్యర్థాల తొలగింపు',
        icon: 'Trash2',
        defaultSlaHours: 24,
      },
    }),
    prisma.complaintCategory.create({
      data: {
        code: 'DRAINAGE',
        name: 'Drainage Overflow & Sewage',
        nameTelugu: 'డ్రైనేజీ మురుగునీటి సమస్య',
        icon: 'Droplets',
        defaultSlaHours: 36,
      },
    }),
    prisma.complaintCategory.create({
      data: {
        code: 'WATER',
        name: 'Drinking Water Pipeline Leakage',
        nameTelugu: 'మంచినీటి పైప్‌లైన్ లీకేజీ',
        icon: 'GlassWater',
        defaultSlaHours: 24,
      },
    }),
    prisma.complaintCategory.create({
      data: {
        code: 'ROAD',
        name: 'Road Potholes & Surface Damage',
        nameTelugu: 'రోడ్డు గుంతలు & దెబ్బతిన్న రహదారి',
        icon: 'Construction',
        defaultSlaHours: 72,
      },
    }),
    prisma.complaintCategory.create({
      data: {
        code: 'STREETLIGHT',
        name: 'Faulty / Non-functional Streetlight',
        nameTelugu: 'వీధి దీపాల రిపేరు',
        icon: 'Lightbulb',
        defaultSlaHours: 24,
      },
    }),
    prisma.complaintCategory.create({
      data: {
        code: 'PUBLIC_SANITATION',
        name: 'Public Sanitation & Toilet Maintenance',
        nameTelugu: 'పబ్లిక్ టాయిలెట్ పరిశుభ్రత',
        icon: 'Building2',
        defaultSlaHours: 12,
      },
    }),
    prisma.complaintCategory.create({
      data: {
        code: 'FALLEN_TREE',
        name: 'Fallen Tree / Road Obstruction',
        nameTelugu: 'చెట్టు విరిగిపడటం / మార్గం అడ్డంకి',
        icon: 'TreePine',
        defaultSlaHours: 12,
      },
    }),
    prisma.complaintCategory.create({
      data: {
        code: 'OTHER',
        name: 'Other Municipal Service Grievance',
        nameTelugu: 'ఇతర మున్సిపల్ సమస్యలు',
        icon: 'HelpCircle',
        defaultSlaHours: 48,
      },
    }),
  ]);

  // 2. Districts & Municipalities
  const distNtr = await prisma.district.create({
    data: { name: 'NTR District', stateName: 'Andhra Pradesh', code: 'DIST-NTR' },
  });
  const distVizag = await prisma.district.create({
    data: { name: 'Visakhapatnam District', stateName: 'Andhra Pradesh', code: 'DIST-VZG' },
  });

  const muniVza = await prisma.municipality.create({
    data: {
      name: 'Vijayawada Municipal Corporation (VMC)',
      districtId: distNtr.id,
      code: 'MUNI-VZA',
    },
  });

  const muniVizag = await prisma.municipality.create({
    data: {
      name: 'Greater Visakhapatnam Municipal Corporation (GVMC)',
      districtId: distVizag.id,
      code: 'MUNI-GVMC',
    },
  });

  // Wards with bounding polygons
  const ward1 = await prisma.ward.create({
    data: {
      wardNumber: 12,
      name: 'Governorpet Ward 12',
      municipalityId: muniVza.id,
      polygonBounds: JSON.stringify([
        [16.5062, 80.648],
        [16.512, 80.655],
        [16.502, 80.66],
        [16.498, 80.65],
      ]),
    },
  });

  const ward2 = await prisma.ward.create({
    data: {
      wardNumber: 15,
      name: 'Mughalrajpuram Ward 15',
      municipalityId: muniVza.id,
      polygonBounds: JSON.stringify([
        [16.5, 80.65],
        [16.508, 80.662],
        [16.495, 80.67],
        [16.49, 80.655],
      ]),
    },
  });

  const wardVizag1 = await prisma.ward.create({
    data: {
      wardNumber: 8,
      name: 'Beach Road Ward 8',
      municipalityId: muniVizag.id,
      polygonBounds: JSON.stringify([
        [17.71, 83.31],
        [17.72, 83.33],
        [17.7, 83.34],
        [17.69, 83.32],
      ]),
    },
  });

  // Departments
  const deptSanitation = await prisma.department.create({
    data: { name: 'Public Health & Sanitation', code: 'DEPT-SAN', municipalityId: muniVza.id },
  });
  const deptEngineering = await prisma.department.create({
    data: { name: 'Engineering & Roads', code: 'DEPT-ENG', municipalityId: muniVza.id },
  });

  // 3. User Accounts with Passwords
  const adminPasswordHash = await bcrypt.hash('AdminPass123!', 10);
  const empPasswordHash = await bcrypt.hash('EmpPass123!', 10);

  const stateAdmin = await prisma.user.create({
    data: {
      email: 'stateadmin@civictrack.gov.in',
      employeeId: 'ADM-STATE-01',
      passwordHash: adminPasswordHash,
      name: 'K. Rajeshwar Rao (IAS)',
      role: 'STATE_ADMIN',
      phone: '+91 98480 12345',
    },
  });

  const vzaHead = await prisma.user.create({
    data: {
      email: 'vza.head@civictrack.gov.in',
      employeeId: 'MUNI-VZA-HEAD',
      passwordHash: adminPasswordHash,
      name: 'S. Lakshmi Narayana',
      role: 'MUNICIPAL_HEAD',
      municipalityId: muniVza.id,
      phone: '+91 98480 67890',
    },
  });

  const vizagHead = await prisma.user.create({
    data: {
      email: 'vizag.head@civictrack.gov.in',
      employeeId: 'MUNI-GVMC-HEAD',
      passwordHash: adminPasswordHash,
      name: 'P. Venkat Varma',
      role: 'MUNICIPAL_HEAD',
      municipalityId: muniVizag.id,
      phone: '+91 98480 99999',
    },
  });

  const emp1 = await prisma.user.create({
    data: {
      email: 'emp.sanitation@civictrack.gov.in',
      employeeId: 'EMP-VZA-001',
      passwordHash: empPasswordHash,
      name: 'M. Srinivas (Sanitation Inspector)',
      role: 'FIELD_EMPLOYEE',
      municipalityId: muniVza.id,
      departmentId: deptSanitation.id,
      phone: '+91 98480 11111',
    },
  });

  const emp2 = await prisma.user.create({
    data: {
      email: 'emp.roads@civictrack.gov.in',
      employeeId: 'EMP-VZA-002',
      passwordHash: empPasswordHash,
      name: 'R. Koteswara Rao (Assistant Engineer)',
      role: 'FIELD_EMPLOYEE',
      municipalityId: muniVza.id,
      departmentId: deptEngineering.id,
      phone: '+91 98480 22222',
    },
  });

  const sysAdmin = await prisma.user.create({
    data: {
      email: 'sysadmin@civictrack.gov.in',
      employeeId: 'SYS-ADMIN-01',
      passwordHash: adminPasswordHash,
      name: 'CivicTrack Ops Team',
      role: 'SYSTEM_ADMIN',
      phone: '+91 98480 00000',
    },
  });

  // 4. Sample Complaints
  const now = new Date();
  const catGarbage = categories.find((c) => c.code === 'GARBAGE')!;
  const catDrainage = categories.find((c) => c.code === 'DRAINAGE')!;
  const catRoad = categories.find((c) => c.code === 'ROAD')!;
  const catLight = categories.find((c) => c.code === 'STREETLIGHT')!;

  // Complaint 1: REGISTERED (New)
  await prisma.complaint.create({
    data: {
      publicTrackingCode: 'CT-AP-2026-000101',
      categoryId: catGarbage.id,
      status: 'REGISTERED',
      priority: 'HIGH',
      description: 'Heavy garbage accumulation near Vijayawada Bus Stand entrance gate.',
      photoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&auto=format&fit=crop&q=60',
      latitude: 16.5075,
      longitude: 80.6492,
      accuracy: 8.5,
      addressText: 'Pundit Nehru Bus Station Road, Governorpet, Vijayawada',
      municipalityId: muniVza.id,
      wardId: ward1.id,
      departmentId: deptSanitation.id,
      deadline: new Date(now.getTime() + 24 * 3600 * 1000),
      slaStatus: 'ON_TIME',
    },
  });

  // Complaint 2: ASSIGNED & IN_PROGRESS
  const comp2 = await prisma.complaint.create({
    data: {
      publicTrackingCode: 'CT-AP-2026-000102',
      categoryId: catDrainage.id,
      status: 'IN_PROGRESS',
      priority: 'CRITICAL',
      description: 'Sewage water leaking onto main road near Mughalrajpuram circle.',
      photoUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?w=600&auto=format&fit=crop&q=60',
      latitude: 16.503,
      longitude: 80.658,
      accuracy: 5.0,
      addressText: 'Mughalrajpuram Main Road, Ward 15, Vijayawada',
      municipalityId: muniVza.id,
      wardId: ward2.id,
      departmentId: deptSanitation.id,
      assignedEmployeeId: emp1.id,
      deadline: new Date(now.getTime() + 12 * 3600 * 1000),
      slaStatus: 'APPROACHING_DEADLINE',
    },
  });

  await prisma.workUpdate.create({
    data: {
      complaintId: comp2.id,
      employeeId: emp1.id,
      status: 'IN_PROGRESS',
      notes: 'Dispatched jetting suction vehicle to clear blockage.',
    },
  });

  // Complaint 3: COMPLETION_SUBMITTED (Pending Municipal Review)
  const comp3 = await prisma.complaint.create({
    data: {
      publicTrackingCode: 'CT-AP-2026-000103',
      categoryId: catRoad.id,
      status: 'COMPLETION_SUBMITTED',
      priority: 'MEDIUM',
      description: 'Large pothole causing traffic blockage near MG Road junction.',
      photoUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=600&auto=format&fit=crop&q=60',
      latitude: 16.509,
      longitude: 80.645,
      accuracy: 6.2,
      addressText: 'MG Road Junction, Ward 12, Vijayawada',
      municipalityId: muniVza.id,
      wardId: ward1.id,
      departmentId: deptEngineering.id,
      assignedEmployeeId: emp2.id,
      deadline: new Date(now.getTime() + 48 * 3600 * 1000),
      slaStatus: 'ON_TIME',
    },
  });

  await prisma.workUpdate.create({
    data: {
      complaintId: comp3.id,
      employeeId: emp2.id,
      status: 'COMPLETION_SUBMITTED',
      notes: 'Cold mix asphalt patching completed. Surface leveled.',
      photoUrl: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?w=600&auto=format&fit=crop&q=60',
      evidenceHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    },
  });

  // Complaint 4: RESOLVED with Citizen Rating
  const comp4 = await prisma.complaint.create({
    data: {
      publicTrackingCode: 'CT-AP-2026-000104',
      categoryId: catLight.id,
      status: 'RESOLVED',
      priority: 'LOW',
      description: 'Streetlight pole #42 blinking rapidly at Beach Road.',
      photoUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=600&auto=format&fit=crop&q=60',
      latitude: 17.712,
      longitude: 83.325,
      accuracy: 4.1,
      addressText: 'RK Beach Road, Ward 8, Visakhapatnam',
      municipalityId: muniVizag.id,
      wardId: wardVizag1.id,
      deadline: new Date(now.getTime() - 24 * 3600 * 1000),
      slaStatus: 'ON_TIME',
    },
  });

  await prisma.citizenVerification.create({
    data: {
      complaintId: comp4.id,
      isResolved: true,
      rating: 5,
      feedback: 'Very fast resolution! Light fixed within 6 hours of lodging.',
    },
  });

  // 5. System Settings
  await prisma.systemSetting.createMany({
    data: [
      { key: 'STATE_NAME', value: 'Andhra Pradesh', description: 'Official State Name' },
      { key: 'APP_NAME', value: 'CivicTrack V2.0', description: 'System Brand Title' },
      { key: 'ENFORCE_JURISDICTION_POLYGONS', value: 'true', description: 'Strict GIS Boundary Routing' },
      { key: 'MAX_FILE_SIZE_MB', value: '10', description: 'Max Image File Upload Size' },
    ],
  });

  // 6. Audit Log
  await prisma.auditLog.create({
    data: {
      actorRole: 'SYSTEM_ADMIN',
      action: 'SYSTEM_SEED',
      entity: 'DATABASE',
      metadataJson: JSON.stringify({ version: '2.0.0', seededAt: now.toISOString() }),
    },
  });

  console.log('Seeding completed successfully!');
  console.log('Demo Credentials:');
  console.log('State Admin: stateadmin@civictrack.gov.in / AdminPass123!');
  console.log('Municipal Head (VZA): vza.head@civictrack.gov.in / AdminPass123!');
  console.log('Field Emp (Sanitation): emp.sanitation@civictrack.gov.in / EmpPass123!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
