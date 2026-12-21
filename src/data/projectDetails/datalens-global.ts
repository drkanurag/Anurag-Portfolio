import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "datalens-global",
  "order": 4,
  "featured": true,
  "featuredRank": "04",
  "title": "DataLens Enterprise — Global Workforce & Data Governance Manager",
  "shortTitle": "DataLens Global Manager",
  "subtitle": "Enterprise Analytics · RLS/CLS Data Governance · 6-Service Microservices Mesh",
  "tagline": "Multi-region enterprise workforce analytics, automated data quality remediation, and Role/Column-Level Security (RLS/CLS) across 8 Indian metro hubs and global operations.",
  "primaryDomain": "Data Engineering & Analytics",
  "domains": [
    "Data Engineering & Analytics",
    "Backend & Microservices",
    "Full-Stack Development"
  ],
  "tags": [
    "Data Governance",
    "Row-Level Security (RLS)",
    "Python FastAPI",
    "JavaScript ES6+",
    "Executive Analytics",
    "Microservices Mesh",
    "HTML5 / CSS3"
  ],
  "statusBadge": "Live Demo · RLS/CLS Simulation",
  "accentColor": "indigo",
  "interactiveDemoType": "datalens-governance",
  "links": {
    "github": "https://github.com/drkanurag/DataLens-Global-Manager",
    "liveDemo": "https://drkanurag.github.io/DataLens-Global-Manager/",
    "secondaryDemo": "https://drkanurag.github.io/DataLens-Global-Manager/frontend/",
    "secondaryDemoLabel": "Direct Dashboard Endpoint"
  },
  "heroMetrics": [
    {
      "label": "Governed Role Scopes",
      "value": "9 RBAC Roles",
      "detail": "GDF Global Foundation + 8 site-scoped HRBP metro roles (KOL, MUM, DEL, BLR, HYD, CHN, PUN, GUR)",
      "evidenceStatus": "unverified"
    },
    {
      "label": "Architecture Mesh",
      "value": "6 Services",
      "detail": "Auth/RBAC, Ingestion, Quality Engine, Compensation Analytics, Audit & Gateway",
      "evidenceStatus": "unverified"
    },
    {
      "label": "Security Enforcement",
      "value": "RLS + CLS",
      "detail": "Deterministic Row-Level site filtering & Column-Level compensation governance",
      "evidenceStatus": "unverified"
    },
    {
      "label": "Runtime Resilience",
      "value": "Dual-Runtime",
      "detail": "Works with Python FastAPI cluster or standalone Client-Side Edge Mesh",
      "evidenceStatus": "unverified"
    }
  ],
  "caseStudy": {
    "problem": {
      "headline": "Enterprise HR & operations leaders struggle with fragmented regional data and unguarded PII/compensation access.",
      "context": "In multi-location enterprises spanning Kolkata, Mumbai, New Delhi, Bengaluru, Hyderabad, Chennai, Pune, and Gurugram, Global Data Foundation (GDF) executives require cross-site compensation and headcount visibility, whereas regional HR Business Partners (HRBPs) must be strictly isolated to their authorized site perimeter while remediating dirty records.",
      "painPoints": [
        "Static spreadsheets leak cross-site compensation data when shared across regional HRBP teams.",
        "Inconsistent employee records (missing band mappings, anomalous tenure/CTC outliers) corrupt executive aggregations.",
        "Traditional backend-only dashboards fail to run in zero-install static review environments."
      ]
    },
    "solution": {
      "headline": "A 6-service governance mesh enforcing Row-Level (RLS) and Column-Level Security (CLS) with live quality remediation.",
      "summary": "DataLens Global Manager enforces strict role-based data perimeters (`GDF` for global access; `HRBP-KOL`, `HRBP-MUM`, `HRBP-DEL`, `HRBP-BLR`, `HRBP-HYD`, `HRBP-CHN`, `HRBP-PUN`, `HRBP-GUR` for regional isolation). It pairs a Python FastAPI microservices backend with a mirrored Client-Side Edge Microservices Runtime (`microservices-mesh.js`) so evaluators can test every RBAC role, filter, and remediation workflow immediately in the browser.",
      "keyCapabilities": [
        "Enforces Row-Level Security (RLS) by automatically scoping datasets to the authenticated HRBP city perimeter or full Global Data Foundation (GDF) view.",
        "Provides interactive data filtering, multi-location compensation benchmarking, attrition/band analytics, and data quality anomaly remediation.",
        "Includes an audited governance log tracking every role switch, filter execution, and record remediation action.",
        "Honest implementation scope: Role-based analytics, location filtering, quality remediation, and guided query inspection are fully implemented; external LLM API key dependencies are avoided in favor of deterministic local analytical engines."
      ]
    },
    "architecture": {
      "patternName": "6-Service Governance Mesh with Client-Side Edge Mirror",
      "summary": "Every query passes through the Policy Enforcement Point (PEP), which applies the active Role ID’s Row-Level location predicate and Column-Level compensation mask before computing aggregates.",
      "nodes": [
        {
          "id": "dl-ui",
          "label": "Executive Dashboard UI",
          "sublabel": "Role Switcher · KPI Grid · Quality Remediation Table",
          "layer": "client",
          "portOrTech": "Frontend SPA"
        },
        {
          "id": "dl-pep",
          "label": "API Gateway & RBAC Guard",
          "sublabel": "Token Verification · RLS/CLS Policy Enforcement",
          "layer": "gateway",
          "portOrTech": "Gateway :8000 / Edge Mesh"
        },
        {
          "id": "dl-qual",
          "label": "Data Quality & Remediation",
          "sublabel": "Schema Validation · Outlier Detection · Auto-Heal",
          "layer": "service",
          "portOrTech": "Quality Service"
        },
        {
          "id": "dl-comp",
          "label": "Compensation & Site Analytics",
          "sublabel": "Band Distribution · Metro Cost Indexing",
          "layer": "service",
          "portOrTech": "Analytics Service"
        },
        {
          "id": "dl-audit",
          "label": "Governance Audit Ledger",
          "sublabel": "Immutable Access & Remediation Trail",
          "layer": "data",
          "portOrTech": "Audit Store"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "Executive Dashboard UI",
          "to": "API Gateway & RBAC Guard",
          "protocol": "Auth Session (Role ID: GDF / HRBP-*)",
          "description": "Authenticates stakeholder identity and resolves location scope (Global vs single-city lock)."
        },
        {
          "step": "02",
          "from": "API Gateway & RBAC Guard",
          "to": "Data Quality & Remediation",
          "protocol": "RLS Predicate Filter",
          "description": "Slices dataset to authorized rows only and flags incomplete or anomalous records for remediation."
        },
        {
          "step": "03",
          "from": "Data Quality & Remediation",
          "to": "Compensation & Site Analytics",
          "protocol": "Clean Governed Dataset",
          "description": "Computes regional headcount, compensation percentiles, and department distributions."
        },
        {
          "step": "04",
          "from": "Compensation & Site Analytics",
          "to": "Governance Audit Ledger",
          "protocol": "Audit Event Write",
          "description": "Logs query execution, role scope, and any data quality fixes applied by the user."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Declarative RLS/CLS Policy Matrix",
        "category": "Security & Governance",
        "rationale": "Decoupling security rules from UI components ensures that regional HRBP roles cannot accidentally access unauthorized metro data even when applying custom filters."
      },
      {
        "technology": "Isomorphic Edge Microservices Runtime (microservices-mesh.js)",
        "category": "System Availability",
        "rationale": "Mirrors the Python FastAPI service contracts in the browser so GitHub Pages visitors experience full multi-role authentication and analytics without spinning up local containers."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Preventing Aggregate Leakage Across Regional Boundaries",
        "symptomOrConstraint": "If global averages are pre-calculated before role filtering, a single-site HRBP could infer other cities’ compensation levels.",
        "engineeringSolution": "Enforced strict pre-aggregation RLS slicing so all KPIs, charts, and percentiles compute exclusively over the authorized row subset.",
        "outcome": "Zero cross-site data leakage across all 8 regional HRBP roles while preserving full global visibility for GDF."
      }
    ],
    "results": {
      "summary": "Delivered a zero-install, multi-role enterprise analytics platform supporting 9 distinct governance personas across 8 Indian metro locations.",
      "metrics": [
        {
          "label": "Authorized Personas",
          "value": "1 Global + 8 Metro",
          "detail": "GDF, HRBP-KOL, MUM, DEL, BLR, HYD, CHN, PUN, GUR",
          "evidenceStatus": "unverified"
        },
        {
          "label": "Data Isolation",
          "value": "100% RLS Scoped",
          "detail": "Verified row-level perimeter enforcement before aggregation",
          "evidenceStatus": "unverified"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "The public GitHub Pages deployment uses an in-memory/IndexedDB persistence layer so public visitors do not overwrite each other’s remediation state."
      ],
      "roadmap": [
        {
          "feature": "9-Role RLS/CLS Governance & Multi-Site Compensation Dashboard",
          "status": "Implemented",
          "notes": "Live on GitHub Pages with interactive role switching and quality remediation."
        },
        {
          "feature": "OAuth2 / OIDC Enterprise SSO Integration (Entra ID / Okta)",
          "status": "Planned Next Step",
          "notes": "Map corporate JWT claims directly to GDF and HRBP role scopes in production."
        }
      ]
    },
    "sdlc": [
      {
        "phase": "Requirements",
        "status": "Done",
        "summary": "Defined role boundaries for Global Data Foundation (GDF) vs. regional HRBPs (KOL, MUM, DEL, BLR, HYD, CHN, PUN, GUR). Masked compensation columns from unauthorized roles."
      },
      {
        "phase": "Design",
        "status": "Done",
        "summary": "Architected a 6-service mesh separating ingestion, quality remediation, governance policy enforcement, analytics aggregation, and executive reporting."
      },
      {
        "phase": "Implementation",
        "status": "Done",
        "summary": "Developed modular microservices with server-side RLS/CLS policy checks, client dashboard in React/TypeScript, and reproducible sample datasets."
      },
      {
        "phase": "Testing",
        "status": "Done",
        "summary": "Validated row-level isolation per HRBP persona, ensuring regional users cannot view out-of-scope employee compensation or records."
      },
      {
        "phase": "CI/CD",
        "status": "Done",
        "summary": "GitHub Actions pipeline verifying TypeScript compilation, linting, and automated deployment."
      },
      {
        "phase": "Deployment",
        "status": "Done",
        "summary": "Docker Compose deployment for multi-service local testing; GitHub Pages client preview with mock service workers."
      },
      {
        "phase": "Monitoring",
        "status": "Designed only",
        "summary": "Structured logging and query execution latency monitoring designed for service endpoints; not hooked to a production APM."
      },
      {
        "phase": "Maintenance",
        "status": "Not applicable",
        "summary": "Portfolio showcase project; no production users requiring SLA maintenance."
      }
    ],
    "systemDesign": {
      "requirements": {
        "functional": [
          "Serve workforce analytics strictly scoped to the authenticated user's governance role",
          "Row-level security (RLS): regional HRBPs view only employees in their metro site",
          "Column-level security (CLS): salary and performance bands masked for unauthorized tiers",
          "Global View (GDF) aggregated cross-site analysis and data quality scoring"
        ],
        "nonFunctional": [
          "Sub-100ms response time for pre-aggregated multi-dimension queries on standard nodes",
          "Service resilience: analytics service gracefully degrades to cached summaries if quality engine is offline",
          "Zero client-side trust: security policies evaluated and enforced server-side on every request"
        ]
      },
      "dataModel": "Normalized relational schema: organizations, sites, departments, employees, compensation_records, and governance_audit_logs with foreign key referential integrity.",
      "apiDesign": [
        "GET /api/v1/analytics/headcount — Returns site-scoped headcount summary with JWT role validation",
        "GET /api/v1/employees — Cursor-paginated employee list with RLS filtering and dynamic column masking",
        "POST /api/v1/governance/audit — Records all permission evaluations and role-override requests"
      ],
      "scaling": [
        "Redis cluster for caching regional aggregation rollups (TTL: 15 minutes)",
        "Read replicas for the employee database to isolate analytical reporting from operational writes",
        "Asynchronous ingestion queues (Kafka/RabbitMQ) for batch HRIS data sync"
      ],
      "failureHandling": [
        "Circuit breaker on the quality remediation service; defaults to raw data with a prominent data-freshness warning",
        "Expiring JWT bearer tokens with deterministic error responses (HTTP 401/403) and clean client fallbacks"
      ],
      "tradeoffs": [
        {
          "decision": "Split into microservices vs single monolith",
          "chosen": "6 modular microservices with bounded domains",
          "rejected": "Monolithic single-process web app",
          "reason": "Isolates security governance and compliance audit rules from high-throughput analytical query processing, allowing independent scaling of reporting nodes."
        }
      ],
      "services": [
        {
          "name": "Gateway & Auth Service",
          "responsibility": "JWT validation, rate limiting, and request routing to domain services",
          "ownsData": "User session tokens and role metadata",
          "exposes": "HTTPS :8080 (REST / OAuth2)",
          "techStack": "Spring Cloud Gateway / Node.js Express"
        },
        {
          "name": "Governance & Policy Service",
          "responsibility": "RLS/CLS rule evaluation and dynamic SQL predicate generation",
          "ownsData": "Role-permission matrix and column masking rules",
          "exposes": "gRPC :50051 / REST :8081",
          "techStack": "Java Spring Boot / PostgreSQL"
        },
        {
          "name": "Employee Data Service",
          "responsibility": "CRUD operations on employee core records and organizational hierarchy",
          "ownsData": "employees, departments, locations",
          "exposes": "REST :8082",
          "techStack": "Spring Boot / PostgreSQL 18"
        },
        {
          "name": "Compensation & Payroll Service",
          "responsibility": "Salary bands, equity grants, and compensation percentile calculations",
          "ownsData": "compensation_records, pay_bands",
          "exposes": "REST :8083 (restricted access)",
          "techStack": "Spring Boot / Encrypted DB storage"
        },
        {
          "name": "Quality & Remediation Service",
          "responsibility": "Detecting missing data, duplicate entries, and inconsistent employee statuses",
          "ownsData": "data_quality_anomalies, remediation_tasks",
          "exposes": "REST :8084",
          "techStack": "Python FastAPI / Pandas"
        },
        {
          "name": "Analytics & Aggregation Service",
          "responsibility": "High-performance rollup metrics, retention curves, and diversity reports",
          "ownsData": "materialized_views, aggregation_cache",
          "exposes": "REST :8085",
          "techStack": "Python FastAPI / DuckDB / Redis"
        }
      ]
    }
  },
  "maturity": "Deployed",
  "lastUpdated": "2026-10-10"
};

export default project;
