
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BrainCircuit,
  Search,
  MapPin,
  Clock3,
  Package,
  HandHeart,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Filter,
} from "lucide-react";

import { usePersistentState } from "../lib/use-persistent-state";

import {
  calculateMatches,
  type Listing,
  type Demand,
} from "../lib/matching-engine";

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getScoreLabel(score: number) {
  if (score >= 85) return "Excellent match";
  if (score >= 70) return "Strong match";
  if (score >= 50) return "Potential match";
  return "Low compatibility";
}

function getScoreClass(score: number) {
  if (score >= 85) return "match-score-excellent";
  if (score >= 70) return "match-score-strong";
  return "match-score-moderate";
}

export default function MatchesPage() {
  const [listings, , listingsHydrated] =
    usePersistentState<Listing[]>("plentra-surplus", []);

  const [demands, , demandsHydrated] =
    usePersistentState<Demand[]>("plentra-demands", []);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [scoreFilter, setScoreFilter] = useState("All");

  const hydrated = listingsHydrated && demandsHydrated;

  const matches = useMemo(
    () => calculateMatches(listings, demands),
    [listings, demands]
  );

  const categories = useMemo(
    () => Array.from(new Set(matches.map(match => match.listing.category))),
    [matches]
  );

  const filteredMatches = useMemo(() => {
    return matches.filter(match => {
      const term = search.toLowerCase();

      const matchesSearch =
        `${match.listing.name} ${match.demand.organization} ${match.demand.item} ${match.listing.location} ${match.demand.location}`
          .toLowerCase()
          .includes(term);

      const matchesCategory =
        categoryFilter === "All" ||
        match.listing.category === categoryFilter;

      const matchesScore =
        scoreFilter === "All" ||
        (scoreFilter === "Excellent" && match.score >= 85) ||
        (scoreFilter === "Strong" &&
          match.score >= 70 &&
          match.score < 85) ||
        (scoreFilter === "Potential" && match.score < 70);

      return matchesSearch && matchesCategory && matchesScore;
    });
  }, [matches, search, categoryFilter, scoreFilter]);

  const excellentCount = matches.filter(m => m.score >= 85).length;

  const fullCoverageCount = matches.filter(
    m => m.coverage >= 100
  ).length;

  const uniqueListingCount = new Set(
    matches.map(m => m.listing.id)
  ).size;

  if (!hydrated) {
    return (
      <main className="matches-page">
        <div className="matches-loading">
          <BrainCircuit size={30} />
          <h2>Initializing PLENTRA intelligence...</h2>
          <p>Loading surplus and demand information.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="matches-page">

      <header className="matches-topbar">
        <Link href="/" className="matches-brand">
          <span className="matches-brand-icon">
            <BrainCircuit size={19} />
          </span>
          <span>PLENTRA<span>.</span></span>
        </Link>

        <div className="matches-top-right">
          <span className="matches-demo">INTELLIGENCE ENGINE</span>

          <Link href="/" className="matches-back">
            <ArrowLeft size={15} />
            Dashboard
          </Link>
        </div>
      </header>

      <div className="matches-content">

        <div className="matches-breadcrumb">
          WORKSPACE <span>/</span> INTELLIGENCE <span>/</span> MATCHES
        </div>

        <section className="matches-heading">
          <div>
            <div className="matches-eyebrow">
              <span className="matches-live-dot" />
              RESOURCE REDISTRIBUTION INTELLIGENCE
            </div>

            <h1>Smart matches<span>.</span></h1>

            <p>
              Discover the most suitable redistribution opportunities
              between available surplus and community demand.
            </p>
          </div>

          <div className="matches-engine-status">
            <span><Sparkles size={15} /></span>
            <div>
              <strong>Engine active</strong>
              <small>Explainable matching</small>
            </div>
          </div>
        </section>

        <section className="matches-overview">

          <div className="matches-stat">
            <div className="matches-stat-icon">
              <BrainCircuit size={18} />
            </div>
            <span>Potential matches</span>
            <strong>{matches.length}</strong>
            <small>Compatible opportunities</small>
          </div>

          <div className="matches-stat">
            <div className="matches-stat-icon">
              <TrendingUp size={18} />
            </div>
            <span>Excellent matches</span>
            <strong>{excellentCount}</strong>
            <small>Compatibility score 85+</small>
          </div>

          <div className="matches-stat">
            <div className="matches-stat-icon">
              <CheckCircle2 size={18} />
            </div>
            <span>Full quantity coverage</span>
            <strong>{fullCoverageCount}</strong>
            <small>Can satisfy entire demand</small>
          </div>

          <div className="matches-stat">
            <div className="matches-stat-icon">
              <Package size={18} />
            </div>
            <span>Matched supply sources</span>
            <strong>{uniqueListingCount}</strong>
            <small>Distinct available listings</small>
          </div>

        </section>

        <section className="matches-panel">

          <div className="matches-panel-heading">
            <div>
              <span className="matches-section-label">
                ENGINE OUTPUT
              </span>
              <h2>Recommended opportunities</h2>
              <p>
                Ranked using category, quantity, location,
                demand priority and freshness.
              </p>
            </div>

            <span className="matches-count">
              {filteredMatches.length} RESULTS
            </span>
          </div>

          <div className="matches-toolbar">

            <div className="matches-search">
              <Search size={16} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search resource, recipient or location..."
              />
            </div>

            <div className="matches-filter">
              <Filter size={15} />
              <select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
              >
                <option value="All">All categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <select
              className="matches-score-filter"
              value={scoreFilter}
              onChange={e => setScoreFilter(e.target.value)}
              aria-label="Filter by compatibility"
            >
              <option value="All">All compatibility</option>
              <option value="Excellent">Excellent (85+)</option>
              <option value="Strong">Strong (70–84)</option>
              <option value="Potential">Potential (below 70)</option>
            </select>

          </div>

          <div className="matches-results">

            {filteredMatches.map((match, index) => (

              <article
                className="match-card"
                key={`${match.listing.id}-${match.demand.id}`}
              >

                <div className="match-card-top">

                  <div className="match-rank">
                    <span>#{String(index + 1).padStart(2, "0")}</span>
                    <span>RANKED OPPORTUNITY</span>
                  </div>

                  <div className={`match-score ${getScoreClass(match.score)}`}>
                    <strong>{match.score}</strong>
                    <span>/ 100</span>
                    <small>{getScoreLabel(match.score)}</small>
                  </div>

                </div>

                <div className="match-connection">

                  <div className="match-party">
                    <div className="match-party-icon supply-icon">
                      <Package size={19} />
                    </div>

                    <div>
                      <span>AVAILABLE SURPLUS</span>
                      <h3>{match.listing.name}</h3>
                      <p>{match.listing.id} · {match.listing.category}</p>
                    </div>
                  </div>

                  <div className="match-arrow">
                    <ArrowUpRight size={19} />
                  </div>

                  <div className="match-party">
                    <div className="match-party-icon demand-icon">
                      <HandHeart size={19} />
                    </div>

                    <div>
                      <span>DEMAND RECIPIENT</span>
                      <h3>{match.demand.organization}</h3>
                      <p>{match.demand.id} · {match.demand.priority} priority</p>
                    </div>
                  </div>

                </div>

                <div className="match-quantity">

                  <div className="match-quantity-heading">
                    <div>
                      <span>QUANTITY COVERAGE</span>
                      <strong>
                        {match.suggestedQuantity} {match.listing.unit}
                        <small> / {match.demand.quantity} {match.demand.unit}</small>
                      </strong>
                    </div>

                    <strong className="match-coverage">
                      {match.coverage}%
                    </strong>
                  </div>

                  <div className="match-progress">
                    <div
                      style={{
                        width: `${Math.min(match.coverage, 100)}%`
                      }}
                    />
                  </div>

                  <div className="match-quantity-footer">
                    <span>Available: {match.listing.quantity} {match.listing.unit}</span>
                    <span>Requested: {match.demand.quantity} {match.demand.unit}</span>
                  </div>

                </div>

                <div className="match-details">

                  <div>
                    <MapPin size={14} />
                    <span>
                      Supply: {match.listing.location}
                    </span>
                  </div>

                  <div>
                    <MapPin size={14} />
                    <span>
                      Demand: {match.demand.location}
                    </span>
                  </div>

                  <div>
                    <Clock3 size={14} />
                    <span>
                      Needed by: {formatDate(match.demand.neededBy)}
                    </span>
                  </div>

                  <div>
                    <Clock3 size={14} />
                    <span>
                      Expires: {formatDate(match.listing.expiry)}
                    </span>
                  </div>

                </div>

                <div className="match-explanation">

                  <div className="match-explanation-heading">
                    <Sparkles size={16} />
                    <strong>Why this match?</strong>
                  </div>

                  <ul>
                    {match.reasons.map((reason, i) => (
                      <li key={i}>
                        <CheckCircle2 size={14} />
                        {reason}
                      </li>
                    ))}
                  </ul>

                  {match.warnings.length > 0 && (
                    <div className="match-warnings">
                      {match.warnings.map((warning, i) => (
                        <p key={i}>
                          <AlertCircle size={14} />
                          {warning}
                        </p>
                      ))}
                    </div>
                  )}

                </div>

                <div className="match-card-footer">
                  <span>
                    Recommendation only · No inventory reserved
                  </span>

                  <Link href="/surplus">
                    View inventory <ArrowUpRight size={14} />
                  </Link>
                </div>

              </article>

            ))}

            {filteredMatches.length === 0 && (
              <div className="matches-empty">

                <div className="matches-empty-icon">
                  <BrainCircuit size={30} />
                </div>

                <h3>
                  {matches.length === 0
                    ? "No compatible matches yet"
                    : "No results for these filters"}
                </h3>

                <p>
                  {matches.length === 0
                    ? "Add available surplus and active demand requests with compatible categories, units and dates. PLENTRA will evaluate them automatically."
                    : "Try changing your search or compatibility filters."}
                </p>

                {matches.length === 0 && (
                  <div className="matches-empty-actions">
                    <Link href="/surplus">
                      Add surplus <ArrowUpRight size={15} />
                    </Link>

                    <Link href="/demand">
                      Add demand <ArrowUpRight size={15} />
                    </Link>
                  </div>
                )}

              </div>
            )}

          </div>

          <div className="matches-table-footer">
            <span>PLENTRA deterministic matching engine</span>
            <span>Recommendations are recalculated from saved browser data.</span>
          </div>

        </section>

        <section className="matches-disclaimer">
          <AlertCircle size={17} />
          <p>
            <strong>Recommendation notice:</strong> Compatibility scores
            help prioritise opportunities. They do not guarantee a successful
            transfer, verified travel distance or food safety. Suppliers and
            recipients must confirm availability and handling before allocation.
          </p>
        </section>

        <footer className="matches-footer">
          <span>© 2026 PLENTRA</span>
          <span>Nothing extra. Nothing wasted.</span>
          <span>Intelligence prototype</span>
        </footer>

      </div>
    </main>
  );
}
