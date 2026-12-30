# PLENTRA
### Nothing Extra. Nothing Wasted.

**An Intelligent Surplus-to-Demand Coordination Platform**

<p align="center">
  <strong>Transforming surplus resources into meaningful redistribution opportunities.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active%20Development-B8F36B?style=for-the-badge&labelColor=102A22" alt="Project Status" />
  <img src="https://img.shields.io/badge/Platform-Web%20Application-102A22?style=for-the-badge" alt="Platform" />
  <img src="https://img.shields.io/badge/Focus-Resource%20Redistribution-263B33?style=for-the-badge" alt="Focus" />
</p>

---

## 01. Overview

**PLENTRA** is an intelligent surplus-to-demand coordination platform designed to reduce resource wastage by connecting suppliers with excess usable resources to individuals, organizations, and communities experiencing unmet needs.

Across communities, businesses, institutions, and distribution networks, valuable resources frequently remain unused while nearby organizations struggle to access the same resources.

The problem is not always a lack of resources. Often, it is the absence of an efficient system to identify, coordinate, prioritize, and redistribute them.

PLENTRA addresses this gap through an intelligent coordination system that evaluates available surplus and registered demand, identifies potential redistribution opportunities, and facilitates structured allocation.

Rather than functioning as a conventional listing platform or marketplace, PLENTRA focuses on **intelligent resource matching, explainable recommendations, coordinated fulfilment, and measurable impact.**

### Core Objective

> Transform disconnected surplus and unmet demand into actionable redistribution opportunities through intelligent coordination.

### The Vision

To build an extensible resource redistribution network where available resources can reach the people and organizations that need them — efficiently, transparently, and responsibly.

---

## 02. The Problem

Resource wastage and unmet demand often exist simultaneously.

Examples include:

- Restaurants and food businesses generating surplus food while nearby community kitchens require additional supplies.
- Grocery stores holding excess perishable inventory while local organizations experience shortages.
- Institutions disposing of usable resources because suitable recipients cannot be identified in time.
- Community organizations struggling to discover nearby available resources.
- Suppliers and recipients relying on disconnected communication channels to coordinate redistribution.

These situations reveal several underlying challenges:

| Challenge | Consequence |
|---|---|
| Fragmented information | Available resources remain undiscovered. |
| Lack of coordination | Suppliers and recipients fail to connect efficiently. |
| Geographical disconnect | Nearby redistribution opportunities are overlooked. |
| Time sensitivity | Perishable resources lose their redistribution window. |
| Unstructured allocation | The same available stock may be promised multiple times. |
| Limited visibility | The actual outcome and impact of redistribution remain difficult to measure. |

**The fundamental issue is a coordination gap between available resources and unmet demand.**

PLENTRA aims to bridge that gap.

---

## 03. The PLENTRA Approach

PLENTRA introduces an intelligent coordination workflow that brings surplus inventory, demand registration, matching, allocation, fulfilment, and impact tracking into a unified platform.

The platform follows a structured process:

1. **Register Surplus** — Suppliers list available resources, quantities, locations, expiry information, and pickup details.
2. **Register Demand** — Individuals or organizations specify their requirements, quantities, locations, priorities, and deadlines.
3. **Identify Opportunities** — The matching engine evaluates compatible surplus and demand records.
4. **Prioritize Matches** — Potential matches are ranked using compatibility, quantity coverage, location information, urgency, and freshness.
5. **Coordinate Allocation** — Available resources are reserved through a controlled allocation workflow.
6. **Track Fulfilment** — Allocations progress through acceptance, rejection, and completion.
7. **Measure Impact** — The impact dashboard summarizes completed redistribution activities and their measurable quantities.

The objective is not simply to display available resources. It is to help determine **which resources should reach which recipients, and why.**

---

## 04. Core Features

### 4.1. Surplus Inventory Management

A structured inventory module for registering and managing excess usable resources.

**Capabilities:**
- Create surplus listings.
- Specify resource name and category.
- Record available quantities and measurement units.
- Add location and expiry information.
- Include additional handling or pickup notes.
- Edit and remove existing listings.
- Search and filter inventory.
- Track availability and matching status.

**Purpose:** Maintain a clear representation of available resources and their redistribution potential.

### 4.2. Demand Registration

A demand management module that allows recipients to communicate their requirements.

**Capabilities:**
- Register recipient organizations and their requirements.
- Specify resource categories and required quantities.
- Record delivery or pickup locations.
- Define required-by dates.
- Assign demand priorities.
- Maintain contact information and additional notes.
- Edit, search, filter, and manage demand records.
- Track open, partially fulfilled, and fulfilled requests.

