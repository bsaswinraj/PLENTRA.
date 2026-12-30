
"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Package,
  HandHeart,
  GitMerge,
  Activity,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  MapPin,
  Clock3,
  Leaf,
  ChevronDown,
  Menu,
  X,
  Wheat,
  Milk,
  Carrot,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const listings = [
  {
    id: "PL-1024",
    name: "Fresh vegetables",
    category: "Vegetables",
    quantity: "24 kg",
    location: "Kollam",
    expiry: "Today, 8:00 PM",
    status: "Available",
    icon: Carrot,
  },
  {
    id: "PL-1025",
    name: "Fresh milk",
    category: "Dairy",
    quantity: "18 litres",
    location: "Kollam",
    expiry: "Today, 6:00 PM",
    status: "Matched",
    icon: Milk,
  },
  {
    id: "PL-1026",
    name: "Wheat flour",
    category: "Grains",
    quantity: "35 kg",
    location: "Kottiyam",
    expiry: "Jan 02, 2027",
    status: "Available",
    icon: Wheat,
  },
];

const matches = [
  {
    id: "MT-2041",
    supplier: "Green Basket Store",
    recipient: "Community Kitchen",
    item: "Fresh vegetables",
    quantity: "12 kg",
    distance: "2.4 km",
    score: 96,
    reason: "Strong category match · Nearby · Urgent demand",
  },
  {
    id: "MT-2042",
    supplier: "Daily Dairy",
    recipient: "Hope Foundation",
    item: "Fresh milk",
    quantity: "8 litres",
    distance: "3.1 km",
    score: 89,
    reason: "Compatible quantity · Nearby pickup",
  },
  {
    id: "MT-2043",
    supplier: "Grain House",
    recipient: "Local Food Bank",
    item: "Wheat flour",
    quantity: "20 kg",
    distance: "5.6 km",
    score: 82,
    reason: "Category match · Sufficient availability",
  },
];

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Surplus inventory", icon: Package },
  { label: "Demand requests", icon: HandHeart },
  { label: "Smart matches", icon: GitMerge },
  { label: "Activity", icon: Activity },
];

