import crypto from 'crypto';

/**
 * Generate SHA-256 hash of evidence string / image payload for audit verification
 */
export function generateEvidenceHash(content: string | Buffer): string {
  return crypto.createHash('sha256').update(content).digest('hex');
}

export function verifyEvidenceIntegrity(
  content: string | Buffer,
  expectedHash: string
): boolean {
  const computed = generateEvidenceHash(content);
  return computed.toLowerCase() === expectedHash.toLowerCase();
}
