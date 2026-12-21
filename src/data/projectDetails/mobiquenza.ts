import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "mobiquenza",
  "order": 5,
  "featured": true,
  "featuredRank": "05",
  "title": "MOBIQUENZA — India Smartphone Discovery Microservices Platform",
  "shortTitle": "MOBIQUENZA",
  "subtitle": "React + Vite · Fastify API Gateway · 3 PostgreSQL Microservices · Full-Text Search",
  "tagline": "India-focused smartphone discovery platform for 2022+ models featuring a React + Vite frontend served by Nginx, a single Fastify API gateway, and three database-isolated Fastify/PostgreSQL microservices (Catalog, Identity, Offers) with GIN full-text search.",
  "primaryDomain": "Backend & Microservices",
  "domains": [
    "Backend & Microservices",
    "Full-Stack Development",
    "Data Engineering & Analytics"
  ],
  "tags": [
    "React",
    "Vite",
    "TypeScript",
    "Fastify",
    "PostgreSQL",
    "GIN Full-Text Search",
    "Nginx"
  ],
  "statusBadge": "Active Microservices Repo",
  "maturity": "Active Development",
  "lastUpdated": "2026-12-12",
  "personalContribution": "Architected the 4-service Fastify topology, per-service PostgreSQL schemas, SHA-256 idempotent CSV catalog importer, GIN full-text search indexing, and React + Vite storefront.",
  "accentColor": "indigo",
  "interactiveDemoType": "architecture-overview",
  "links": {
    "github": "https://github.com/drkanurag/MOBIQUENZA"
  },
  "heroMetrics": [
    {
      "label": "Catalog Entries",
      "value": "1,330 Phones",
      "detail": "Bundled CSV source exports (2022+ smartphones)",
      "evidenceStatus": "documented",
      "evidenceUrl": "https://github.com/drkanurag/MOBIQUENZA#readme"
    },
    {
      "label": "Specification Rows",
      "value": "63,807 Rows",
      "detail": "Normalized source-linked specifications imported transactionally",
      "evidenceStatus": "documented",
      "evidenceUrl": "https://github.com/drkanurag/MOBIQUENZA#readme"
    },
    {
      "label": "Service Topology",
      "value": "Gateway + 3",
      "detail": "Fastify gateway → Catalog, Identity, and Offers services",
      "evidenceStatus": "documented",
      "evidenceUrl": "https://github.com/drkanurag/MOBIQUENZA#readme"
    },
    {
      "label": "Search Indexing",
      "value": "B-Tree + GIN",
      "detail": "Generated full-text document across product & spec fields",
      "evidenceStatus": "documented",
      "evidenceUrl": "https://github.com/drkanurag/MOBIQUENZA#readme"
    }
  ],
  "caseStudy": {
    "personalContribution": "Built the React/Vite UI, Fastify gateway, Catalog/Identity/Offers services, transactional CSV import with SHA-256 idempotency, and fixed retailer host allowlist.",
    "problem": {
      "headline": "Comparing thousands of smartphone specifications across India launches is noisy when data is flat and unindexed.",
      "context": "Smartphones released from 2022 onward carry dozens of structured attributes per model. Discovery apps need clean search, launch-review gating, accessory category relationships, and safe outbound retailer links.",
      "painPoints": [
        "Unnormalized specs make cross-attribute search slow and brittle.",
        "Retailer redirect generators require strict host allowlisting to avoid open-redirect bugs.",
        "Re-importing large source exports on startup should be idempotent."
      ]
    },
    "solution": {
      "headline": "Database-per-service Fastify microservices with GIN full-text search and checksum-guarded ingestion.",
      "summary": "Routes browser traffic from React + Vite (Nginx) through a single Fastify API gateway into three isolated Fastify + PostgreSQL services: Catalog (phones, specs, launch review candidates, accessory categories), Identity (scrypt-hashed users and slug-based favorites), and Offers (host-allowlisted retailer search links and click logs).",
      "keyCapabilities": [
        "GIN-indexed generated full-text search across product and specification fields; B-tree indexes on brand and year.",
        "SHA-256 checksum check prevents re-importing unchanged 63,807-row specification datasets on restart.",
        "275 launch-review candidates held outside the public catalog until India launch verification.",
        "Identity favorites store phone slugs without cross-service foreign keys; passwords use salted scrypt hashing.",
        "Offers service builds retailer links from a fixed host allowlist."
      ]
    },
    "architecture": {
      "patternName": "API Gateway + 3 Database-Isolated Fastify Microservices",
      "summary": "Gateway is the sole API entry point; each domain service owns its own PostgreSQL database.",
      "nodes": [
        {
          "id": "mq-web",
          "label": "Web App (React + Vite)",
          "sublabel": "Served by Nginx",
          "layer": "client"
        },
        {
          "id": "mq-gw",
          "label": "API Gateway (Fastify)",
          "sublabel": "Single API entry point",
          "layer": "gateway"
        },
        {
          "id": "mq-cat",
          "label": "Catalog Service",
          "sublabel": "Fastify + PostgreSQL (GIN + B-tree)",
          "layer": "service"
        },
        {
          "id": "mq-id",
          "label": "Identity & Offers Services",
          "sublabel": "Users/favorites + allowlisted retailer links",
          "layer": "service"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "Web App (React + Vite)",
          "to": "API Gateway (Fastify)",
          "protocol": "HTTP REST",
          "description": "All browser search, auth, favorite, and offer requests traverse one gateway."
        },
        {
          "step": "02",
          "from": "API Gateway (Fastify)",
          "to": "Catalog Service",
          "protocol": "HTTP REST",
          "description": "Serves full-text phone search, specs, launch-review gating, and accessory category links."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "PostgreSQL Generated GIN Full-Text Index",
        "category": "Search",
        "rationale": "Eliminates an extra search cluster while supporting fast keyword queries across 63,807 specification rows."
      },
      {
        "technology": "SHA-256 Checksum Import Guard",
        "category": "Ingestion",
        "rationale": "Makes transactional CSV startup imports idempotent and avoids wasted startup work."
      },
      {
        "technology": "Fixed Retailer Host Allowlist",
        "category": "Security",
        "rationale": "Prevents arbitrary outbound redirects from user-controlled parameters."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Avoiding Cross-Service Foreign Key Coupling",
        "symptomOrConstraint": "User favorites reference phones stored in a separate Catalog database.",
        "engineeringSolution": "Stored stable phone slugs in the Identity service instead of cross-database foreign keys.",
        "outcome": "Preserves independent database boundaries across services."
      },
      {
        "title": "Honest Accessory Fitment Labelling",
        "symptomOrConstraint": "Category links between phones and accessories are not verified physical fitment proofs.",
        "engineeringSolution": "Explicitly documented `phone_accessories` as suggested accessory categories rather than guaranteed fitment.",
        "outcome": "Transparent product claims matching underlying source data."
      }
    ],
    "results": {
      "summary": "Structured full-stack microservices repository with 1,330 catalog entries and 63,807 specification rows from bundled source exports.",
      "metrics": [
        {
          "label": "Catalog Entries",
          "value": "1,330",
          "detail": "Smartphones catalogued from 2022 onward",
          "evidenceStatus": "documented"
        },
        {
          "label": "Launch Review Queue",
          "value": "275",
          "detail": "Held out pending India launch review",
          "evidenceStatus": "documented"
        },
        {
          "label": "Spec Rows",
          "value": "63,807",
          "detail": "Transactionally imported from CSV exports",
          "evidenceStatus": "documented"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Retailer links open India search results rather than guaranteed live product listings.",
        "Accessory category associations are suggestions, not verified physical fitment."
      ],
      "roadmap": [
        {
          "feature": "Fastify gateway, 3 isolated PostgreSQL services, GIN search",
          "status": "Implemented",
          "notes": "Complete in MOBIQUENZA repo."
        },
        {
          "feature": "Public cloud deployment & live pricing connectors",
          "status": "Planned Next Step",
          "notes": "Currently structured for local/containerized execution."
        }
      ]
    }
  }
};

export default project;
