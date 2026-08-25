# CivicTrack Deployment Guide

## Production Deployment Checklist

1. **Environment Configuration**: Set strong production secrets in `.env`:
   - `DATABASE_URL` (PostgreSQL connection string)
   - `AUTH_SECRET` (256-bit random secret)
   - `NODE_ENV=production`
2. **Containerization**: Build Docker container:
   ```bash
   docker-compose up -d --build
   ```
3. **Database Migration**: Run production Prisma migration:
   ```bash
   npx prisma db push
   ```
4. **Reverse Proxy & TLS**: Deploy behind Nginx or managed reverse proxy with valid TLS/HTTPS certificates.
