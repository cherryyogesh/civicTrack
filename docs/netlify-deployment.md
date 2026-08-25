# Netlify Deployment Guide for CivicTrack V2.0

This guide outlines the exact setup for deploying **CivicTrack V2.0** on **Netlify**.

---

## 📋 Netlify Build Configuration (`netlify.toml`)

CivicTrack includes a pre-configured `netlify.toml` in the root directory:

```toml
[build]
  command = "npx prisma generate && npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "20"
```

---

## 🗄️ Database Setup (Serverless PostgreSQL)

Because Netlify Functions run in serverless lambda environments, a hosted PostgreSQL database must be used (such as **Neon**, **Supabase**, **Railway**, or **AWS RDS PostgreSQL**).

1. Create a PostgreSQL database on [Neon](https://neon.tech) or [Supabase](https://supabase.com).
2. Copy your connection URL (e.g., `postgresql://user:password@ep-sample-123.neon.tech/civictrack?sslmode=require`).
3. Run database schema sync & seed from your terminal:
   ```bash
   # Sync schema to production database
   npx prisma db push

   # Seed demo dataset (State, Districts, Municipalities, Demo Accounts)
   npm run db:seed
   ```

---

## ⚙️ Netlify Environment Variables

In your Netlify Project Dashboard, navigate to **Site Settings > Environment Variables** and add:

| Key | Example Value | Purpose |
|---|---|---|
| `DATABASE_URL` | `postgresql://user:password@ep-sample.neon.tech/civictrack?sslmode=require` | Hosted PostgreSQL database connection |
| `AUTH_SECRET` | `civictrack_super_secret_session_key_2026_production` | Server-side session cookie encryption key |
| `NODE_VERSION` | `20` | Node.js runtime version |

---

## 🚀 Steps to Deploy on Netlify

1. Push your project to GitHub / GitLab / Bitbucket.
2. Log in to [Netlify](https://app.netlify.com) and click **"Add new site" > "Import an existing project"**.
3. Select your repository.
4. Netlify will automatically detect `netlify.toml` and configure the build settings.
5. Add your `DATABASE_URL` and `AUTH_SECRET` in **Site Settings > Environment Variables**.
6. Click **Deploy Site**.

Netlify will build your Next.js application, set up Next.js Serverless Functions via `@netlify/plugin-nextjs`, and serve CivicTrack on a live URL (e.g., `https://civictrack.netlify.app`).
