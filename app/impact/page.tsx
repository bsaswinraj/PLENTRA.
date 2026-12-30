
"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock3,
  Leaf,
  MapPin,
  Package,
  TrendingUp,
  Users,
} from "lucide-react";

import { usePersistentState } from "../lib/use-persistent-state";
import type { Listing, Demand } from "../lib/matching-engine";
import type { Allocation } from "../lib/allocation-engine";

export default function ImpactPage() {
  const [listings, , listingsHydrated] =
    usePersistentState<Listing[]>("plentra-surplus", []);

  const [demands, , demandsHydrated] =
    usePersistentState<Demand[]>("plentra-demands", []);

  const [allocations, , allocationsHydrated] =
    usePersistentState<Allocation[]>("plentra-allocations", []);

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

  const completed = allocations.filter(
    (item) => item.status === "Completed"
  );

  const pending = allocations.filter(
    (item) => item.status === "Pending"
  );

  const accepted = allocations.filter(
    (item) => item.status === "Accepted"
  );

  const rejected = allocations.filter(
    (item) => item.status === "Rejected"
  );

  const committed = allocations.filter((item) =>
    ["Pending", "Accepted", "Completed"].includes(item.status)
  );

  const totalCompletedQuantity = completed.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalCommittedQuantity = committed.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const completionRate =
    committed.length > 0
      ? Math.round((completed.length / committed.length) * 100)
      : 0;

  const unitTotals = useMemo(() => {
    const totals = new Map<string, number>();

    completed.forEach((allocation) => {
      const listing = listingMap.get(allocation.listingId);
      const unit = listing?.unit || "units";

      totals.set(
        unit,
        (totals.get(unit) || 0) + allocation.quantity
      );
    });

    return [...totals.entries()].sort((a, b) => b[1] - a[1]);
  }, [completed, listingMap]);

  const categoryStats = useMemo(() => {
    const stats = new Map<string, number>();

    completed.forEach((allocation) => {
      const listing = listingMap.get(allocation.listingId);
      const category = listing?.category || "Other";

      stats.set(category, (stats.get(category) || 0) + 1);
    });

    return [...stats.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [completed, listingMap]);

  const locationStats = useMemo(() => {
    const stats = new Map<string, number>();

    completed.forEach((allocation) => {
      const listing = listingMap.get(allocation.listingId);
      const location = listing?.location || "Unknown";

      stats.set(location, (stats.get(location) || 0) + 1);
    });

    return [...stats.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [completed, listingMap]);

  const recipientStats = useMemo(() => {
    const stats = new Map<string, number>();

    completed.forEach((allocation) => {
      const demand = demandMap.get(allocation.demandId);
      const recipient = demand?.organization || "Unknown recipient";

      stats.set(recipient, (stats.get(recipient) || 0) + 1);
    });

    return [...stats.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [completed, demandMap]);

  const recentCompleted = [...completed]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() -
        new Date(a.updatedAt).getTime()
    )
    .slice(0, 5);

  const maxCategoryCount = Math.max(
    1,
    ...categoryStats.map((item) => item.count)
  );

  const maxLocationCount = Math.max(
    1,
    ...locationStats.map((item) => item.count)
  );

  const totalSurplusListed = listings.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const formatQuantity = (value: number) =>
    Number.isInteger(value) ? value.toString() : value.toFixed(2);

  if (!hydrated) {
    return (
      <main className="impact-page">
        <div className="impact-loading">Calculating PLENTRA impact...</div>
      </main>
    );
  }

  return (
    <main className="impact-page">
      <header className="impact-topbar">
        <Link href="/" className="impact-brand">
          <span className="impact-brand-icon">
            <Leaf size={19} />
          </span>
          <span>PLENTRA</span>
        </Link>

        <Link href="/allocations" className="impact-back">
          <ArrowLeft size={16} />
          Allocations
        </Link>
      </header>

      <div className="impact-content">
        <div className="impact-breadcrumb">
          Workspace <ArrowRight size={13} /> Impact intelligence
        </div>

        <section className="impact-heading">
          <div>
            <p className="impact-eyebrow">MEASURING WHAT MATTERS</p>
            <h1>Impact Intelligence</h1>
            <p>
              Every completed transfer represents a resource put to better use.
            </p>
          </div>

          <div className="impact-live">
            <span />
            Live from your PLENTRA records
          </div>
        </section>

        <section className="impact-hero">
          <div className="impact-hero-copy">
            <div className="impact-hero-label">
              <Leaf size={15} /> PLENTRA IMPACT SNAPSHOT
            </div>

            <h2>Resources redistributed.<br />Communities supported.</h2>

            <p>
              A view of the transfers successfully completed through
              your redistribution workflow.
            </p>

            <Link href="/allocations" className="impact-hero-link">
              View allocation records <ArrowRight size={16} />
            </Link>
          </div>

          <div className="impact-hero-visual">
            <div className="impact-circle impact-circle-one" />
            <div className="impact-circle impact-circle-two" />
            <div className="impact-leaf-symbol">
              <Leaf size={58} strokeWidth={1.4} />
            </div>
            <span className="impact-orbit-label">NOTHING EXTRA.</span>
            <span className="impact-orbit-label impact-orbit-label-two">
              NOTHING WASTED.
            </span>
          </div>
        </section>

        <section className="impact-metrics">
          <article className="impact-metric impact-metric-primary">
            <div className="impact-metric-top">
              <span>Completed handovers</span>
              <CheckCircle2 size={19} />
            </div>
            <strong>{completed.length}</strong>
            <small>Successfully completed transfers</small>
          </article>

          <article className="impact-metric">
            <div className="impact-metric-top">
              <span>Quantity redistributed</span>
              <Package size={19} />
            </div>
            <strong>{formatQuantity(totalCompletedQuantity)}</strong>
            <small>
              {unitTotals.length > 0
                ? unitTotals.map(([unit, value]) =>
                    `${formatQuantity(value)} ${unit}`
                  ).join(" · ")
                : "No completed quantities yet"}
            </small>
          </article>

          <article className="impact-metric">
            <div className="impact-metric-top">
              <span>Fulfilment rate</span>
              <TrendingUp size={19} />
            </div>
            <strong>{completionRate}%</strong>
            <small>Completed / non-rejected allocations</small>
          </article>

          <article className="impact-metric">
            <div className="impact-metric-top">
              <span>Active reservations</span>
              <Clock3 size={19} />
            </div>
            <strong>{pending.length + accepted.length}</strong>
            <small>
              {pending.length} pending · {accepted.length} accepted
            </small>
          </article>
        </section>

        <section className="impact-main-grid">
          <article className="impact-panel">
            <div className="impact-panel-heading">
              <div>
                <p className="impact-eyebrow">RESOURCE DISTRIBUTION</p>
                <h2>Category performance</h2>
              </div>
              <span className="impact-panel-icon">
                <Package size={18} />
              </span>
            </div>

            {categoryStats.length === 0 ? (
              <div className="impact-empty-small">
                Complete allocations to see category performance.
              </div>
            ) : (
              <div className="impact-bars">
                {categoryStats.map((item) => (
                  <div className="impact-bar-row" key={item.name}>
                    <div className="impact-bar-label">
                      <span>{item.name}</span>
                      <strong>{item.count} transfers</strong>
                    </div>
                    <div className="impact-bar-track">
                      <div
                        className="impact-bar-fill"
                        style={{
                          width: `${(item.count / maxCategoryCount) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <p className="impact-chart-note">
              Based on completed transfers, not listed inventory.
            </p>
          </article>

          <article className="impact-panel">
            <div className="impact-panel-heading">
              <div>
                <p className="impact-eyebrow">WORKFLOW OVERVIEW</p>
                <h2>Allocation status</h2>
              </div>
              <span className="impact-panel-icon">
                <Activity size={18} />
              </span>
            </div>

            <div className="impact-status-total">
              <strong>{allocations.length}</strong>
              <span>Total allocation records</span>
            </div>

            {[
              { label: "Completed", count: completed.length, className: "completed" },
              { label: "Accepted", count: accepted.length, className: "accepted" },
              { label: "Pending", count: pending.length, className: "pending" },
              { label: "Rejected", count: rejected.length, className: "rejected" },
            ].map((item) => (
              <div className="impact-status-row" key={item.label}>
                <span>
                  <i className={`impact-status-dot ${item.className}`} />
                  {item.label}
                </span>
                <strong>{item.count}</strong>
              </div>
            ))}

            <div className="impact-status-foot">
              {totalCommittedQuantity > 0
                ? `${formatQuantity(totalCompletedQuantity)} of ${formatQuantity(totalCommittedQuantity)} committed quantity units completed.`
                : "No committed allocations yet."}
            </div>
          </article>
        </section>

        <section className="impact-main-grid">
          <article className="impact-panel">
            <div className="impact-panel-heading">
              <div>
                <p className="impact-eyebrow">COMMUNITY REACH</p>
                <h2>Active recipient organisations</h2>
              </div>
              <Users size={19} />
            </div>

            {recipientStats.length === 0 ? (
              <div className="impact-empty-small">
                Recipient activity will appear after completed handovers.
              </div>
            ) : (
              <div className="impact-ranking-list">
                {recipientStats.map((item, index) => (
                  <div className="impact-ranking-row" key={item.name}>
                    <span className="impact-ranking-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <strong>{item.name}</strong>
                      <small>Completed transfers</small>
                    </div>
                    <b>{item.count}</b>
                  </div>
                ))}
              </div>
            )}
          </article>

          <article className="impact-panel">
            <div className="impact-panel-heading">
              <div>
                <p className="impact-eyebrow">GEOGRAPHICAL ACTIVITY</p>
                <h2>Distribution locations</h2>
              </div>
              <MapPin size={19} />
            </div>

            {locationStats.length === 0 ? (
              <div className="impact-empty-small">
                Location activity will appear after completed handovers.
              </div>
            ) : (
              <div className="impact-location-list">
                {locationStats.map((item) => (
                  <div className="impact-location-row" key={item.name}>
                    <div className="impact-location-name">
                      <MapPin size={15} />
                      <span>{item.name}</span>
                    </div>
                    <div className="impact-location-bar">
                      <div
                        style={{
                          width: `${(item.count / maxLocationCount) * 100}%`,
                        }}
                      />
                    </div>
                    <strong>{item.count}</strong>
                  </div>
                ))}
              </div>
            )}
          </article>
        </section>

        <section className="impact-panel impact-unit-panel">
          <div className="impact-panel-heading">
            <div>
              <p className="impact-eyebrow">MEASURED RESOURCE VOLUME</p>
              <h2>Redistributed by measurement unit</h2>
            </div>
            <Award size={20} />
          </div>

          {unitTotals.length === 0 ? (
            <div className="impact-empty-small">
              No completed resource quantities to measure yet.
            </div>
          ) : (
            <div className="impact-unit-grid">
              {unitTotals.map(([unit, value]) => (
                <div className="impact-unit-card" key={unit}>
                  <span>{unit}</span>
                  <strong>{formatQuantity(value)}</strong>
                  <small>Successfully redistributed</small>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="impact-panel impact-recent-panel">
          <div className="impact-panel-heading">
            <div>
              <p className="impact-eyebrow">VERIFIED WORKFLOW EVENTS</p>
              <h2>Recent completed transfers</h2>
            </div>
            <Link href="/allocations" className="impact-view-all">
              View all <ArrowRight size={15} />
            </Link>
          </div>

          {recentCompleted.length === 0 ? (
            <div className="impact-empty-small">
              Your completed transfers will appear here.
            </div>
          ) : (
            <div className="impact-recent-list">
              {recentCompleted.map((allocation) => {
                const listing = listingMap.get(allocation.listingId);
                const demand = demandMap.get(allocation.demandId);

                return (
                  <div className="impact-recent-row" key={allocation.id}>
                    <span className="impact-recent-check">
                      <CheckCircle2 size={17} />
                    </span>

                    <div className="impact-recent-details">
                      <strong>
                        {listing?.name || "Resource transfer"}
                      </strong>
                      <small>
                        {demand?.organization || "Recipient unavailable"}
                      </small>
                    </div>

                    <strong className="impact-recent-quantity">
                      {formatQuantity(allocation.quantity)} {listing?.unit || ""}
                    </strong>

                    <time>
                      {new Date(allocation.updatedAt).toLocaleDateString()}
                    </time>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="impact-estimate">
          <div className="impact-estimate-icon">
            <Leaf size={23} />
          </div>
          <div>
            <p className="impact-eyebrow">ESTIMATED WASTE DIVERSION</p>
            <h2>{formatQuantity(totalCompletedQuantity)} resource units redistributed</h2>
            <p>
              This is a proxy based on completed allocation quantities.
              It is not a measured weight of waste prevented, a carbon
              calculation, or a food-safety certification.
            </p>
          </div>
        </section>

        <footer className="impact-footer">
          <span>PLENTRA · Nothing extra. Nothing wasted.</span>
          <span>Impact metrics update from saved allocation records.</span>
        </footer>
      </div>
    </main>
  );
}
