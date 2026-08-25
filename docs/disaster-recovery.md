# Disaster Recovery & Backup Plan (DRP)

## Recovery Objectives
- **RPO (Recovery Point Objective)**: Maximum allowable data loss = 1 hour (Automated hourly database snapshot backups).
- **RTO (Recovery Time Objective)**: Maximum allowable downtime = 4 hours.

## Disaster Recovery Execution Steps
1. **Incident Declaration**: System Administrator assesses alert and logs incident.
2. **Database Restoration**: Restore latest encrypted PostgreSQL snapshot from off-site storage.
3. **Application Redeployment**: Launch standby Docker container instances.
4. **Verification Test**: Execute `/api/health` and verify database integrity.