**Purpose:** Represent unmet demand in a structured and actionable format.

### 4.3. Intelligent Matching Engine

The matching engine is the central intelligence component of PLENTRA.

It evaluates surplus and demand records to identify potential redistribution opportunities.

Instead of relying on simple category-based matching, the engine evaluates multiple compatibility factors and produces explainable recommendations.

**Matching considerations:**

| Parameter | Evaluation |
|---|---|
| Resource compatibility | Checks whether the surplus category and demand category match. |
| Quantity coverage | Evaluates how much of the requested quantity can be supplied. |
| Location compatibility | Considers the recorded locations of suppliers and recipients. |
| Demand urgency | Prioritizes urgent requirements over lower-priority requests. |
| Freshness window | Evaluates the available time between surplus expiry and the required-by date. |
| Availability | Excludes unavailable or already fully committed inventory. |

**Explainable recommendations**

Each match provides:
- A compatibility score.
- Suggested allocation quantity.
- Estimated demand coverage.
- Matching reasons.
- Relevant warnings.
- Supplier and recipient information.

This makes the recommendation process more transparent and easier to evaluate.

**Important:** The compatibility score is a prioritization indicator, not a guarantee of successful transfer, physical distance, food safety, or recipient acceptance.

### 4.4. Allocation and Fulfilment Management

Identifying a potential match is only the beginning. PLENTRA also provides a structured workflow to coordinate the actual allocation.

**Allocation lifecycle:**

`PENDING → ACCEPTED → COMPLETED`

Alternative transitions:

`PENDING → REJECTED`

`ACCEPTED → REJECTED`

**Key capabilities:**
- Create allocations between surplus listings and demand requests.
- Validate resource and demand compatibility.
- Prevent allocation quantities from exceeding available stock.
- Account for quantities already reserved.
- Support partial fulfilment.
- Accept or reject pending allocations.
- Complete accepted allocations.
- Release reserved quantities when allocations are rejected.
- Automatically update listing and demand statuses.

**Allocation states:**

| Status | Description |
|---|---|
| Pending | Allocation has been created and awaits a decision. |
| Accepted | The allocation has been approved. |
| Rejected | The allocation has been declined and reserved quantities are released. |
| Completed | The transfer has been recorded as completed. |

The allocation engine distinguishes between potential matches and committed resources, helping prevent duplicate allocation within the prototype workflow.

### 4.5. Impact Intelligence Dashboard

PLENTRA includes an impact dashboard to provide visibility into the outcomes of completed redistribution activities.

**Tracked indicators:**
- Total completed handovers.
- Quantity successfully redistributed.
- Fulfilment performance.
- Active reservations.
- Category-wise distribution.
- Recipient organization activity.
- Location-wise distribution.
- Recent completed transfers.

The dashboard distinguishes completed transfers from pending or accepted allocations.

**Impact measurement principle:**

Only completed allocations contribute to actual redistributed quantities.

Estimated waste diversion is treated as a quantity-based proxy rather than a verified measurement of waste prevented, environmental benefit, or carbon emissions avoided.

### 4.6. Geospatial Intelligence — Planned

The next development stage introduces location-aware redistribution intelligence.

Planned capabilities include:
- Interactive geographical visualization.
- Supplier and recipient location mapping.
- Proximity-aware matching.
- Nearby redistribution opportunity discovery.
- Geographic prioritization.
- Distribution route visualization.

The goal is to move beyond basic location-string comparisons toward meaningful geographical compatibility.

---

## 05. How PLENTRA Works

```mermaid
flowchart TD
    A["Resource Suppliers"] --> B["Surplus Registration"]
    C["Recipients / Organizations"] --> D["Demand Registration"]

    B --> E["PLENTRA Intelligence Engine"]
    D --> E

    E --> F["Compatibility Evaluation"]
    F --> G["Ranked Match Recommendations"]

    G --> H["Allocation Management"]
    H --> I{"Allocation Decision"}

    I -->|Accepted| J["Fulfilment Process"]
    I -->|Rejected| K["Release Reserved Stock"]

    J --> L["Completed Redistribution"]
    L --> M["Impact Intelligence Dashboard"]
```

The architecture separates the discovery of redistribution opportunities from the commitment and completion of resource transfers.

This distinction is essential for maintaining accurate inventory and demand records.

---

## 06. Matching Methodology

PLENTRA uses a deterministic, rule-based matching approach in its current prototype.

The engine evaluates candidate pairs using a weighted compatibility score.

