# CivicTrack V2.0 — Municipal Public Grievance & Service Monitoring System

**Official Product Tagline:** *Report. Track. Resolve.*

CivicTrack connects citizens and municipal administration through a transparent digital workflow.

---

## 🏛️ Administrative Hierarchy & Jurisdiction Scoping

```
STATE (Andhra Pradesh)
  ↓
DISTRICT (NTR / Visakhapatnam)
  ↓
MUNICIPALITY (Vijayawada VMC / Visakhapatnam GVMC)
  ↓
WARD (Ward 12 / Ward 15 / Ward 8)
  ↓
DEPARTMENT (Sanitation / Engineering / Water)
  ↓
EMPLOYEE (Field Inspector / Assistant Engineer)
```

---

## 🚀 Key Features & Capabilities

- **No-Account Citizen Portal**: Citizens lodge complaints with photo evidence, automatic GPS geolocation, and manual ward override.
- **Unique Public Tracking & QR Codes**: Standardized codes (e.g., `CT-AP-2026-000101`) with canvas QR code generation and printable PDF receipts.
- **GIS Polygon Boundary Engine**: Automatic ward boundary matching using point-in-polygon ray-casting.
- **Service Level Agreement (SLA) & Escalation**: Category-configurable SLAs with automatic multi-tier escalation triggers.
- **Evidence Integrity**: Photographic evidence SHA-256 cryptographic hashing to prevent silent tampering.
- **Citizen Resolution Verification**: Citizens verify fix with before/after photo comparison, star ratings, or reopen complaints.
- **Multilingual Support**: Built-in English (`en`) and Telugu (`te`) localization.
- **Statewide Hotspot Analytics**: Heatmaps and comparative municipal performance metrics.
- **System Health Monitor**: Real-time diagnostic monitoring (`/api/health`).

---

## 🔑 Demo Account Credentials

| Role | Email | Password | Access Scope |
|---|---|---|---|
| **State Administrator** | `stateadmin@civictrack.gov.in` | `AdminPass123!` | Statewide Monitoring & Hotspots |
| **Municipal Head (Vijayawada)** | `vza.head@civictrack.gov.in` | `AdminPass123!` | VMC Workload & Assignment |
| **Municipal Head (Vizag)** | `vizag.head@civictrack.gov.in` | `AdminPass123!` | GVMC Workload & Assignment |
| **Field Officer (Sanitation)** | `emp.sanitation@civictrack.gov.in` | `EmpPass123!` | Task Dispatch & Evidence Upload |
| **Field Officer (Engineering)** | `emp.roads@civictrack.gov.in` | `EmpPass123!` | Task Dispatch & Evidence Upload |
| **System Admin** | `sysadmin@civictrack.gov.in` | `AdminPass123!` | Health Diagnostics & Logs |

---

## 💻 Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS
- **Database & ORM**: SQLite (Local Dev) / PostgreSQL (Production), Prisma ORM
- **Security**: Argon2id / bcrypt, Server-Side Session Cookies, SHA-256 Hashing
- **Deployment**: Docker, Docker Compose

---

## 🛠️ Quickstart Commands

```bash
# 1. Install dependencies
npm install

# 2. Sync database schema
npx prisma db push

# 3. Seed demo dataset
npm run db:seed

# 4. Start local development server
npm run dev
```

Visit: `http://localhost:3000`
