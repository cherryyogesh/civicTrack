# CivicTrack V2.0 System Architecture

## Architectural Principles
CivicTrack follows a modular, server-driven Next.js App Router architecture. High-risk business logic—such as role authorization, jurisdiction boundary scoping, SLA calculation, and status state transitions—is strictly executed on the server.

```
+-----------------------------------------------------------------------+
|                            CLIENT LAYER                               |
|   Citizen Public Portal  |  Field Officer App  |  Municipal / State   |
+-----------------------------------------------------------------------+
                                   | HTTP / REST API
+-----------------------------------------------------------------------+
|                          NEXT.JS API ENGINE                           |
|  /api/v1/complaints  |  /api/v1/auth/login  |  /api/v1/municipality   |
+-----------------------------------------------------------------------+
                                   | Service Invocation
+-----------------------------------------------------------------------+
|                         SERVICE & DOMAIN LAYER                        |
|  - Session / Auth Guard (lib/auth/session.ts)                         |
|  - GIS Jurisdiction Engine (lib/gis/jurisdiction.ts)                  |
|  - SLA & Escalation Engine (lib/sla/engine.ts)                        |
|  - Cryptographic Evidence Integrity (lib/security/evidence-hash.ts)   |
|  - Immutable Audit Service (lib/audit/logger.ts)                      |
+-----------------------------------------------------------------------+
                                   | Prisma ORM
+-----------------------------------------------------------------------+
|                           DATABASE LAYER                              |
|           PostgreSQL (Production) / SQLite (Development)              |
+-----------------------------------------------------------------------+
```