### Scoring Model

| Evaluation Factor | Maximum Score |
|---|---:|
| Category compatibility | 30 |
| Quantity coverage | 20 |
| Location compatibility | 20 |
| Demand priority | 15 |
| Freshness window | 15 |
| **Total** | **100** |

### Scoring Interpretation

**1. Category Compatibility**

A candidate is considered only when the surplus category and demand category are compatible.

**2. Quantity Coverage**

The engine evaluates how much of the requested quantity can be covered by the available surplus.

**3. Location Compatibility**

The current prototype awards a higher score for matching normalized location names and a lower score for differing location names.

This is a preliminary location heuristic, not a geographical distance calculation.

**4. Demand Priority**

Urgent requirements receive higher priority than high-priority and normal requests.

**5. Freshness Window**

The engine evaluates the time available between the surplus expiry and the demand deadline.

### Matching Constraints

The engine also applies eligibility checks:

- Only available surplus listings are considered.
- Fulfilled demand requests are excluded.
- Expired or invalid surplus records are excluded.
- Invalid or overdue demand records are excluded.
- Resource categories and measurement units must match.
- Surplus must remain valid through the demand's required-by date.

### Why Deterministic Matching?

A deterministic engine provides:

- Predictable outputs.
- Explainable recommendations.
- Reproducible results.
- Easier debugging and testing.
- Greater transparency in allocation decisions.

AI can enhance future functionality, but the core allocation and compatibility rules should remain reliable and independently verifiable.

---

## 07. Allocation Integrity

A redistribution platform must do more than recommend matches. It must maintain consistency between available resources and committed quantities.

PLENTRA's allocation engine accounts for:

- Total listed quantity.
- Reserved quantity.
- Remaining available quantity.
- Total demand quantity.
- Committed demand quantity.
- Remaining unmet demand.

Pending and accepted allocations reserve quantities, while rejected allocations release them.

Completed allocations are recorded as actual transfers.

This allows the prototype to support multiple partial allocations against a single surplus listing or demand request, subject to remaining quantities.

**Engineering note:** The current browser-based implementation provides prototype-level allocation control. A production deployment requires authenticated access, server-side validation, and atomic database transactions to prevent concurrent allocation conflicts across users and devices.

---

## 08. System Architecture

PLENTRA is being developed as a modular web application.

The application separates interface components, persistent state management, matching logic, and allocation rules to improve maintainability and future extensibility.

### Current Architectural Layers

| Layer | Responsibility |
|---|---|
| Presentation Layer | Dashboard, inventory, demand, matches, allocations, and impact interfaces. |
| State Management Layer | Shared application state and browser persistence. |
| Intelligence Layer | Compatibility scoring and match recommendations. |
| Allocation Layer | Quantity validation, reservations, and fulfilment transitions. |
| Analytics Layer | Aggregation of completed redistribution activities. |
| Persistence Layer | Browser-based local storage in the current prototype. |

### High-Level Architecture

```mermaid
flowchart TB
    UI["Next.js Application Interface"]

    UI --> DASH["Dashboard Modules"]
    UI --> SURPLUS["Surplus Management"]
    UI --> DEMAND["Demand Management"]
    UI --> MATCH["Matching Dashboard"]
    UI --> ALLOC["Allocation Management"]
    UI --> IMPACT["Impact Intelligence"]

    SURPLUS --> STATE["Shared Persistent State"]
    DEMAND --> STATE
    ALLOC --> STATE

    STATE --> ENGINE["Matching Engine"]
    STATE --> ALLOCENGINE["Allocation Engine"]

    ENGINE --> MATCH
    ALLOCENGINE --> IMPACT
```

The architecture is designed to evolve from a browser-based prototype into a centralized, multi-user platform backed by a transactional database.

---

## 09. Technology Stack

The project uses a modern web development stack.

| Technology | Purpose |
|---|---|
| Next.js | Application framework and routing. |
| React | Component-based user interface. |
| TypeScript | Type safety and maintainable application logic. |
| Tailwind CSS | Styling and responsive interface development. |
| Lucide React | Interface icons. |
| Browser localStorage | Prototype-level client-side persistence. |
| Git & GitHub | Version control and project collaboration. |

### Planned Infrastructure

| Technology | Intended Purpose |
|---|---|
| Supabase | Centralized backend infrastructure. |
| PostgreSQL | Persistent relational data storage. |
| Supabase Auth | Authentication and access management. |
| Supabase Realtime | Live data synchronization. |
| OpenStreetMap-based tooling | Geographical visualization. |
| Leaflet | Interactive map rendering. |
| Vercel | Application deployment and hosting. |

