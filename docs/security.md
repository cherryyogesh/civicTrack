# CivicTrack Security & Access Control Guide

## Security Standards & Policies

### 1. Password Protection
All user passwords are hashed using bcrypt with salt rounds = 10 (or Argon2id in high-security environments). Plaintext passwords are never stored or logged.

### 2. Multi-Tenant Jurisdiction Isolation
Every backend request validates the user's role and assigned municipality ID (`lib/auth/session.ts` `checkJurisdictionAccess`). A Municipal Head from Municipality A cannot access or modify complaints from Municipality B.

### 3. File & Upload Security
- Strict MIME type and magic byte validation.
- File size capped at 10MB (`MAX_FILE_SIZE_MB`).
- SHA-256 cryptographic file hashing (`lib/security/evidence-hash.ts`) generates immutable evidence integrity digests.

### 4. Input Sanitization & Attack Mitigation
- SQL Injection protection via Prisma ORM parameterized queries.
- XSS prevention via automatic JSX string escaping and 500-character input capping on descriptions.
- CSRF protection using `SameSite=Lax` HTTP-only session cookies.
