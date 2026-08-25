# CivicTrack REST API Specification (V1)

## Endpoints Summary

### Public Endpoints
- `POST /api/v1/complaints`: Register new complaint (no auth).
- `GET /api/v1/complaints/:id`: Get complaint details by ID or Tracking Code.
- `POST /api/v1/complaints/:id/verify`: Submit citizen resolution verification (YES/NO) and rating.
- `GET /api/health`: System health status endpoint.

### Authenticated Endpoints
- `POST /api/v1/auth/login`: User session login.
- `DELETE /api/v1/auth/login`: Logout.
- `POST /api/v1/complaints/:id/assign`: Assign complaint to field officer.
- `POST /api/v1/complaints/:id/status`: Start work or submit completion evidence.
- `GET /api/v1/municipality/dashboard`: Municipal Head metrics and lists.
- `GET /api/v1/state/dashboard`: Statewide metrics, district hotspots, and municipal comparisons.