The planned technologies are architectural targets and should not be interpreted as already integrated components.

---

## 10. Project Structure

The application follows a modular Next.js App Router structure.

```text
PLENTRA/
│
├── app/
│   │
│   ├── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   │
│   ├── surplus/
│   │   └── page.tsx
│   │
│   ├── demand/
│   │   └── page.tsx
│   │
│   ├── matches/
│   │   └── page.tsx
│   │
│   ├── allocations/
│   │   └── page.tsx
│   │
│   ├── impact/
│   │   └── page.tsx
│   │
│   └── lib/
│       ├── use-persistent-state.ts
│       ├── matching-engine.ts
│       └── allocation-engine.ts
│
├── public/
│
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── README.md
```

*Note: This represents the documented application structure. Additional files, configuration files, and future modules may be present in the repository.*

### Core Logic Modules

**`use-persistent-state.ts`**

Provides a reusable state management hook that synchronizes application data with browser localStorage.

**`matching-engine.ts`**

Contains the deterministic compatibility evaluation and ranking logic.

**`allocation-engine.ts`**

Manages allocation creation, quantity validation, reservations, and allocation status transitions.

The separation of these modules keeps core business logic independent of individual interface pages.

---

## 11. Installation and Local Setup

Follow the steps below to run PLENTRA locally.

### Prerequisites

Ensure that the following are installed:

- Node.js
- npm
- Git
- Visual Studio Code or another code editor

### Step 1 — Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2 — Navigate to the Project

```bash
cd PLENTRA
```

### Step 3 — Install Dependencies

```bash
npm install
```

### Step 4 — Start the Development Server

```bash
npm run dev
```

### Step 5 — Open the Application

Navigate to:

```text
http://localhost:3000
```

The development server will provide access to the PLENTRA application.

**Windows PowerShell note:** If your system blocks `npm.ps1` because of its execution policy, use `npm.cmd` instead:

```powershell
npm.cmd install
npm.cmd run dev
```

---

## 12. Current Development Status

PLENTRA is being developed incrementally, with each stage introducing a distinct functional capability.

| Module | Status |
|---|---|
| Main dashboard | Implemented |
| Surplus inventory management | Implemented |
| Demand registration | Implemented |
| Shared browser persistence | Implemented |
| Deterministic matching engine | Implemented |
| Match recommendations dashboard | Implemented |
| Allocation and fulfilment workflow | Implemented |
| Impact intelligence dashboard | Implemented |
| Geospatial intelligence | Planned |
| Centralized Supabase backend | Planned |
| Authentication and authorization | Planned |
| Production deployment | Planned |

### Current Prototype Limitations

The current implementation is an evolving prototype.

- Data is stored in browser localStorage rather than a centralized database.
- Data is not automatically synchronized between different users or devices.
- Location matching currently uses normalized location names rather than actual geographical distance.
- Allocation integrity is maintained within the local prototype, not through production-grade distributed transactions.
- Impact indicators depend on recorded application data.
- The platform does not independently verify food safety, resource quality, or successful physical delivery.

These limitations define the next stages of development.

---

## 13. Development Roadmap

PLENTRA is designed with an extensible architecture that can evolve beyond its initial prototype.

### Phase 01 — Core Dashboard
Establish the main application interface and navigation structure.

### Phase 02 — Surplus Inventory
Implement structured surplus listing and inventory management.

### Phase 03 — Demand Registration
Introduce recipient requirements and demand tracking.

### Phase 04 — Intelligence and Allocation
Build compatibility scoring, match recommendations, reservation management, and fulfilment workflows.

### Phase 05 — Impact Intelligence
Introduce redistribution metrics, fulfilment indicators, and impact analytics.

### Phase 06 — Geospatial Intelligence
Introduce interactive mapping, geographical proximity evaluation, and location-aware recommendations.

### Phase 07 — Backend and Multi-user Infrastructure
Integrate Supabase, PostgreSQL, authentication, authorization, and centralized persistence.

### Phase 08 — Final Optimization and Deployment
Improve responsiveness, reliability, performance, security, testing, and deployment readiness.

### Long-Term Vision

Beyond the initial food redistribution use case, PLENTRA can evolve into a broader resource coordination network.

Potential future categories include:

- Food and perishable inventory.
- Educational materials.
- Clothing and essential supplies.
- Medical and community resources, subject to appropriate regulatory and safety requirements.
- Reusable institutional and commercial resources.

