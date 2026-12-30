
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Package,
  Plus,
  RotateCcw,
  XCircle,
} from "lucide-react";

import { usePersistentState } from "../lib/use-persistent-state";
import type { Listing, Demand } from "../lib/matching-engine";

import {
  createAllocation,
  getDemandStatus,
  getListingStatus,
  updateAllocationStatus,
  type Allocation,
  type AllocationStatus,
} from "../lib/allocation-engine";

export default function AllocationsPage() {
  const [listings, setListings, listingsHydrated] =
    usePersistentState<Listing[]>("plentra-surplus", []);

  const [demands, setDemands, demandsHydrated] =
    usePersistentState<Demand[]>("plentra-demands", []);

  const [allocations, setAllocations, allocationsHydrated] =
    usePersistentState<Allocation[]>("plentra-allocations", []);

  const [selectedListing, setSelectedListing] = useState("");
  const [selectedDemand, setSelectedDemand] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  const hydrated =
    listingsHydrated && demandsHydrated && allocationsHydrated;

  const listingMap = useMemo(
    () => new Map(listings.map((item) => [item.id, item])),
    [listings]
  );

  const demandMap = useMemo(
    () => new Map(demands.map((item) => [item.id, item])),
    [demands]
  );

  const pendingCount = allocations.filter(
    (item) => item.status === "Pending"
  ).length;

  const acceptedCount = allocations.filter(
    (item) => item.status === "Accepted"
  ).length;

  const completedCount = allocations.filter(
    (item) => item.status === "Completed"
  ).length;

  const activeListings = listings.filter(
    (item) => item.status === "Available"
  );

  const activeDemands = demands.filter(
    (item) => item.status !== "Fulfilled"
  );

  function showMessage(text: string, type: "success" | "error") {
    setMessage(text);
    setMessageType(type);
  }

  function syncResourceStatuses(nextAllocations: Allocation[]) {
    setListings((current) =>
      current.map((listing) => ({
        ...listing,
        status: getListingStatus(listing, nextAllocations),
      }))
    );

    setDemands((current) =>
      current.map((demand) => ({
        ...demand,
        status: getDemandStatus(demand, nextAllocations),
      }))
    );
  }

  function handleCreateAllocation(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const listing = listings.find((item) => item.id === selectedListing);
    const demand = demands.find((item) => item.id === selectedDemand);
    const requestedQuantity = Number(quantity);

    if (!listing || !demand) {
      showMessage("Select both a surplus listing and a demand request.", "error");
      return;
    }

    const result = createAllocation(
      listing,
      demand,
      requestedQuantity,
      allocations
    );

    if (!result.success) {
      showMessage(result.message, "error");
      return;
    }

    const nextAllocations = [...allocations, result.allocation];

    setAllocations(nextAllocations);
    syncResourceStatuses(nextAllocations);

    setQuantity("");
    setSelectedListing("");
    setSelectedDemand("");

    showMessage(
      `Allocation ${result.allocation.id} has been created and is awaiting supplier review.`,
      "success"
    );
  }

  function handleStatusChange(
    allocation: Allocation,
    nextStatus: AllocationStatus
  ) {
    const result = updateAllocationStatus(allocation, nextStatus);

    if (!result.success) {
      showMessage(result.message, "error");
      return;
    }

    const nextAllocations = allocations.map((item) =>
      item.id === allocation.id ? result.allocation : item
    );

    setAllocations(nextAllocations);
    syncResourceStatuses(nextAllocations);

    showMessage(
      `${allocation.id} updated to ${nextStatus}.`,
      "success"
    );
  }

  function getStatusClass(status: AllocationStatus) {
    return `allocation-status allocation-status-${status.toLowerCase()}`;
  }

  if (!hydrated) {
    return (
      <main className="allocations-page">
        <div className="allocations-loading">Loading PLENTRA allocations...</div>
      </main>
    );
  }

  return (
    <main className="allocations-page">
      <header className="allocations-topbar">
        <Link href="/" className="allocations-brand">
          <span className="allocations-brand-icon">
            <Package size={19} />
          </span>
          <span>PLENTRA</span>
        </Link>

        <Link href="/matches" className="allocations-back">
          <ArrowLeft size={16} />
          Back to matches
        </Link>
      </header>

      <div className="allocations-content">
        <div className="allocations-breadcrumb">
          Workspace <ArrowRight size={13} /> Allocations
        </div>

        <section className="allocations-heading">
          <div>
            <p className="allocations-eyebrow">REDISTRIBUTION WORKFLOW</p>
            <h1>Allocations & Fulfilment</h1>
            <p>
              Turn matching opportunities into tracked resource transfers.
            </p>
          </div>

          <span className="allocations-engine-label">
            <span className="allocations-live-dot" />
            Allocation engine active
          </span>
        </section>

        <section className="allocations-stats">
          <div className="allocation-stat">
            <span>Awaiting review</span>
            <strong>{pendingCount}</strong>
            <Clock3 size={19} />
          </div>

          <div className="allocation-stat">
            <span>Accepted</span>
            <strong>{acceptedCount}</strong>
            <CheckCircle2 size={19} />
          </div>

          <div className="allocation-stat">
            <span>Completed</span>
            <strong>{completedCount}</strong>
            <Package size={19} />
          </div>

          <div className="allocation-stat">
            <span>Total allocations</span>
            <strong>{allocations.length}</strong>
            <RotateCcw size={19} />
          </div>
        </section>

        {message && (
          <div className={`allocation-message allocation-message-${messageType}`}>
            {messageType === "success" ? (
              <CheckCircle2 size={17} />
            ) : (
              <XCircle size={17} />
            )}
            {message}
          </div>
        )}

        <section className="allocation-create-panel">
          <div className="allocation-section-heading">
            <div>
              <p className="allocations-eyebrow">NEW TRANSFER</p>
              <h2>Create an allocation</h2>
              <p>
                Select a compatible surplus listing and demand request.
              </p>
            </div>
            <span className="allocation-plus-icon">
              <Plus size={20} />
            </span>
          </div>

          <form onSubmit={handleCreateAllocation}>
            <div className="allocation-form-grid">
              <label>
                Surplus listing
                <select
                  value={selectedListing}
                  onChange={(event) => setSelectedListing(event.target.value)}
                  required
                >
                  <option value="">Choose a listing</option>
                  {activeListings.map((listing) => (
                    <option key={listing.id} value={listing.id}>
                      {listing.name} — {listing.quantity} {listing.unit} ({listing.location})
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Demand request
                <select
                  value={selectedDemand}
                  onChange={(event) => setSelectedDemand(event.target.value)}
                  required
                >
                  <option value="">Choose a demand</option>
                  {activeDemands.map((demand) => (
                    <option key={demand.id} value={demand.id}>
                      {demand.organization} — {demand.item} ({demand.location})
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Allocation quantity
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                  placeholder="Enter quantity"
                  required
                />
              </label>
            </div>

            {selectedListing && selectedDemand && (() => {
              const listing = listingMap.get(selectedListing);
              const demand = demandMap.get(selectedDemand);

              if (!listing || !demand) return null;

              const available = Math.max(
                0,
                listing.quantity -
                  allocations
                    .filter(
                      (item) =>
                        item.listingId === listing.id &&
                        ["Pending", "Accepted", "Completed"].includes(item.status)
                    )
                    .reduce((sum, item) => sum + item.quantity, 0)
              );

              const remaining = Math.max(
                0,
                demand.quantity -
                  allocations
                    .filter(
                      (item) =>
                        item.demandId === demand.id &&
                        ["Pending", "Accepted", "Completed"].includes(item.status)
                    )
                    .reduce((sum, item) => sum + item.quantity, 0)
              );

              return (
                <div className="allocation-availability">
                  <span>Available surplus: <strong>{available} {listing.unit}</strong></span>
                  <span>Unreserved demand: <strong>{remaining} {demand.unit}</strong></span>
                </div>
              );
            })()}

            <button type="submit" className="allocation-submit">
              Create allocation <ArrowRight size={17} />
            </button>
          </form>
        </section>

        <section className="allocation-records-panel">
          <div className="allocation-section-heading">
            <div>
              <p className="allocations-eyebrow">TRANSFER MANAGEMENT</p>
              <h2>Allocation records</h2>
              <p>Review requests and update their fulfilment status.</p>
            </div>
            <span className="allocation-record-count">
              {allocations.length} records
            </span>
          </div>

          {allocations.length === 0 ? (
            <div className="allocation-empty">
              <Package size={32} />
              <h3>No allocations yet</h3>
              <p>
                Create your first allocation using a surplus listing and a
                matching demand request.
              </p>
              <Link href="/matches">Explore matching opportunities</Link>
            </div>
          ) : (
            <div className="allocation-record-list">
              {[...allocations]
                .sort(
                  (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime()
                )
                .map((allocation) => {
                  const listing = listingMap.get(allocation.listingId);
                  const demand = demandMap.get(allocation.demandId);

                  return (
                    <article className="allocation-record" key={allocation.id}>
                      <div className="allocation-record-top">
                        <div>
                          <span className="allocation-record-id">
                            {allocation.id}
                          </span>
                          <span className={getStatusClass(allocation.status)}>
                            {allocation.status}
                          </span>
                        </div>
                        <time>
                          {new Date(allocation.createdAt).toLocaleString()}
                        </time>
                      </div>

                      <div className="allocation-record-route">
                        <div>
                          <span className="allocation-route-label">SURPLUS</span>
                          <strong>{listing?.name ?? "Listing unavailable"}</strong>
                          <small>{listing?.location ?? "Unknown location"}</small>
                        </div>

                        <ArrowRight size={19} />

                        <div>
                          <span className="allocation-route-label">RECIPIENT</span>
                          <strong>
                            {demand?.organization ?? "Demand unavailable"}
                          </strong>
                          <small>{demand?.item ?? "Unknown item"}</small>
                        </div>
                      </div>

                      <div className="allocation-record-bottom">
                        <strong className="allocation-quantity">
                          {allocation.quantity} {listing?.unit ?? ""}
                        </strong>

                        <div className="allocation-actions">
                          {allocation.status === "Pending" && (
                            <>
                              <button
                                type="button"
                                className="allocation-action allocation-accept"
                                onClick={() =>
                                  handleStatusChange(allocation, "Accepted")
                                }
                              >
                                <CheckCircle2 size={15} /> Accept
                              </button>
                              <button
                                type="button"
                                className="allocation-action allocation-reject"
                                onClick={() =>
                                  handleStatusChange(allocation, "Rejected")
                                }
                              >
                                <XCircle size={15} /> Reject
                              </button>
                            </>
                          )}

                          {allocation.status === "Accepted" && (
                            <>
                              <button
                                type="button"
                                className="allocation-action allocation-complete"
                                onClick={() =>
                                  handleStatusChange(allocation, "Completed")
                                }
                              >
                                <CheckCircle2 size={15} /> Mark completed
                              </button>
                              <button
                                type="button"
                                className="allocation-action allocation-reject"
                                onClick={() =>
                                  handleStatusChange(allocation, "Rejected")
                                }
                              >
                                <XCircle size={15} /> Cancel
                              </button>
                            </>
                          )}

                          {allocation.status === "Completed" && (
                            <span className="allocation-final-label">
                              <CheckCircle2 size={15} /> Handover completed
                            </span>
                          )}

                          {allocation.status === "Rejected" && (
                            <span className="allocation-final-label allocation-rejected-label">
                              <XCircle size={15} /> Request rejected
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
            </div>
          )}
        </section>

        <div className="allocation-note">
          <strong>Prototype note:</strong> This version uses browser localStorage
          and simulates supplier approval and handover confirmation. It is
          suitable for a single-browser demonstration, not concurrent
          multi-user transactions. Production deployment will require
          authenticated roles and database-level transaction protection.
        </div>
      </div>
    </main>
  );
}