export default function Home() {
  const router = useRouter();
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      const matchesSearch =
        `${item.name} ${item.category} ${item.location}`
          .toLowerCase()
          .includes(query.toLowerCase());

      const matchesFilter =
        filter === "All" || item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [query, filter]);

  return (
    <main className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-symbol">
            <GitMerge size={23} strokeWidth={2.5} />
          </div>
          <div>
            <div className="brand-name">PLENTRA<span>.</span></div>
            <div className="brand-caption">RESOURCE INTELLIGENCE</div>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="nav-list">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`nav-item ${active === item.label ? "active" : ""}`}
                onClick={() => {
  if (item.label === "Surplus inventory") {
    router.push("/surplus");
  } else if (item.label === "Demand requests") {
    router.push("/demand");
    } else if (item.label === "Matches") {
  router.push("/matches");
  } else if (item.label === "Allocations") {
  router.push("/allocations");
  } else if (item.label === "Impact intelligence") {
  router.push("/impact");
  } else if (item.label === "Geospatial intelligence") {
  router.push("/map");
  } else {
    setActive(item.label);
  }
  setMenuOpen(false);
}}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.label === "Smart matches" && (
                  <span className="nav-count">3</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="impact-card">
            <div className="impact-icon"><Leaf size={18} /></div>
            <p className="impact-title">Make every resource count.</p>
            <p className="impact-text">
              Every successful redistribution creates a meaningful impact.
            </p>
            <div className="impact-line">
              <span>OUR MISSION</span>
              <ArrowUpRight size={15} />
            </div>
          </div>

          <button
            className={`nav-item ${active === "Settings" ? "active" : ""}`}
            onClick={() => setActive("Settings")}
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="avatar">P</div>
            <div className="profile-info">
              <strong>PLENTRA Admin</strong>
              <span>Workspace owner</span>
            </div>
            <ChevronDown size={16} className="profile-chevron" />
          </div>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>
            <div className="breadcrumb">
              Workspace <span>/</span> <strong>{active}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <span className="demo-label">DEMO ENVIRONMENT</span>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>
            <div className="top-avatar">P</div>
          </div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow">
                <span className="live-dot" /> RESOURCE NETWORK OVERVIEW
              </div>
              <h1>Good evening<span>.</span></h1>
              <p className="welcome-subtitle">
                Here's what's happening across your redistribution network.
              </p>
            </div>
            <button
              className="primary-button"
              onClick={() => router.push("/surplus")}
            >
              <Plus size={18} />
              Add surplus
            </button>
          </section>

          <section className="stats-grid">
            <StatCard
              label="Total surplus"
              value="248"
              unit="kg"
              note="Resources listed"
              change="+12.8%"
              positive
              icon={Package}
            />
            <StatCard
              label="Successfully matched"
              value="186"
              unit="kg"
              note="Resources redistributed"
              change="+8.4%"
              positive
              icon={GitMerge}
            />
            <StatCard
              label="Active demands"
              value="32"
              unit=""
              note="Open requests"
              change="+5 new"
              positive
              icon={HandHeart}
            />
            <StatCard
              label="Successful matches"
              value="24"
              unit=""
              note="Completed connections"
              change="+16.2%"
              positive
              icon={CheckCircle2}
            />
          </section>

          <section className="insight-banner">
            <div className="insight-symbol">
              <Sparkles size={21} />
            </div>
            <div className="insight-copy">
              <strong>Your network has opportunities.</strong>
              <span>
                3 potential redistribution matches are waiting for review.
              </span>
            </div>
            <button
              className="insight-action"
              onClick={() => setActive("Smart matches")}
            >
              Explore matches <ArrowUpRight size={16} />
            </button>
          </section>

          <section className="dashboard-grid">
            <div className="panel inventory-panel">
              <div className="panel-heading">
                <div>
                  <h2>Recent surplus</h2>
                  <p>Resources currently available in the network</p>
                </div>
                <button
                  className="text-action"
                  onClick={() => router.push("/surplus")}
                >
                  View all <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="table-controls">
                <div className="search-box">
                  <Search size={16} />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search resources..."
                  />
                </div>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  aria-label="Filter surplus by status"
                >
                  <option>All</option>
                  <option>Available</option>
                  <option>Matched</option>
                </select>
              </div>

              <div className="listing-list">
                {filteredListings.length > 0 ? (
                  filteredListings.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div className="listing-row" key={item.id}>
                        <div className="listing-icon"><Icon size={19} /></div>
                        <div className="listing-main">
                          <strong>{item.name}</strong>
                          <span>{item.id} · {item.category}</span>
                        </div>
                        <div className="listing-quantity">
                          <strong>{item.quantity}</strong>
                          <span>{item.location}</span>
                        </div>
                        <div className="listing-expiry">
                          <Clock3 size={13} />
                          <span>{item.expiry}</span>
                        </div>
                        <span className={`status ${item.status.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <div className="empty-state">
                    No matching resources found.
                  </div>
                )}
              </div>

              <div className="panel-footer">
                Showing {filteredListings.length} demo listings
                <span>Sample data · Not live inventory</span>
              </div>
            </div>

            <div className="panel matches-panel">
              <div className="panel-heading">
                <div>
                  <h2>Intelligent matches</h2>
                  <p>Recommended redistribution opportunities</p>
                </div>
                <div className="match-sparkle"><Sparkles size={17} /></div>
              </div>

              <div className="match-list">
                {matches.map((match) => (
                  <div className="match-card" key={match.id}>
                    <div className="match-top">
                      <span className="match-id">{match.id}</span>
                      <span className="match-score">
                        {match.score}% <small>FIT</small>
                      </span>
                    </div>
                    <h3>{match.item}</h3>
                    <div className="match-route">
                      <span>{match.supplier}</span>
                      <ArrowUpRight size={14} />
                      <span>{match.recipient}</span>
                    </div>
                    <div className="match-meta">
                      <span><Package size={13} /> {match.quantity}</span>
                      <span><MapPin size={13} /> {match.distance}</span>
                    </div>
                    <p className="match-reason">{match.reason}</p>
                  </div>
                ))}
              </div>

              <button
                className="all-matches-button"
                onClick={() => setActive("Smart matches")}
              >
                Explore all recommendations <ArrowUpRight size={16} />
              </button>
              <div className="panel-footer">
                Illustrative match scores · Demo data
              </div>
            </div>
          </section>

          <footer className="footer">
            <span>© 2026 PLENTRA</span>
            <span>Nothing extra. Nothing wasted.</span>
            <span className="footer-status">
              <span className="live-dot" /> Prototype interface
            </span>
          </footer>
        </div>
      </section>
    </main>
  );
}

function StatCard({
  label,
  value,
  unit,
  note,
  change,
  positive,
  icon: Icon,
}: {
  label: string;
  value: string;
  unit: string;
  note: string;
  change: string;
  positive: boolean;
  icon: React.ElementType;
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className="stat-icon"><Icon size={18} /></div>
      </div>
      <div className="stat-value">
        {value}<small>{unit}</small>
      </div>
      <div className="stat-bottom">
        <span>{note}</span>
        <span className={positive ? "positive-change" : "negative-change"}>
          {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {change}
        </span>
      </div>
    </div>
  );
}
