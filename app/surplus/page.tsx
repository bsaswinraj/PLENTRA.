
"use client";

import { usePersistentState } from "@/app/lib/use-persistent-state";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Search,
  Plus,
  Package,
  MapPin,
  Clock3,
  Pencil,
  Trash2,
  X,
  Carrot,
  Milk,
  Wheat,
  Apple,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

type Listing = {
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

const initialListings: Listing[] = [
  {
    id: "PL-1024",
    name: "Fresh vegetables",
    category: "Vegetables",
    quantity: 24,
    unit: "kg",
    location: "Kollam",
    expiry: "2026-12-30T20:00",
    notes: "Freshly collected vegetables.",
    status: "Available",
  },
  {
    id: "PL-1025",
    name: "Fresh milk",
    category: "Dairy",
    quantity: 18,
    unit: "litres",
    location: "Kollam",
    expiry: "2026-12-30T18:00",
    notes: "Keep refrigerated.",
    status: "Matched",
  },
  {
    id: "PL-1026",
    name: "Wheat flour",
    category: "Grains",
    quantity: 35,
    unit: "kg",
    location: "Kottiyam",
    expiry: "2027-01-02T18:00",
    notes: "Stored in sealed packaging.",
    status: "Available",
  },
];

const categories = ["Vegetables", "Fruits", "Dairy", "Grains", "Bakery", "Other"];

const categoryIcons: Record<string, typeof Carrot> = {
  Vegetables: Carrot,
  Fruits: Apple,
  Dairy: Milk,
  Grains: Wheat,
  Bakery: Package,
  Other: Package,
};

const emptyForm = {
  name: "",
  category: "Vegetables",
  quantity: "",
  unit: "kg",
  location: "",
  expiry: "",
  notes: "",
};

export default function SurplusPage() {
  const [listings, setListings] = usePersistentState<Listing[]>(
  "plentra-surplus",
  initialListings
);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      const term = search.toLowerCase();

      const matchesSearch =
        `${item.name} ${item.category} ${item.location} ${item.id}`
          .toLowerCase()
          .includes(term);

      const matchesFilter =
        filter === "All" || item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [listings, search, filter]);

  const availableCount = listings.filter(
    (item) => item.status === "Available"
  ).length;

  const totalQuantity = listings.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function openCreateForm() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  }

  function openEditForm(item: Listing) {
    setEditingId(item.id);
    setForm({
      name: item.name,
      category: item.category,
      quantity: String(item.quantity),
      unit: item.unit,
      location: item.location,
      expiry: item.expiry,
      notes: item.notes,
    });
    setError("");
    setShowForm(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const quantity = Number(form.quantity);

    if (!form.name.trim() || !form.location.trim() || !form.expiry) {
      setError("Please complete all required fields.");
      return;
    }

    if (!Number.isFinite(quantity) || quantity <= 0) {
      setError("Quantity must be greater than zero.");
      return;
    }

    if (new Date(form.expiry).getTime() <= Date.now()) {
      setError("Expiry or best-before time must be in the future.");
      return;
    }

    if (editingId) {
      setListings((current) =>
        current.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...form,
                name: form.name.trim(),
                location: form.location.trim(),
                quantity,
              }
            : item
        )
      );
    } else {
      const newListing: Listing = {
        id: `PL-${Date.now().toString().slice(-6)}`,
        ...form,
        name: form.name.trim(),
        location: form.location.trim(),
        quantity,
        status: "Available",
      };

      setListings((current) => [newListing, ...current]);
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
  }

  function deleteListing(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this surplus listing?"
    );

    if (confirmed) {
      setListings((current) => current.filter((item) => item.id !== id));
    }
  }

  function formatExpiry(value: string) {
    const date = new Date(value);

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <main className="surplus-page">
      <header className="surplus-topbar">
        <Link href="/" className="surplus-brand">
          <span className="surplus-brand-icon">
            <Package size={19} />
          </span>
          <span>PLENTRA<span className="brand-period">.</span></span>
        </Link>

        <div className="surplus-top-right">
          <span className="surplus-demo">DEMO ENVIRONMENT</span>
          <Link href="/" className="back-dashboard">
            <ArrowLeft size={15} />
            Dashboard
          </Link>
        </div>
      </header>

      <div className="surplus-content">
        <div className="surplus-breadcrumb">
          WORKSPACE <span>/</span> SURPLUS INVENTORY
        </div>

        <section className="surplus-heading">
          <div>
            <div className="surplus-eyebrow">
              <span className="surplus-live-dot" />
              SUPPLY MANAGEMENT
            </div>
            <h1>Surplus inventory<span>.</span></h1>
            <p>
              Keep track of excess resources and make them available
              for redistribution.
            </p>
          </div>

          <button className="surplus-add-button" onClick={openCreateForm}>
            <Plus size={17} />
            Add surplus
          </button>
        </section>

        <section className="surplus-stats">
          <div className="surplus-stat">
            <div className="surplus-stat-icon"><Package size={18} /></div>
            <span>Total listings</span>
            <strong>{listings.length}</strong>
            <small>Registered resources</small>
          </div>

          <div className="surplus-stat">
            <div className="surplus-stat-icon"><CheckCircle2 size={18} /></div>
            <span>Available listings</span>
            <strong>{availableCount}</strong>
            <small>Open for matching</small>
          </div>

          <div className="surplus-stat">
            <div className="surplus-stat-icon"><Wheat size={18} /></div>
            <span>Total quantity</span>
            <strong>{totalQuantity.toLocaleString("en-IN")}</strong>
            <small>Combined entered quantities</small>
          </div>
        </section>

        <section className="surplus-inventory-panel">
          <div className="surplus-panel-heading">
            <div>
              <h2>All resources</h2>
              <p>Manage your registered surplus listings.</p>
            </div>
            <span className="surplus-count">
              {filteredListings.length} RECORDS
            </span>
          </div>

          <div className="surplus-toolbar">
            <div className="surplus-search">
              <Search size={16} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by item, category or location..."
              />
            </div>

            <select
              className="surplus-filter"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              aria-label="Filter listings"
            >
              <option value="All">All statuses</option>
              <option value="Available">Available</option>
              <option value="Matched">Matched</option>
            </select>
          </div>

          <div className="surplus-table-wrap">
            <table className="surplus-table">
              <thead>
                <tr>
                  <th>RESOURCE</th>
                  <th>QUANTITY</th>
                  <th>LOCATION</th>
                  <th>BEST BEFORE / EXPIRY</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredListings.map((item) => {
                  const Icon = categoryIcons[item.category] || Package;

                  return (
                    <tr key={item.id}>
                      <td>
                        <div className="surplus-resource">
                          <div className="surplus-resource-icon">
                            <Icon size={18} />
                          </div>
                          <div>
                            <strong>{item.name}</strong>
                            <span>{item.id} · {item.category}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <strong className="surplus-quantity">
                          {item.quantity} {item.unit}
                        </strong>
                      </td>

                      <td>
                        <span className="surplus-location">
                          <MapPin size={13} />
                          {item.location}
                        </span>
                      </td>

                      <td>
                        <span className="surplus-expiry">
                          <Clock3 size={13} />
                          {formatExpiry(item.expiry)}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`surplus-status ${
                            item.status === "Available" ? "is-available" : "is-matched"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td>
                        <div className="surplus-actions">
                          <button
                            onClick={() => openEditForm(item)}
                            aria-label={`Edit ${item.name}`}
                            title="Edit listing"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            onClick={() => deleteListing(item.id)}
                            aria-label={`Delete ${item.name}`}
                            title="Delete listing"
                            className="delete-action"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filteredListings.length === 0 && (
              <div className="surplus-empty">
                <Package size={27} />
                <strong>No resources found</strong>
                <span>Try changing your search or filters.</span>
              </div>
            )}
          </div>

          <div className="surplus-table-footer">
            <span>Demo inventory · Browser memory only</span>
            <span>Showing {filteredListings.length} of {listings.length} listings</span>
          </div>
        </section>

        <div className="surplus-note">
          <AlertCircle size={16} />
          <p>
            <strong>Food handling reminder:</strong> Listings record supplier-provided
            details. PLENTRA does not certify food safety. Recipients and suppliers
            must verify storage, condition and handling before transfer.
          </p>
        </div>

        <footer className="surplus-footer">
          <span>© 2026 PLENTRA</span>
          <span>Nothing extra. Nothing wasted.</span>
          <span>Prototype interface</span>
        </footer>
      </div>

      {showForm && (
        <div className="surplus-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowForm(false);
        }}>
          <section className="surplus-modal">
            <div className="surplus-modal-heading">
              <div>
                <span>RESOURCE REGISTRATION</span>
                <h2>{editingId ? "Edit surplus" : "Add new surplus"}</h2>
                <p>Enter the details of the resource you want to redistribute.</p>
              </div>
              <button
                className="surplus-modal-close"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="surplus-form">
              <label>
                Resource name *
                <input
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="e.g. Fresh tomatoes"
                />
              </label>

              <div className="surplus-form-row">
                <label>
                  Category *
                  <select
                    value={form.category}
                    onChange={(event) =>
                      setForm({ ...form, category: event.target.value })
                    }
                  >
                    {categories.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Quantity *
                  <input
                    required
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={form.quantity}
                    onChange={(event) =>
                      setForm({ ...form, quantity: event.target.value })
                    }
                    placeholder="e.g. 25"
                  />
                </label>
              </div>

              <label>
                Unit *
                <select
                  value={form.unit}
                  onChange={(event) =>
                    setForm({ ...form, unit: event.target.value })
                  }
                >
                  <option value="kg">Kilograms (kg)</option>
                  <option value="litres">Litres</option>
                  <option value="pieces">Pieces</option>
                  <option value="packets">Packets</option>
                  <option value="boxes">Boxes</option>
                </select>
              </label>

              <label>
                Pickup location *
                <input
                  required
                  value={form.location}
                  onChange={(event) =>
                    setForm({ ...form, location: event.target.value })
                  }
                  placeholder="e.g. Kollam, Kerala"
                />
              </label>

              <label>
                Best-before / expiry date and time *
                <input
                  required
                  type="datetime-local"
                  value={form.expiry}
                  onChange={(event) =>
                    setForm({ ...form, expiry: event.target.value })
                  }
                />
              </label>

              <label>
                Additional details
                <textarea
                  value={form.notes}
                  onChange={(event) =>
                    setForm({ ...form, notes: event.target.value })
                  }
                  placeholder="Storage conditions, packaging, pickup details..."
                  rows={3}
                />
              </label>

              {error && <div className="surplus-form-error">{error}</div>}

              <div className="surplus-form-actions">
                <button
                  type="button"
                  className="surplus-cancel"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="surplus-save">
                  {editingId ? "Save changes" : "Create listing"}
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
