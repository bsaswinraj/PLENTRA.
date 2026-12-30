
"use client";

import { usePersistentState } from "@/app/lib/use-persistent-state";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, ArrowUpRight, Search, Plus, HandHeart, MapPin,
  Clock3, Pencil, Trash2, X, Carrot, Milk, Wheat, Apple,
  Package, AlertCircle, CheckCircle2, Users, CalendarDays
} from "lucide-react";

type Demand = {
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

const initialDemands: Demand[] = [
  {
    id: "DM-2041",
    organization: "Community Kitchen",
    item: "Fresh vegetables",
    category: "Vegetables",
    quantity: 30,
    unit: "kg",
    location: "Kollam",
    neededBy: "2026-12-31T12:00",
    priority: "Urgent",
    status: "Open",
    contact: "Kitchen coordinator",
    notes: "Daily meal preparation requirements."
  },
  {
    id: "DM-2042",
    organization: "Hope Foundation",
    item: "Fresh milk",
    category: "Dairy",
    quantity: 20,
    unit: "litres",
    location: "Kollam",
    neededBy: "2027-01-01T10:00",
    priority: "High",
    status: "Partially fulfilled",
    contact: "Foundation coordinator",
    notes: "Milk required for community distribution."
  },
  {
    id: "DM-2043",
    organization: "Local Food Bank",
    item: "Wheat flour",
    category: "Grains",
    quantity: 40,
    unit: "kg",
    location: "Kottiyam",
    neededBy: "2027-01-02T16:00",
    priority: "Normal",
    status: "Open",
    contact: "Food bank manager",
    notes: "Sealed food-grade packaging preferred."
  }
];

const categories = ["Vegetables", "Fruits", "Dairy", "Grains", "Bakery", "Other"];

const emptyForm = {
  organization: "",
  item: "",
  category: "Vegetables",
  quantity: "",
  unit: "kg",
  location: "",
  neededBy: "",
  priority: "Normal" as Demand["priority"],
  contact: "",
  notes: ""
};

const categoryIcons: Record<string, typeof Carrot> = {
  Vegetables: Carrot,
  Fruits: Apple,
  Dairy: Milk,
  Grains: Wheat,
  Bakery: Package,
  Other: Package
};

export default function DemandPage() {
  const [demands, setDemands] = usePersistentState<Demand[]>(
  "plentra-demands",
  initialDemands
);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const filteredDemands = useMemo(() => {
    return demands.filter((demand) => {
      const term = search.toLowerCase();

      const matchesSearch =
        `${demand.organization} ${demand.item} ${demand.category} ${demand.location} ${demand.id}`
          .toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || demand.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || demand.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [demands, search, statusFilter, priorityFilter]);

  const openCount = demands.filter(d => d.status === "Open").length;
  const urgentCount = demands.filter(d => d.priority === "Urgent" && d.status !== "Fulfilled").length;
  const totalQuantity = demands
    .filter(d => d.status !== "Fulfilled")
    .reduce((sum, d) => sum + d.quantity, 0);

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  }

  function openEdit(demand: Demand) {
    if (demand.status === "Fulfilled") {
      setError("Fulfilled requests cannot be edited in this prototype.");
      return;
    }

    setEditingId(demand.id);
    setForm({
      organization: demand.organization,
      item: demand.item,
      category: demand.category,
      quantity: String(demand.quantity),
      unit: demand.unit,
      location: demand.location,
      neededBy: demand.neededBy,
      priority: demand.priority,
      contact: demand.contact,
      notes: demand.notes
    });
    setError("");
    setShowForm(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const quantity = Number(form.quantity);

    if (!form.organization.trim() || !form.item.trim() ||
        !form.location.trim() || !form.contact.trim() || !form.neededBy) {
      setError("Please complete all required fields.");
      return;
    }

    if (!Number.isFinite(quantity) || quantity <= 0) {
      setError("Enter a quantity greater than zero.");
      return;
    }

    if (new Date(form.neededBy).getTime() <= Date.now()) {
      setError("The required-by date must be in the future.");
      return;
    }

    if (editingId) {
      setDemands(current => current.map(demand =>
        demand.id === editingId
          ? { ...demand, ...form, organization: form.organization.trim(),
              item: form.item.trim(), location: form.location.trim(), quantity }
          : demand
      ));
    } else {
      const newDemand: Demand = {
        id: `DM-${Date.now().toString().slice(-6)}`,
        ...form,
        organization: form.organization.trim(),
        item: form.item.trim(),
        location: form.location.trim(),
        quantity,
        status: "Open"
      };
      setDemands(current => [newDemand, ...current]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function deleteDemand(id: string) {
    const demand = demands.find(d => d.id === id);

    if (demand?.status !== "Open") {
      window.alert("Only open requests can be deleted in this prototype.");
      return;
    }

    if (window.confirm("Delete this demand request?")) {
      setDemands(current => current.filter(d => d.id !== id));
    }
  }

  function formatDate(value: string) {
    return new Date(value).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  return (
    <main className="demand-page">
      <header className="demand-topbar">
        <Link href="/" className="demand-brand">
          <span className="demand-brand-icon"><HandHeart size={19}/></span>
          <span>PLENTRA<span>.</span></span>
        </Link>
        <div className="demand-top-right">
          <span className="demand-demo">DEMO ENVIRONMENT</span>
          <Link href="/" className="demand-back">
            <ArrowLeft size={15}/> Dashboard
          </Link>
        </div>
      </header>

      <div className="demand-content">
        <div className="demand-breadcrumb">
          WORKSPACE <span>/</span> DEMAND REQUESTS
        </div>

        <section className="demand-heading">
          <div>
            <div className="demand-eyebrow">
              <span/> RESOURCE REQUIREMENTS
            </div>
            <h1>Demand requests<span>.</span></h1>
            <p>Understand community needs and register resources required for redistribution.</p>
          </div>
          <button className="demand-add" onClick={openCreate}>
            <Plus size={17}/> Create demand
          </button>
        </section>

        <section className="demand-stats">
          <div className="demand-stat">
            <div className="demand-stat-icon"><HandHeart size={18}/></div>
            <span>Total requests</span>
            <strong>{demands.length}</strong>
            <small>Registered requirements</small>
          </div>
          <div className="demand-stat">
            <div className="demand-stat-icon"><Clock3 size={18}/></div>
            <span>Open requests</span>
            <strong>{openCount}</strong>
            <small>Awaiting fulfilment</small>
          </div>
          <div className="demand-stat">
            <div className="demand-stat-icon"><AlertCircle size={18}/></div>
            <span>Urgent requests</span>
            <strong>{urgentCount}</strong>
            <small>Require priority attention</small>
          </div>
          <div className="demand-stat">
            <div className="demand-stat-icon"><Package size={18}/></div>
            <span>Outstanding quantity</span>
            <strong>{totalQuantity}</strong>
            <small>Combined requested units</small>
          </div>
        </section>

        <section className="demand-panel">
          <div className="demand-panel-heading">
            <div>
              <h2>All demand requests</h2>
              <p>Track resource requirements submitted by recipients.</p>
            </div>
            <span className="demand-record-count">
              {filteredDemands.length} RECORDS
            </span>
          </div>

          <div className="demand-toolbar">
            <div className="demand-search">
              <Search size={16}/>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search organization, item or location..."
              />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="All">All statuses</option>
              <option value="Open">Open</option>
              <option value="Partially fulfilled">Partially fulfilled</option>
              <option value="Fulfilled">Fulfilled</option>
            </select>
            <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
              <option value="All">All priorities</option>
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Normal">Normal</option>
            </select>
          </div>

          <div className="demand-table-wrap">
            <table className="demand-table">
              <thead>
                <tr>
                  <th>RECIPIENT</th>
                  <th>REQUIRED RESOURCE</th>
                  <th>QUANTITY</th>
                  <th>LOCATION</th>
                  <th>NEEDED BY</th>
                  <th>PRIORITY</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredDemands.map(demand => {
                  const Icon = categoryIcons[demand.category] || Package;
                  return (
                    <tr key={demand.id}>
                      <td>
                        <div className="demand-recipient">
                          <div className="demand-recipient-icon">
                            <Users size={17}/>
                          </div>
                          <div>
                            <strong>{demand.organization}</strong>
                            <span>{demand.id}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="demand-item">
                          <Icon size={16}/>
                          <div>
                            <strong>{demand.item}</strong>
                            <span>{demand.category}</span>
                          </div>
                        </div>
                      </td>
                      <td><strong className="demand-quantity">{demand.quantity} {demand.unit}</strong></td>
                      <td><span className="demand-location"><MapPin size={13}/>{demand.location}</span></td>
                      <td><span className="demand-date"><CalendarDays size={13}/>{formatDate(demand.neededBy)}</span></td>
                      <td>
                        <span className={`demand-priority priority-${demand.priority.toLowerCase()}`}>
                          {demand.priority}
                        </span>
                      </td>
                      <td>
                        <span className={`demand-status status-${demand.status.toLowerCase().replaceAll(" ", "-")}`}>
                          {demand.status}
                        </span>
                      </td>
                      <td>
                        <div className="demand-actions">
                          <button onClick={() => openEdit(demand)} title="Edit request" aria-label="Edit request">
                            <Pencil size={15}/>
                          </button>
                          <button onClick={() => deleteDemand(demand.id)} title="Delete request" aria-label="Delete request" className="demand-delete">
                            <Trash2 size={15}/>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filteredDemands.length === 0 && (
              <div className="demand-empty">
                <HandHeart size={28}/>
                <strong>No demand requests found</strong>
                <span>Try changing your search or filters.</span>
              </div>
            )}
          </div>

          <div className="demand-table-footer">
            <span>Sample demand data · Browser memory only</span>
            <span>Showing {filteredDemands.length} of {demands.length} requests</span>
          </div>
        </section>

        <div className="demand-note">
          <AlertCircle size={16}/>
          <p>
            <strong>Demand accuracy:</strong> Recipients should submit realistic
            quantities and required-by dates. Registration does not guarantee
            that a supplier or matching resource is available.
          </p>
        </div>

        <footer className="demand-footer">
          <span>© 2026 PLENTRA</span>
          <span>Nothing extra. Nothing wasted.</span>
          <span>Prototype interface</span>
        </footer>
      </div>

      {showForm && (
        <div className="demand-backdrop" onMouseDown={e => {
          if (e.target === e.currentTarget) setShowForm(false);
        }}>
          <section className="demand-modal">
            <div className="demand-modal-heading">
              <div>
                <span>RECIPIENT REGISTRATION</span>
                <h2>{editingId ? "Edit demand request" : "Create demand request"}</h2>
                <p>Tell the network what resources your organization needs.</p>
              </div>
              <button onClick={() => setShowForm(false)} aria-label="Close form">
                <X size={19}/>
              </button>
            </div>

            <form className="demand-form" onSubmit={handleSubmit}>
              <label>
                Organization / recipient name *
                <input
                  required
                  value={form.organization}
                  onChange={e => setForm({...form, organization:e.target.value})}
                  placeholder="e.g. Community Kitchen"
                />
              </label>

              <label>
                Resource required *
                <input
                  required
                  value={form.item}
                  onChange={e => setForm({...form, item:e.target.value})}
                  placeholder="e.g. Fresh tomatoes"
                />
              </label>

              <div className="demand-form-row">
                <label>
                  Category *
                  <select value={form.category} onChange={e => setForm({...form, category:e.target.value})}>
                    {categories.map(c => <option key={c}>{c}</option>)}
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
                    onChange={e => setForm({...form, quantity:e.target.value})}
                    placeholder="e.g. 25"
                  />
                </label>
              </div>

              <label>
                Measurement unit *
                <select value={form.unit} onChange={e => setForm({...form, unit:e.target.value})}>
                  <option value="kg">Kilograms (kg)</option>
                  <option value="litres">Litres</option>
                  <option value="pieces">Pieces</option>
                  <option value="packets">Packets</option>
                  <option value="boxes">Boxes</option>
                </select>
              </label>

              <label>
                Delivery / pickup location *
                <input
                  required
                  value={form.location}
                  onChange={e => setForm({...form, location:e.target.value})}
                  placeholder="e.g. Kollam, Kerala"
                />
              </label>

              <label>
                Required by *
                <input
                  required
                  type="datetime-local"
                  value={form.neededBy}
                  onChange={e => setForm({...form, neededBy:e.target.value})}
                />
              </label>

              <label>
                Priority *
                <select value={form.priority} onChange={e => setForm({...form, priority:e.target.value as Demand["priority"]})}>
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </label>

              <label>
                Contact person *
                <input
                  required
                  value={form.contact}
                  onChange={e => setForm({...form, contact:e.target.value})}
                  placeholder="Name or role of contact person"
                />
              </label>

              <label>
                Additional requirements
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={e => setForm({...form, notes:e.target.value})}
                  placeholder="Packaging, storage, delivery or other details..."
                />
              </label>

              {error && <div className="demand-error">{error}</div>}

              <div className="demand-form-actions">
                <button type="button" className="demand-cancel" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="demand-submit">
                  {editingId ? "Save changes" : "Submit demand"}
                  <ArrowUpRight size={16}/>
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
