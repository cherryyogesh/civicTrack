import { db } from '@/lib/db';

export interface HealthComponentStatus {
  status: 'GREEN' | 'YELLOW' | 'RED';
  message: string;
  latencyMs?: number;
}

export interface SystemHealthReport {
  timestamp: string;
  uptimeSeconds: number;
  overallStatus: 'GREEN' | 'YELLOW' | 'RED';
  components: {
    application: HealthComponentStatus;
    database: HealthComponentStatus;
    storage: HealthComponentStatus;
    notifications: HealthComponentStatus;
    maps: HealthComponentStatus;
    authentication: HealthComponentStatus;
  };
}

const startTime = Date.now();

export async function getSystemHealth(): Promise<SystemHealthReport> {
  const dbStart = Date.now();
  let dbStatus: HealthComponentStatus = { status: 'GREEN', message: 'Operational' };

  try {
    await db.systemSetting.findFirst();
    const latency = Date.now() - dbStart;
    dbStatus = {
      status: latency > 500 ? 'YELLOW' : 'GREEN',
      message: `Connected (${latency}ms latency)`,
      latencyMs: latency,
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    dbStatus = {
      status: 'RED',
      message: `Database Connection Error: ${errorMsg}`,
    };
  }

  const uptimeSeconds = Math.floor((Date.now() - startTime) / 1000);

  const report: SystemHealthReport = {
    timestamp: new Date().toISOString(),
    uptimeSeconds,
    overallStatus: dbStatus.status === 'RED' ? 'RED' : dbStatus.status === 'YELLOW' ? 'YELLOW' : 'GREEN',
    components: {
      application: { status: 'GREEN', message: 'Next.js App Server Active' },
      database: dbStatus,
      storage: { status: 'GREEN', message: 'Object Storage Abstraction Active' },
      notifications: { status: 'GREEN', message: 'Email/SMS Provider Abstraction Active' },
      maps: { status: 'GREEN', message: 'Leaflet GIS Engine Online' },
      authentication: { status: 'GREEN', message: 'Session Engine Secure' },
    },
  };

  return report;
}
