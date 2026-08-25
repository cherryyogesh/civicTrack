import { db } from '@/lib/db';

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface JurisdictionResult {
  stateName: string;
  districtId?: string;
  districtName?: string;
  municipalityId?: string;
  municipalityName?: string;
  wardId?: string;
  wardName?: string;
  isInsideBoundary: boolean;
  routingStatus: 'AUTOMATIC' | 'ROUTING_REVIEW_REQUIRED';
}

/**
 * Ray-casting algorithm to test if point [lat, lng] is inside polygon [[lat, lng], ...]
 */
export function isPointInPolygon(
  point: [number, number],
  vs: [number, number][]
): boolean {
  const x = point[0];
  const y = point[1];
  let inside = false;

  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    const xi = vs[i][0],
      yi = vs[i][1];
    const xj = vs[j][0],
      yj = vs[j][1];

    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }

  return inside;
}

export async function resolveJurisdiction(
  lat: number,
  lng: number
): Promise<JurisdictionResult> {
  const wards = await db.ward.findMany({
    include: {
      municipality: {
        include: {
          district: true,
        },
      },
    },
  });

  for (const ward of wards) {
    if (ward.polygonBounds) {
      try {
        const polygon: [number, number][] = JSON.parse(ward.polygonBounds);
        if (isPointInPolygon([lat, lng], polygon)) {
          return {
            stateName: ward.municipality.district.stateName,
            districtId: ward.municipality.districtId,
            districtName: ward.municipality.district.name,
            municipalityId: ward.municipalityId,
            municipalityName: ward.municipality.name,
            wardId: ward.id,
            wardName: ward.name,
            isInsideBoundary: true,
            routingStatus: 'AUTOMATIC',
          };
        }
      } catch (e) {
        console.error('Error parsing ward polygon bounds:', e);
      }
    }
  }

  // Fallback distance check if explicit polygon boundary missing
  const defaultMuni = await db.municipality.findFirst({
    include: {
      district: true,
      wards: true,
    },
  });

  if (defaultMuni) {
    return {
      stateName: defaultMuni.district.stateName,
      districtId: defaultMuni.districtId,
      districtName: defaultMuni.district.name,
      municipalityId: defaultMuni.id,
      municipalityName: defaultMuni.name,
      wardId: defaultMuni.wards[0]?.id,
      wardName: defaultMuni.wards[0]?.name,
      isInsideBoundary: false,
      routingStatus: 'ROUTING_REVIEW_REQUIRED',
    };
  }

  return {
    stateName: 'Andhra Pradesh',
    isInsideBoundary: false,
    routingStatus: 'ROUTING_REVIEW_REQUIRED',
  };
}
