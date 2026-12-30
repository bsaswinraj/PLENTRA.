import type { Listing, Demand } from "./matching-engine";

export type AllocationStatus =
  | "Pending"
  | "Accepted"
  | "Rejected"
  | "Completed";

export type Allocation = {
  id: string;
  listingId: string;
  demandId: string;
  quantity: number;
  status: AllocationStatus;
  createdAt: string;
  updatedAt: string;
};

export type AllocationResult =
  | { success: true; allocation: Allocation }
  | { success: false; message: string };

const RESERVED_STATUSES: AllocationStatus[] = [
  "Pending",
  "Accepted",
  "Completed",
];

function countsAgainstStock(allocation: Allocation) {
  return RESERVED_STATUSES.includes(allocation.status);
}

export function getAllocatedQuantity(
  listingId: string,
  allocations: Allocation[]
): number {
  return allocations
    .filter(
      (allocation) =>
        allocation.listingId === listingId &&
        countsAgainstStock(allocation)
    )
    .reduce((total, allocation) => total + allocation.quantity, 0);
}

export function getDemandCommittedQuantity(
  demandId: string,
  allocations: Allocation[]
): number {
  return allocations
    .filter(
      (allocation) =>
        allocation.demandId === demandId &&
        countsAgainstStock(allocation)
    )
    .reduce((total, allocation) => total + allocation.quantity, 0);
}

export function getAvailableQuantity(
  listing: Listing,
  allocations: Allocation[]
): number {
  return Math.max(
    0,
    listing.quantity - getAllocatedQuantity(listing.id, allocations)
  );
}

export function getRemainingDemand(
  demand: Demand,
  allocations: Allocation[]
): number {
  return Math.max(
    0,
    demand.quantity - getDemandCommittedQuantity(demand.id, allocations)
  );
}

export function createAllocation(
  listing: Listing,
  demand: Demand,
  quantity: number,
  allocations: Allocation[]
): AllocationResult {
  if (listing.status !== "Available") {
    return {
      success: false,
      message: "This surplus listing is no longer available.",
    };
  }

  if (demand.status === "Fulfilled") {
    return {
      success: false,
      message: "This demand has already been fulfilled.",
    };
  }

  if (!Number.isFinite(quantity) || quantity <= 0) {
    return {
      success: false,
      message: "Enter a valid quantity greater than zero.",
    };
  }

  if (listing.category !== demand.category) {
    return {
      success: false,
      message: "The surplus and demand categories do not match.",
    };
  }

  if (listing.unit !== demand.unit) {
    return {
      success: false,
      message: "The measurement units do not match.",
    };
  }

  const expiryTime = new Date(listing.expiry).getTime();
  const neededByTime = new Date(demand.neededBy).getTime();

  if (!Number.isFinite(expiryTime) || !Number.isFinite(neededByTime)) {
    return {
      success: false,
      message: "The listing expiry or demand deadline is invalid.",
    };
  }

  if (expiryTime < neededByTime) {
    return {
      success: false,
      message: "This surplus expires before the demand is needed.",
    };
  }

  const available = getAvailableQuantity(listing, allocations);
  const remainingDemand = getRemainingDemand(demand, allocations);

  if (quantity > available) {
    return {
      success: false,
      message: `Only ${available} ${listing.unit} is currently available.`,
    };
  }

  if (quantity > remainingDemand) {
    return {
      success: false,
      message: `The demand only needs ${remainingDemand} ${demand.unit} more.`,
    };
  }

  const now = new Date().toISOString();

  const allocation: Allocation = {
    id: `AL-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    listingId: listing.id,
    demandId: demand.id,
    quantity,
    status: "Pending",
    createdAt: now,
    updatedAt: now,
  };

  return { success: true, allocation };
}

export function updateAllocationStatus(
  allocation: Allocation,
  nextStatus: AllocationStatus
): AllocationResult {
  const allowedTransitions: Record<
    AllocationStatus,
    AllocationStatus[]
  > = {
    Pending: ["Accepted", "Rejected"],
    Accepted: ["Completed", "Rejected"],
    Rejected: [],
    Completed: [],
  };

  if (!allowedTransitions[allocation.status].includes(nextStatus)) {
    return {
      success: false,
      message: `Cannot change an allocation from ${allocation.status} to ${nextStatus}.`,
    };
  }

  return {
    success: true,
    allocation: {
      ...allocation,
      status: nextStatus,
      updatedAt: new Date().toISOString(),
    },
  };
}

export function getListingStatus(
  listing: Listing,
  allocations: Allocation[]
): Listing["status"] {
  return getAvailableQuantity(listing, allocations) <= 0
    ? "Matched"
    : "Available";
}

export function getDemandStatus(
  demand: Demand,
  allocations: Allocation[]
): Demand["status"] {
  const completedQuantity = allocations
    .filter(
      (allocation) =>
        allocation.demandId === demand.id &&
        allocation.status === "Completed"
    )
    .reduce((total, allocation) => total + allocation.quantity, 0);

  const committedQuantity = getDemandCommittedQuantity(
    demand.id,
    allocations
  );

  if (completedQuantity >= demand.quantity) {
    return "Fulfilled";
  }

  if (committedQuantity > 0) {
    return "Partially fulfilled";
  }

  return "Open";
}