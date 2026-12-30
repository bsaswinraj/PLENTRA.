
"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";

import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Crosshair,
  MapPin,
  Package,
  Route,
  Target,
  Users,
} from "lucide-react";

import { usePersistentState } from "../lib/use-persistent-state";

import type { Listing, Demand } from "../lib/matching-engine";
import type { Allocation } from "../lib/allocation-engine";

import {
  buildMapConnections,
  buildMapPoints,
  findNearbyOpportunities,
  getCoordinates,
} from "../lib/geo-engine";

const PlentraMap = dynamic(() => import("./map-view"), {
  ssr: false,
  loading: () => (
    <div className="plentra-map-loading">
      Preparing geographical intelligence...
    </div>
  ),
});

type MapFilter = "all" | "surplus" | "demand" | "completed";

export default function GeospatialPage() {
  const [listings] = usePersistentState<Listing[]>(
    "plentra-surplus",
    []
  );

  const [demands] = usePersistentState<Demand[]>(
    "plentra-demands",
    []
  );

  const [allocations] = usePersistentState<Allocation[]>(
    "plentra-allocations",
    []
  );

  const [radius, setRadius] = useState(25);
  const [filter, setFilter] = useState<MapFilter>("all");

  const mapPoints = useMemo(
    () => buildMapPoints(listings, demands),
    [listings, demands]
  );

  const mapConnections = useMemo(
    () => buildMapConnections(listings, demands, allocations),
    [listings, demands, allocations]
  );

  const opportunities = useMemo(
    () =>
      findNearbyOpportunities(
        listings,
        demands,
        allocations,
        radius
      ),
    [listings, demands, allocations, radius]
  );

  const supportedListings = listings.filter(
    (item) => getCoordinates(item.location) !== null
  );

  const supportedDemands = demands.filter(
    (item) => getCoordinates(item.location) !== null
  );

  const unmappedListings = listings.filter(
    (item) => getCoordinates(item.location) === null
  );

  const unmappedDemands = demands.filter(
    (item) => getCoordinates(item.location) === null
  );

  const supportedLocations = new Set(
    mapPoints.map((point) => `${point.lat}:${point.lng}`)
  ).size;

  const completedConnections = mapConnections.filter(
    (item) => item.status === "Completed"
  );

  const activeConnections = mapConnections.filter(
    (item) => item.status === "Accepted"
  );

  const formatDistance = (distance: number) =>
    distance < 10 ? distance.toFixed(1) : distance.toFixed(0);

  if (!listings || !demands || !allocations) {
    return null;
  }

  return (
    <main className="geo-page">
      <header className="geo-topbar">
        <Link href="/" className="geo-brand">
          <span className="geo-brand-icon">
            <MapPin size={19} />
          </span>
          PLENTRA
        </Link>

        <Link href="/impact" className="geo-back">
          <ArrowLeft size={16} />
          Impact intelligence
        </Link>
      </header>

      <div className="geo-content">
        <div className="geo-breadcrumb">
          Workspace <ArrowRight size={13} /> Geospatial intelligence
        </div>

        <section className="geo-heading">
          <div>
            <p className="geo-eyebrow">LOCATION-AWARE REDISTRIBUTION</p>
            <h1>Geospatial Intelligence</h1>
            <p>
              Discover nearby resources, unmet demand and active
              redistribution connections.
            </p>
          </div>

          <span className="geo-status">
            <span />
            Location engine active
          </span>
        </section>

        <section className="geo-stats">
          <article>
            <span>Mapped surplus listings</span>
            <strong>{supportedListings.length}</strong>
            <Package size={19} />
          </article>

          <article>
            <span>Mapped demand requests</span>
            <strong>{supportedDemands.length}</strong>
            <Users size={19} />
          </article>

          <article>
            <span>Nearby opportunities</span>
            <strong>{opportunities.length}</strong>
            <Target size={19} />
          </article>

          <article>
            <span>Mapped locations</span>
            <strong>{supportedLocations}</strong>
            <MapPin size={19} />
          </article>
        </section>

        <section className="geo-map-panel">
          <div className="geo-map-header">
            <div>
              <p className="geo-eyebrow">REDISTRIBUTION NETWORK</p>
              <h2>Live resource map</h2>
              <p>
                Explore supported locations across the Kollam region.
              </p>
            </div>

            <div className="geo-legend">
              <span>
                <i className="geo-legend-surplus" /> Surplus
              </span>
              <span>
                <i className="geo-legend-demand" /> Demand
              </span>
              <span>
                <i className="geo-legend-completed" /> Completed transfer
              </span>
            </div>
          </div>

          <div className="geo-map-filters">
            {([
              ["all", "All activity"],
              ["surplus", "Surplus"],
              ["demand", "Demand"],
              ["completed", "Transfers"],
            ] as [MapFilter, string][]).map(([value, label]) => (
              <button
                type="button"
                key={value}
                className={filter === value ? "active" : ""}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>

          <PlentraMap
            points={mapPoints}
            connections={mapConnections}
            filter={filter}
          />

          <div className="geo-map-footer">
            <span>
              <Crosshair size={14} />
              Approximate town-centre coordinates
            </span>
            <span>Map tiles © OpenStreetMap contributors</span>
          </div>
        </section>

        <section className="geo-nearby-panel">
          <div className="geo-section-heading">
            <div>
              <p className="geo-eyebrow">PROXIMITY DISCOVERY</p>
              <h2>Nearby redistribution opportunities</h2>
              <p>
                Compatible listings ranked by geographical distance.
              </p>
            </div>

            <div className="geo-radius-control">
              <label htmlFor="geo-radius">
                Search radius <strong>{radius} km</strong>
              </label>
              <input
                id="geo-radius"
                type="range"
                min="5"
                max="100"
                step="5"
                value={radius}
                onChange={(event) => setRadius(Number(event.target.value))}
              />
            </div>
          </div>

          {opportunities.length === 0 ? (
            <div className="geo-empty">
              <Route size={30} />
              <h3>No nearby opportunities found</h3>
              <p>
                Try increasing the search radius, or add compatible
                surplus and demand records in supported locations.
              </p>
              <div>
                <Link href="/surplus">Add surplus</Link>
                <Link href="/demand">Register demand</Link>
              </div>
            </div>
          ) : (
            <div className="geo-opportunity-list">
              {opportunities.slice(0, 10).map((item) => (
                <article
                  className="geo-opportunity-card"
                  key={`${item.listing.id}-${item.demand.id}`}
                >
                  <div className="geo-opportunity-distance">
                    <Route size={17} />
                    <strong>{formatDistance(item.distanceKm)} km</strong>
                    <span>straight-line distance</span>
                  </div>

                  <div className="geo-opportunity-route">
                    <div>
                      <span>SURPLUS</span>
                      <strong>{item.listing.name}</strong>
                      <small>{item.listing.location}</small>
                    </div>

                    <ArrowRight size={18} />

                    <div>
                      <span>DEMAND</span>
                      <strong>{item.demand.organization}</strong>
                      <small>{item.demand.location}</small>
                    </div>
                  </div>

                  <div className="geo-opportunity-quantity">
                    <strong>
                      {item.suggestedQuantity} {item.listing.unit}
                    </strong>
                    <span>Suggested transferable quantity</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="geo-bottom-grid">
          <article className="geo-info-card">
            <div className="geo-info-icon">
              <Activity size={19} />
            </div>
            <div>
              <p className="geo-eyebrow">ACTIVE CONNECTIONS</p>
              <h3>{activeConnections.length}</h3>
              <span>Accepted transfers awaiting completion</span>
            </div>
          </article>

          <article className="geo-info-card">
            <div className="geo-info-icon">
              <Target size={19} />
            </div>
            <div>
              <p className="geo-eyebrow">COMPLETED CONNECTIONS</p>
              <h3>{completedConnections.length}</h3>
              <span>Confirmed redistribution transfers</span>
            </div>
          </article>
        </section>

        {(unmappedListings.length > 0 || unmappedDemands.length > 0) && (
          <section className="geo-unmapped">
            <h3>Locations awaiting mapping</h3>
            <p>
              These records use place names that are not currently in
              PLENTRA's coordinate registry. They are excluded from
              distance calculations and the map.
            </p>

            {unmappedListings.length > 0 && (
              <div>
                <strong>Surplus:</strong>{" "}
                {unmappedListings.map((item) => item.location).join(", ")}
              </div>
            )}

            {unmappedDemands.length > 0 && (
              <div>
                <strong>Demand:</strong>{" "}
                {unmappedDemands.map((item) => item.location).join(", ")}
              </div>
            )}
          </section>
        )}

        <section className="geo-note">
          <strong>Geospatial accuracy:</strong> Distances are calculated
          between approximate town-centre coordinates using the Haversine
          formula. They are not driving distances, route recommendations
          or live traffic estimates. The current location registry is
          limited to selected places in Kollam district.
        </section>

        <footer className="geo-footer">
          <span>PLENTRA · Nothing extra. Nothing wasted.</span>
          <span>Location intelligence for smarter redistribution.</span>
        </footer>
      </div>
    </main>
  );
}
