import { db } from '@/lib/db';

export interface PossibleDuplicate {
  complaintId: string;
  publicTrackingCode: string;
  categoryName: string;
  distanceMeters: number;
  description?: string | null;
  createdAt: Date;
}

/**
 * Calculates distance between two coordinates in meters (Haversine formula)
 */
export function calculateDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000; // Earth radius in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export async function detectPossibleDuplicates(
  categoryId: string,
  lat: number,
  lng: number,
  radiusMeters = 200
): Promise<PossibleDuplicate[]> {
  const recentComplaints = await db.complaint.findMany({
    where: {
      categoryId,
      status: {
        notIn: ['RESOLVED', 'CLOSED'],
      },
    },
    include: {
      category: true,
    },
    take: 50,
  });

  const duplicates: PossibleDuplicate[] = [];

  for (const comp of recentComplaints) {
    const dist = calculateDistanceMeters(lat, lng, comp.latitude, comp.longitude);
    if (dist <= radiusMeters) {
      duplicates.push({
        complaintId: comp.id,
        publicTrackingCode: comp.publicTrackingCode,
        categoryName: comp.category.name,
        distanceMeters: dist,
        description: comp.description,
        createdAt: comp.createdAt,
      });
    }
  }

  return duplicates;
}
