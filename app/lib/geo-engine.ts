
import type { Listing, Demand } from "./matching-engine";
import type { Allocation } from "./allocation-engine";
import {
  getAvailableQuantity,
  getRemainingDemand,
} from "./allocation-engine";

export type Coordinates = {
  lat: number;
  lng: number;
};

export type GeoOpportunity = {
  listing: Listing;
  demand: Demand;
  distanceKm: number;
  availableQuantity: number;
  remainingDemand: number;
  suggestedQuantity: number;
};

export type MapPoint = {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  kind: "surplus" | "demand";
  quantity: number;
  unit: string;
  detail: string;
  count: number;
};

export type MapConnection = {
  id: string;
  from: Coordinates;
  to: Coordinates;
  quantity: number;
  unit: string;
  status: "Accepted" | "Completed";
  label: string;
};

// Initial supported locations in and around Kollam district.
// Coordinates are approximate town-centre coordinates, not exact addresses.

const LOCATION_COORDINATES: Record<string, Coordinates> = {
  kollam: { lat: 8.8932, lng: 76.6141 },
  kottiyam: { lat: 8.8585, lng: 76.7132 },
  kundara: { lat: 8.9862, lng: 76.7021 },
  karunagappally: { lat: 9.0567, lng: 76.5351 },
  chavara: { lat: 8.9707, lng: 76.5358 },
  neendakara: { lat: 8.9352, lng: 76.5357 },
  chathannoor: { lat: 8.8485, lng: 76.7268 },
  paravur: { lat: 8.7947, lng: 76.6681 },
  punalur: { lat: 9.0196, lng: 76.9226 },
  kottarakkara: { lat: 9.0004, lng: 76.7750 },
  anchal: { lat: 8.9650, lng: 76.9250 },
  mayyanad: { lat: 8.8328, lng: 76.6572 },
  eravipuram: { lat: 8.8667, lng: 76.6333 },
  sakthikulangara: { lat: 8.9255, lng: 76.5520 },
  thangassery: { lat: 8.8827, lng: 76.5800 },
  nilamel: { lat: 8.8278, lng: 76.8990 },
  kadakkal: { lat: 8.8310, lng: 76.9180 },
  ochira: { lat: 9.1310, lng: 76.5030 },
};

function normalizeLocation(location: string): string {
  return location
    .toLowerCase()
    .replace(/,?\s*(kerala|india|district)\s*/g, "")
    .replace(/[^a-z0-9]/g, "")
    .trim();
}

export function getCoordinates(
  location: string
): Coordinates | null {
  const normalized = normalizeLocation(location);

  if (!normalized) return null;

  return LOCATION_COORDINATES[normalized] ?? null;
}

export function calculateDistanceKm(
  first: Coordinates,
  second: Coordinates
): number {
  const earthRadiusKm = 6371;
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

  const latDifference = toRadians(second.lat - first.lat);
  const lngDifference = toRadians(second.lng - first.lng);

  const a =
    Math.sin(latDifference / 2) ** 2 +
    Math.cos(toRadians(first.lat)) *
      Math.cos(toRadians(second.lat)) *
      Math.sin(lngDifference / 2) ** 2;

  const centralAngle = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusKm * centralAngle;
}

export function findNearbyOpportunities(
  listings: Listing[],
  demands: Demand[],
  allocations: Allocation[],
  radiusKm: number
): GeoOpportunity[] {
  const opportunities: GeoOpportunity[] = [];

  const availableListings = listings.filter(
    (listing) => listing.status === "Available"
  );

  const activeDemands = demands.filter(
    (demand) => demand.status !== "Fulfilled"
  );

  for (const listing of availableListings) {
    const listingCoordinates = getCoordinates(listing.location);

    if (!listingCoordinates) continue;

    const expiry = new Date(listing.expiry).getTime();

    if (!Number.isFinite(expiry) || expiry <= Date.now()) continue;

    const availableQuantity = getAvailableQuantity(
      listing,
      allocations
    );

    if (availableQuantity <= 0) continue;

    for (const demand of activeDemands) {
      if (
        listing.category !== demand.category ||
        listing.unit !== demand.unit
      ) {
        continue;
      }

      const demandCoordinates = getCoordinates(demand.location);

      if (!demandCoordinates) continue;

      const neededBy = new Date(demand.neededBy).getTime();

      if (!Number.isFinite(neededBy) || neededBy < Date.now()) continue;
      if (expiry < neededBy) continue;

      const remainingDemand = getRemainingDemand(
        demand,
        allocations
      );

      if (remainingDemand <= 0) continue;

      const distanceKm = calculateDistanceKm(
        listingCoordinates,
        demandCoordinates
      );

      if (distanceKm > radiusKm) continue;

      opportunities.push({
        listing,
        demand,
        distanceKm,
        availableQuantity,
        remainingDemand,
        suggestedQuantity: Math.min(
          availableQuantity,
          remainingDemand
        ),
      });
    }
  }

  return opportunities.sort(
    (a, b) => a.distanceKm - b.distanceKm
  );
}

export function buildMapPoints(
  listings: Listing[],
  demands: Demand[]
): MapPoint[] {
  const grouped = new Map<string, MapPoint>();

  const addPoint = (
    id: string,
    name: string,
    location: string,
    kind: "surplus" | "demand",
    quantity: number,
    unit: string,
    detail: string
  ) => {
    const coordinates = getCoordinates(location);

    if (!coordinates) return;

    const key = `${kind}:${normalizeLocation(location)}:${unit}`;

    const existing = grouped.get(key);

    if (existing) {
      existing.quantity += quantity;
      existing.count += 1;
      return;
    }

    grouped.set(key, {
      id,
      name,
      location,
      ...coordinates,
      kind,
      quantity,
      unit,
      detail,
      count: 1,
    });
  };

  listings.forEach((listing) => {
    if (listing.status !== "Available") return;

    addPoint(
      listing.id,
      listing.name,
      listing.location,
      "surplus",
      listing.quantity,
      listing.unit,
      `${listing.category} surplus`
    );
  });

  demands.forEach((demand) => {
    if (demand.status === "Fulfilled") return;

    addPoint(
      demand.id,
      demand.organization,
      demand.location,
      "demand",
      demand.quantity,
      demand.unit,
      `${demand.item} requested`
    );
  });

  return [...grouped.values()];
}

export function buildMapConnections(
  listings: Listing[],
  demands: Demand[],
  allocations: Allocation[]
): MapConnection[] {
  return allocations
    .filter((allocation) =>
      ["Accepted", "Completed"].includes(allocation.status)
    )
    .flatMap((allocation) => {
      const listing = listings.find(
        (item) => item.id === allocation.listingId
      );

      const demand = demands.find(
        (item) => item.id === allocation.demandId
      );

      if (!listing || !demand) return [];

      const from = getCoordinates(listing.location);
      const to = getCoordinates(demand.location);

      if (!from || !to) return [];

      return [{
        id: allocation.id,
        from,
        to,
        quantity: allocation.quantity,
        unit: listing.unit,
        status: allocation.status as "Accepted" | "Completed",
        label: `${listing.name} → ${demand.organization}`,
      }];
    });
}
