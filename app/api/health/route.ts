import { NextResponse } from 'next/server';
import { getSystemHealth } from '@/lib/monitoring/health';

export async function GET() {
  const health = await getSystemHealth();
  const statusCode = health.overallStatus === 'RED' ? 503 : 200;
  return NextResponse.json(health, { status: statusCode });
}