The long-term goal is to make intelligent redistribution adaptable to different communities, resource categories, and operational environments.

---

## 14. Responsible Redistribution

Resource redistribution involves more than identifying available quantities.

PLENTRA is designed around the principle that recommendations must support responsible decisions.

Important considerations include:

- Resource availability must be accurately represented.
- Expiry and required-by information must be considered.
- Allocation quantities must remain within available limits.
- Recipients and suppliers must be able to review allocation decisions.
- Completed transfers must be distinguished from proposed or reserved transfers.
- Food handling and safety requirements must be independently respected.

PLENTRA facilitates coordination; it does not certify food safety, guarantee resource quality, or replace the responsibilities of suppliers and recipients.

---

## 15. Design Philosophy

PLENTRA follows a modern, minimal, and purpose-driven visual identity.

The interface aims to communicate clarity, reliability, sustainability, and technological intelligence without overwhelming users with unnecessary complexity.

### Brand Identity

| Element | Value |
|---|---|
| Product Name | PLENTRA |
| Primary Tagline | Nothing Extra. Nothing Wasted. |
| Secondary Tagline | Where Surplus Finds Purpose. |
| Primary Color | Deep Forest — `#102A22` |
| Accent Color | Electric Lime — `#B8F36B` |
| Background | Soft White — `#F6F8F4` |
| Supporting Color | Slate Green — `#263B33` |

### Design Principles

- Minimal and intuitive navigation.
- Information-rich dashboards.
- Clear status indicators.
- Consistent component styling.
- Responsive layouts.
- Data visualization focused on meaningful insights.
- Functional clarity over unnecessary decoration.

---

## 16. Engineering Principles

The development of PLENTRA follows several core engineering principles.

**Modularity**

Separate application responsibilities into reusable components and independent logic modules.

**Deterministic Intelligence**

Keep core matching and allocation decisions predictable, explainable, and testable.

**Data Integrity**

Ensure that resource availability, reservations, and fulfilment quantities remain consistent.

**Scalability**

Design the prototype so that browser persistence can eventually be replaced by centralized backend infrastructure.

**Transparency**

Expose matching reasons, relevant warnings, allocation states, and impact calculations.

**Responsible Measurement**

Distinguish estimated indicators from verified real-world outcomes.

---

## 17. Future Possibilities

PLENTRA's future development may explore:

- AI-assisted surplus listing extraction from natural-language descriptions.
- Demand forecasting based on historical consumption.
- Predictive surplus identification.
- Geospatial optimization for redistribution.
- Intelligent recipient prioritization.
- Automated notifications and allocation updates.
- Organization-specific dashboards.
- Role-based access control.
- Multi-region resource coordination.
- Data-driven insights into recurring resource shortages and surplus patterns.

AI is envisioned as an enhancement to the coordination process, not a replacement for transparent matching rules or allocation validation.

---

## 18. Project Impact

PLENTRA approaches resource wastage as a coordination problem that can be addressed through better information, structured workflows, and intelligent decision support.

By connecting available resources with unmet demand, the platform aims to support:

- More efficient resource utilization.
- Reduced avoidable surplus wastage.
- Improved access to available resources.
- Better coordination between suppliers and recipients.
- Greater visibility into redistribution outcomes.
- More informed community-level resource planning.

**The intended impact is not merely to list surplus resources, but to help ensure that usable resources have a better opportunity to reach those who need them.**

---

## 19. Contributing

PLENTRA is currently under active development.

As the project evolves, contributions may include:

- Feature development.
- Bug fixes.
- Performance improvements.
- UI/UX enhancements.
- Matching algorithm improvements.
- Backend integration.
- Documentation.
- Testing and validation.

For major feature proposals, it is recommended to discuss the intended change before submitting substantial modifications.

---

## 20. License

A license has not yet been assigned to this repository.

Until a license is added, all rights remain with the project owner. Do not assume that the source code is available for unrestricted reuse, redistribution, or commercial use.

---

## 21. Final Note

**PLENTRA is built around a simple idea: surplus should not remain disconnected from need.**

Resources may already exist within a community. The challenge is identifying them, understanding where they are needed, and coordinating their movement efficiently.

By combining structured resource management, explainable matching, allocation integrity, and impact intelligence, PLENTRA aims to turn that challenge into a practical technology-driven solution.

<p align="center">
  <strong>PLENTRA</strong>
  <br/>
  <em>Nothing Extra. Nothing Wasted.</em>
  <br/><br/>
  Where Surplus Finds Purpose.
</p>

---

<p align="center">
  Built with purpose. Designed for impact.
</p>
