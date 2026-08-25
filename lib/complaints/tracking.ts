import { db } from '@/lib/db';

export function generatePublicTrackingCode(stateCode = 'AP'): string {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `CT-${stateCode}-${year}-${randomDigits}`;
}

export async function generateUniqueTrackingCode(stateCode = 'AP'): Promise<string> {
  let isUnique = false;
  let code = '';
  let attempts = 0;

  while (!isUnique && attempts < 10) {
    attempts++;
    code = generatePublicTrackingCode(stateCode);
    const existing = await db.complaint.findUnique({
      where: { publicTrackingCode: code },
    });
    if (!existing) {
      isUnique = true;
    }
  }

  if (!isUnique) {
    // Fallback timestamp code
    code = `CT-${stateCode}-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`;
  }

  return code;
}
