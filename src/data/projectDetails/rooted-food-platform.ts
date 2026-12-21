import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "rooted-food-platform",
  "order": 6,
  "featured": true,
  "featuredRank": "06",
  "title": "Rooted — Surplus Food Redistribution & PostgreSQL 18 Decision Platform",
  "shortTitle": "Rooted Platform",
  "subtitle": "PostgreSQL 18 DBMS · 3NF Data Modelling · Executive Decision Support",
  "tagline": "ACID-compliant 3NF PostgreSQL 18 relational database, Python Pandas analytics pipeline, and Plotly.js executive decision platform engineered to raise surplus food diversion from 45% to 75%.",
  "primaryDomain": "Data Engineering & Analytics",
  "domains": [
    "Data Engineering & Analytics",
    "Backend & Microservices"
  ],
  "tags": [
    "PostgreSQL 18",
    "PL/pgSQL",
    "3NF Relational Schema",
    "Python",
    "Pandas",
    "Plotly.js",
    "RBAC",
    "Decision Support"
  ],
  "statusBadge": "Live Demo · PostgreSQL 18 3NF",
  "accentColor": "emerald",
  "interactiveDemoType": "rooted-schema-kpi",
  "links": {
    "github": "https://github.com/drkanurag/Surplus-Food-Redistribution-Platform",
    "liveDemo": "https://drkanurag.github.io/Surplus-Food-Redistribution-Platform/",
    "secondaryDemo": "https://drkanurag.github.io/Surplus-Food-Redistribution-Platform/data.html",
    "secondaryDemoLabel": "3NF Schema Inspector"
  },
  "heroMetrics": [
    {
      "label": "Diversion Rate Target",
      "value": "45% → 75%",
      "detail": "KPI-driven reduction in uncollected perishable surplus food",
      "evidenceStatus": "target",
      "methodology": "Project design target rather than measured production outcome."
    },
    {
      "label": "Database Engine",
      "value": "PostgreSQL 18",
      "detail": "Strict 3NF schema with foreign-key cascades, check constraints & audit triggers",
      "evidenceStatus": "unverified"
    },
    {
      "label": "Interactive Modules",
      "value": "5 Portals",
      "detail": "Executive Dashboard, Listings Catalog, Claims Ledger, 3NF Inspector & RBAC Login",
      "evidenceStatus": "unverified"
    },
    {
      "label": "Analytical Pipeline",
      "value": "SQL + Pandas",
      "detail": "Multi-table join queries feeding Plotly.js executive decision charts",
      "evidenceStatus": "unverified"
    }
  ],
  "caseStudy": {
    "problem": {
      "headline": "Commercial kitchens discard tonnes of edible food because surplus tracking lacks relational integrity and expiry-window visibility.",
      "context": "Restaurants, campus cafeterias, and event caterers generate daily perishable food surplus, while NGOs and community shelters face supply shortages. Without an ACID-compliant ledger tracking donor listings, perishability windows, claim quantities, and pickup completion statuses, up to 55% of listed surplus expires before collection.",
      "painPoints": [
        "Ad-hoc messaging groups lack transactional guarantees, leading to double-claimed pickups or expired food dispatches.",
        "Operations managers cannot measure Food Diversion Rate (%), category waste bottlenecks, or donor fulfillment velocity.",
        "Database designs without Third Normal Form (3NF) suffer from update anomalies when partial claims occur."
      ]
    },
    "solution": {
      "headline": "A 3NF PostgreSQL 18 database and executive decision dashboard governing the complete Donor → Listing → Claim → Pickup lifecycle.",
      "summary": "Rooted pairs a normalized PostgreSQL 18 schema (`schema_postgres.sql`, `queries.sql`, `food_redistribution_dump.sql`) with a Python (`app.py`, `analysis.py`) and interactive web platform (`index.html`, `listings.html`, `claims.html`, `data.html`, `login.html`). It tracks every kilogram of surplus food from creation to verified NGO collection and visualizes real-time operational KPIs.",
      "keyCapabilities": [
        "Normalized 3NF PostgreSQL 18 schema separating Donors, Recipients/NGOs, Food Listings, Claims/Pickups, and Audit Logs with strict ACID constraints.",
        "Executive Decision Dashboard with date-filtered KPI cards, stacked food-category volume bars, claim-status breakdown donuts, and daily recovery timelines.",
        "Interactive 3NF Relational Data Model Inspector (`data.html`) allowing engineers to inspect primary/foreign keys, constraints, and multi-table analytical SQL joins.",
        "Transparent Engineering Scope: Full 3NF DBMS, RBAC ledger, pagination, and decision analytics are implemented; an automated real-time geospatial push-matching engine is explicitly architected as a planned next step."
      ]
    },
    "architecture": {
      "patternName": "3NF Relational DBMS + Analytical ETL + Multi-Portal Decision UI",
      "summary": "Transactional operations enforce referential and quantity constraints in PostgreSQL 18, while analytical views aggregate diversion KPIs for the executive dashboard.",
      "nodes": [
        {
          "id": "rt-portals",
          "label": "5-Portal Web Interface",
          "sublabel": "Dashboard · Listings · Claims · 3NF Inspector · Login",
          "layer": "client",
          "portOrTech": "Plotly.js / Three.js / HTML5"
        },
        {
          "id": "rt-app",
          "label": "Application & RBAC Controller",
          "sublabel": "Session Auth · 10-Item Pagination · Request Validation",
          "layer": "gateway",
          "portOrTech": "Python (app.py)"
        },
        {
          "id": "rt-analytics",
          "label": "Data Science KPI Pipeline",
          "sublabel": "Diversion Rate · Category Velocity · Expiry Risk",
          "layer": "service",
          "portOrTech": "Pandas (analysis.py)"
        },
        {
          "id": "rt-db",
          "label": "PostgreSQL 18 3NF DBMS",
          "sublabel": "donors · recipients · food_listings · claims · audit",
          "layer": "data",
          "portOrTech": "PostgreSQL 18 / PL/pgSQL"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "Donor Portal",
          "to": "PostgreSQL 18 3NF DBMS",
          "protocol": "INSERT INTO food_listings (ACID)",
          "description": "Records surplus food category, weight (kg), expiry timestamp, and pickup location with CHECK (quantity_kg > 0)."
        },
        {
          "step": "02",
          "from": "NGO / Recipient Portal",
          "to": "PostgreSQL 18 3NF DBMS",
          "protocol": "Transactional Claim Ledger",
          "description": "Logs claim request against available listing balance and tracks status transitions (Pending → Approved → Collected)."
        },
        {
          "step": "03",
          "from": "PostgreSQL 18 3NF DBMS",
          "to": "Data Science KPI Pipeline",
          "protocol": "Multi-Table Analytical SQL Joins",
          "description": "Computes Food Diversion Rate: SUM(claimed_kg WHERE status IN Completed/Collected) / SUM(listed_kg)."
        },
        {
          "step": "04",
          "from": "Data Science KPI Pipeline",
          "to": "5-Portal Web Interface",
          "protocol": "JSON Telemetry Feed",
          "description": "Renders interactive Plotly.js charts and KPI progress toward the 75.0% diversion benchmark."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "PostgreSQL 18 (Strict 3NF Normalization)",
        "category": "Relational Database",
        "rationale": "Eliminates data redundancy between donor profiles, recurring food listings, and multi-NGO partial claims while enforcing ACID integrity via foreign keys and check constraints."
      },
      {
        "technology": "Python Pandas + SQL Analytical Aggregations",
        "category": "Data Analytics",
        "rationale": "Combines in-database SQL aggregations with Pandas time-series transformations for fast executive KPI reporting."
      },
      {
        "technology": "Plotly.js Interactive Charts",
        "category": "Decision Visualization",
        "rationale": "Enables operations managers to drill down by date window, food category (Cooked Meals, Bakery, Produce, Dairy), and claim fulfillment state."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Maintaining Referential & Quantity Integrity During Partial Claims",
        "symptomOrConstraint": "A single 50 kg hotel surplus listing may be claimed across multiple smaller NGOs; unguarded concurrent updates risk over-claiming or orphaned claim rows.",
        "engineeringSolution": "Designed a 3NF parent-child relationship between `food_listings` and `claims` with relational foreign keys, status enums, and explicit SQL reconciliation queries.",
        "outcome": "100% auditability across every kilogram listed, claimed, collected, or expired."
      }
    ],
    "results": {
      "summary": "Delivered a complete end-to-end PostgreSQL 18 schema, SQL query suite, Python analytics script, and 5-page interactive web platform.",
      "metrics": [
        {
          "label": "Schema Normalization",
          "value": "3NF Verified",
          "detail": "Full DDL, seed dump, and analytical queries in repository",
          "evidenceStatus": "unverified"
        },
        {
          "label": "Target KPI Lift",
          "value": "45% → 75%",
          "detail": "Structured decision tracking for Food Diversion Rate",
          "evidenceStatus": "target",
          "methodology": "Project design target rather than measured production outcome."
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Claims are currently selected from the paginated catalog by authenticated NGOs rather than pushed via an automated geospatial routing algorithm."
      ],
      "roadmap": [
        {
          "feature": "3NF PostgreSQL 18 Schema, Claims Ledger & Executive KPI Dashboard",
          "status": "Implemented",
          "notes": "Fully deployed with live interactive dashboard, listings, claims, and 3NF schema inspector."
        },
        {
          "feature": "Automated Real-Time Geospatial Matching Engine (PostGIS)",
          "status": "Planned Next Step",
          "notes": "Rank and auto-notify nearest NGOs based on perishability countdown, cold-chain capacity, and travel time."
        }
      ]
    },
    "sdlc": [
      {
        "phase": "Requirements",
        "status": "Done",
        "summary": "Interviewed NGO distribution managers to establish surplus perishable food workflows, shelf-life constraints, and audit logging needs."
      },
      {
        "phase": "Design",
        "status": "Done",
        "summary": "Designed a 3NF relational schema in PostgreSQL 18 with BCNF decomposition on donor organizations, perishable food listings, claims ledgers, and delivery logs."
      },
      {
        "phase": "Implementation",
        "status": "Done",
        "summary": "Authored complete DDL with foreign key constraints, CHECK expressions preventing expired claims, and analytical SQL views for executive KPI tracking."
      },
      {
        "phase": "Testing",
        "status": "Done",
        "summary": "Tested concurrent claim transactions using PostgreSQL Serializable isolation levels to ensure no double-booking of perishable food batches."
      },
      {
        "phase": "CI/CD",
        "status": "Done",
        "summary": "Database migration testing scripts run on schema changes in GitHub Actions."
      },
      {
        "phase": "Deployment",
        "status": "Done",
        "summary": "PostgreSQL 18 instance with seed dataset; client dashboard hosted via GitHub Pages."
      },
      {
        "phase": "Monitoring",
        "status": "Designed only",
        "summary": "pg_stat_statements query execution time monitoring designed; not connected to live APM."
      },
      {
        "phase": "Maintenance",
        "status": "Not applicable",
        "summary": "Academic and portfolio demonstration database platform."
      }
    ],
    "systemDesign": {
      "requirements": {
        "functional": [
          "Donors list surplus food batches with quantity, perishability timer, and cold storage flags",
          "Verified NGOs view and claim available batches in their immediate municipal sector",
          "Executive dashboard displays Food Diversion Rate, active listings, and uncollected surplus trends"
        ],
        "nonFunctional": [
          "Zero double-claim race conditions: strictly serializable transactions on food batch claims",
          "Sub-10ms query execution on filtered geospatial catalog listings",
          "Strict referential integrity preventing orphan claim records if a donor profile updates"
        ]
      },
      "dataModel": "Third Normal Form (3NF) relational schema: donors, organizations, food_listings, claims, collection_routes, and audit_trail with zero update or insertion anomalies.",
      "apiDesign": [
        "POST /api/v1/listings — Donor creates perishable batch with timestamp constraints",
        "POST /api/v1/claims — NGO claims batch within transactional lock (SELECT FOR UPDATE)",
        "GET /api/v1/analytics/diversion — Computes diversion percentage across active municipal zones"
      ],
      "scaling": [
        "PostGIS spatial index (GiST) on donor coordinates for rapid radius queries",
        "Database partitioning on food_listings by month to optimize archiving of historic fulfilled donations",
        "Read replicas for analytics dashboards, leaving primary database for operational donor/NGO transactions"
      ],
      "failureHandling": [
        "PostgreSQL advisory locks prevent simultaneous claim execution on the same listing ID",
        "Automatic batch expiration via scheduled cron jobs resetting unclaimed expired batches to status=\"expired\""
      ],
      "tradeoffs": [
        {
          "decision": "Strict 3NF Normalization vs NoSQL Document Store",
          "chosen": "PostgreSQL 3NF Schema",
          "rejected": "MongoDB Document Database",
          "reason": "Food redistribution requires strict ACID guarantees to prevent NGOs dispatching logistics vehicles to already-claimed donations. 3NF ensures total data integrity without duplicate listing states."
        }
      ]
    }
  },
  "maturity": "Deployed",
  "lastUpdated": "2026-10-10"
};

export default project;
