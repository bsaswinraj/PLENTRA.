
export type Listing = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  location: string;
  expiry: string;
  notes: string;
  status: "Available" | "Matched";
};

export type Demand = {
  id: string;
  organization: string;
  item: string;
  category: string;
  quantity: number;
  unit: string;
  location: string;
  neededBy: string;
  priority: "Urgent" | "High" | "Normal";
  status: "Open" | "Partially fulfilled" | "Fulfilled";
  contact: string;
  notes: string;
};

export type MatchResult = {
  listing: Listing;
  demand: Demand;
  score: number;
  suggestedQuantity: number;
  coverage: number;
  reasons: string[];
  warnings: string[];
};

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function getPriorityScore(
  priority: Demand["priority"]
): number {
  switch (priority) {
    case "Urgent":
      return 15;
    case "High":
      return 11;
    case "Normal":
      return 7;
  }
}

function getFreshnessScore(
  expiry: number,
  neededBy: number
): number {
  const hoursAvailable =
    (expiry - neededBy) / (1000 * 60 * 60);

  if (hoursAvailable >= 72) return 15;
  if (hoursAvailable >= 24) return 12;
  return 8;
}

export function calculateMatches(
  listings: Listing[],
  demands: Demand[],
  now: number = Date.now()
): MatchResult[] {
  const results: MatchResult[] = [];

  const availableListings = listings.filter(
    (listing) => listing.status === "Available"
  );

  const activeDemands = demands.filter(
    (demand) => demand.status !== "Fulfilled"
  );

  for (const listing of availableListings) {
    const expiryTime = new Date(listing.expiry).getTime();

    // Ignore invalid or already expired listings.
    if (!Number.isFinite(expiryTime) || expiryTime <= now) {
      continue;
    }

    for (const demand of activeDemands) {
      const neededByTime = new Date(demand.neededBy).getTime();

      // Ignore invalid or outdated requests.
      if (
        !Number.isFinite(neededByTime) ||
        neededByTime <= now
      ) {
        continue;
      }

      // Category compatibility.
      if (
        normalize(listing.category) !==
        normalize(demand.category)
      ) {
        continue;
      }

      // Units must match before quantities can be compared.
      if (
        normalize(listing.unit) !== normalize(demand.unit)
      ) {
        continue;
      }

      // The resource must remain within its stated
      // expiry/best-before date until the required time.
      if (expiryTime < neededByTime) {
        continue;
      }

      const reasons: string[] = [];
      const warnings: string[] = [];

      // 1. Category compatibility: 30 points.
      const categoryScore = 30;
      reasons.push("Exact resource category match");

      // 2. Quantity compatibility: 20 points.
      const suggestedQuantity = Math.min(
        listing.quantity,
        demand.quantity
      );

      const coverage =
        (suggestedQuantity / demand.quantity) * 100;

      const quantityScore = Math.round(
        20 * (suggestedQuantity / demand.quantity)
      );

      if (coverage >= 100) {
        reasons.push("Can fulfil the full requested quantity");
      } else {
        reasons.push(
          `Can fulfil ${coverage.toFixed(1)}% of the requested quantity`
        );
      }

      // 3. Location compatibility: 20 points.
      // Exact geographical distance is not available yet.
      const sameLocation =
        normalize(listing.location) ===
        normalize(demand.location);

      const locationScore = sameLocation ? 20 : 8;

      if (sameLocation) {
        reasons.push("Supplier and recipient list the same location");
      } else {
        warnings.push(
          "Locations differ. Actual travel distance has not been verified."
        );
      }

      // 4. Demand priority: 15 points.
      const priorityScore = getPriorityScore(demand.priority);

      reasons.push(`${demand.priority} demand priority`);

      // 5. Freshness compatibility: 15 points.
      const freshnessScore = getFreshnessScore(
        expiryTime,
        neededByTime
      );

      reasons.push(
        "Surplus expiry is after the requested delivery time"
      );

      if (freshnessScore <= 8) {
        warnings.push(
          "The surplus has a narrow expiry window after the required time."
        );
      }

      const totalScore =
        categoryScore +
        quantityScore +
        locationScore +
        priorityScore +
        freshnessScore;

      results.push({
        listing,
        demand,
        score: totalScore,
        suggestedQuantity,
        coverage: Number(coverage.toFixed(1)),
        reasons,
        warnings
      });
    }
  }

  // Highest-scoring recommendations appear first.
  return results.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }

    return (
      new Date(a.demand.neededBy).getTime() -
      new Date(b.demand.neededBy).getTime()
    );
  });
}
