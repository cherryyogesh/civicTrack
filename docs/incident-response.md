# Incident Response Procedure

## Incident Response Workflow
1. **Detect**: Alert triggered by `/api/health` or SLA escalation monitor.
2. **Contain**: Isolate affected service or database node.
3. **Investigate**: Inspect structured audit logs (`AuditLog` table).
4. **Recover**: Restore service state from backup or patch configuration.
5. **Post-Mortem**: Document root cause and add preventive regression tests.
