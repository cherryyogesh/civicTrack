# GIS & Geolocation Subsystem

## Jurisdiction Determination Algorithm
1. **Ray-Casting Boundary Test**: Given coordinates `(lat, lng)`, test against polygon coordinate bounds stored in `Ward.polygonBounds`.
2. **Fallback Review Routing**: If coordinates fall outside configured municipal ward boundaries, the complaint is assigned status `ROUTING_REVIEW_REQUIRED`.
3. **Manual Override**: Allows citizens and field officers to manually correct location coordinates and landmarks.
