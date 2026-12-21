// Auto-generated from src/data/projectDetails/*.ts via scripts/generate-summaries.mjs.
// Do not edit directly; run: npm run generate:summaries
import type { ProjectSummary } from '../types/portfolio';

export const PROJECT_SUMMARIES: readonly ProjectSummary[] = [
  {
    "slug": "drishya-ai-labs",
    "order": 1,
    "featured": true,
    "featuredRank": "01",
    "title": "Drishya Plant Intelligence — Industrial Alarm & Shift Evidence Workspace",
    "shortTitle": "Drishya Plant Intelligence",
    "subtitle": "Alarm Aggregation · PostgreSQL Least-Privilege Roles · Docker Compose v2 · Simulation / Review",
    "tagline": "Development and simulation-labeled alarm intelligence workspace that groups recurring plant alarm activations by tag and console so shift teams can inspect affected assets and keep acknowledgements inside the app — with no external plant connection or write path.",
    "primaryDomain": "AI & Machine Learning",
    "domains": [
      "AI & Machine Learning",
      "Data Engineering & Analytics",
      "Backend & Microservices"
    ],
    "tags": [
      "Python",
      "PostgreSQL",
      "Alembic",
      "Docker Compose",
      "RBAC",
      "FastAPI",
      "Simulation"
    ],
    "statusBadge": "Simulation / Review Branch",
    "maturity": "Simulation / Review",
    "lastUpdated": "2026-12-19",
    "personalContribution": "Designed the alarm-grouping workspace, PostgreSQL role separation (migration owner vs. restricted NOSUPERUSER NOBYPASSRLS runtime role), Alembic migrations, and Docker Compose bootstrap flow.",
    "accentColor": "cyan",
    "interactiveDemoType": "drishya-alarm-lab",
    "links": {
      "github": "https://github.com/drkanurag/DrishyaAILabs",
      "githubLabel": "View GitHub Repository"
    },
    "heroMetrics": [
      {
        "label": "Plant Write Path",
        "value": "Read-Only",
        "detail": "No external plant connected; acknowledgements stay inside the app",
        "evidenceStatus": "documented",
        "evidenceUrl": "https://github.com/drkanurag/DrishyaAILabs#readme"
      },
      {
        "label": "DB Runtime Role",
        "value": "Least-Privilege",
        "detail": "Runtime uses drishya_app (NOSUPERUSER, NOBYPASSRLS)",
        "evidenceStatus": "documented",
        "evidenceUrl": "https://github.com/drkanurag/DrishyaAILabs#readme"
      },
      {
        "label": "Chattering Model",
        "value": "Disabled",
        "detail": "Explicitly disabled after failing evaluation",
        "evidenceStatus": "documented",
        "evidenceUrl": "https://github.com/drkanurag/DrishyaAILabs#readme"
      },
      {
        "label": "Environment Status",
        "value": "Simulation",
        "detail": "Review branch for development and explicitly labelled simulation",
        "evidenceStatus": "simulated",
        "evidenceUrl": "https://github.com/drkanurag/DrishyaAILabs#readme"
      }
    ],
    "architecturePatternName": "Docker Compose v2 · One-Shot Migration + Restricted Runtime API",
    "architectureSummary": "Separates schema ownership from runtime API execution inside a reproducible local stack.",
    "searchText": "drishya plant intelligence — industrial alarm & shift evidence workspace drishya plant intelligence alarm aggregation · postgresql least-privilege roles · docker compose v2 · simulation / review development and simulation-labeled alarm intelligence workspace that groups recurring plant alarm activations by tag and console so shift teams can inspect affected assets and keep acknowledgements inside the app — with no external plant connection or write path. ai & machine learning simulation / review simulation / review branch ai & machine learning data engineering & analytics backend & microservices python postgresql alembic docker compose rbac fastapi simulation raw alarm row counts hide recurring equipment issues during shift handovers. a simulation-first alarm workspace with strict database privilege separation and honest ml gating. split db roles (owner vs. runtime) disabled chattering classifier docker compose v2 + one-shot migrate plant write path read-only db runtime role least-privilege chattering model disabled environment status simulation"
  },
  {
    "slug": "roadvision-ai",
    "order": 2,
    "featured": true,
    "featuredRank": "02",
    "title": "RoadVision AI — Road Damage Detection & Severity Assessment",
    "shortTitle": "RoadVision AI",
    "subtitle": "Computer Vision · Deep Learning · ASTM D6433 · Python FastAPI Microservices",
    "tagline": "Dual-Model Specialist Weighted Boxes Fusion (WBF) Ensemble & Morphological Black-Hat fissure analysis for real-time pavement distress inspection and ASTM D6433 Pavement Condition Index (PCI) scoring.",
    "primaryDomain": "AI & Machine Learning",
    "domains": [
      "AI & Machine Learning",
      "Backend & Microservices"
    ],
    "tags": [
      "Python",
      "YOLOv8",
      "ONNX Runtime",
      "OpenCV",
      "Weighted Boxes Fusion",
      "ASTM D6433",
      "FastAPI",
      "Computer Vision"
    ],
    "statusBadge": "Live Static Demo · 5 FastAPI Services",
    "maturity": "Deployed",
    "lastUpdated": "2026-10-19",
    "accentColor": "cyan",
    "interactiveDemoType": "roadvision-inspector",
    "links": {
      "github": "https://github.com/drkanurag/Road-Damage-Detection-and-Severity-Assessment",
      "liveDemo": "https://raw.githack.com/drkanurag/Road-Damage-Detection-and-Severity-Assessment/main/static/index.html",
      "secondaryDemo": "https://raw.githack.com/drkanurag/Road-Damage-Detection-and-Severity-Assessment/main/static/index.html",
      "secondaryDemoLabel": "Instant CDN Mirror"
    },
    "heroMetrics": [
      {
        "label": "CPU Inference Latency",
        "value": "45–55 ms",
        "detail": "ONNX Runtime INT8/FP32 execution without requiring a discrete GPU",
        "evidenceStatus": "unverified"
      },
      {
        "label": "Standardized Classes",
        "value": "4 RDD Types",
        "detail": "D00 Longitudinal, D10 Transverse, D20 Alligator Cracks & D40 Potholes",
        "evidenceStatus": "unverified"
      },
      {
        "label": "Engineering Standard",
        "value": "ASTM D6433",
        "detail": "Non-linear Corrected Deduct Value (CDV) → Pavement Condition Index (0–100)",
        "evidenceStatus": "unverified"
      },
      {
        "label": "System Topology",
        "value": "5 Services",
        "detail": "Decoupled FastAPI Gateway (:8000) + Detection, Severity, Analytics & Report services",
        "evidenceStatus": "unverified"
      }
    ],
    "architecturePatternName": "5-Service Domain-Driven Microservices Mesh + Edge Browser Fallback",
    "architectureSummary": "Requests enter through the API Gateway (:8000) with X-Correlation-ID distributed tracing and circuit-breaker resilience, orchestrating stateless Detection (:8001), Severity (:8002), Analytics (:8003), and Report (:8004) microservices.",
    "searchText": "roadvision ai — road damage detection & severity assessment roadvision ai computer vision · deep learning · astm d6433 · python fastapi microservices dual-model specialist weighted boxes fusion (wbf) ensemble & morphological black-hat fissure analysis for real-time pavement distress inspection and astm d6433 pavement condition index (pci) scoring. ai & machine learning deployed live static demo · 5 fastapi services ai & machine learning backend & microservices python yolov8 onnx runtime opencv weighted boxes fusion astm d6433 fastapi computer vision manual road inspection is slow, subjective, and misses early structural fatigue. a dual-model specialist wbf ensemble paired with morphological black-hat severity physics. dual-model yolov8 + weighted boxes fusion (wbf) opencv morphological black-hat + perspective homography onnx runtime + python fastapi microservices cpu inference latency 45–55 ms standardized classes 4 rdd types engineering standard astm d6433 system topology 5 services"
  },
  {
    "slug": "india-weather-pipeline",
    "order": 3,
    "featured": true,
    "featuredRank": "03",
    "title": "India Weather & Air Quality Intelligence Pipeline",
    "shortTitle": "India Weather Pipeline",
    "subtitle": "Apache Airflow 2.9 · Open-Meteo API · PostgreSQL 15 · Metabase · Next.js + FastAPI",
    "tagline": "End-to-end daily batch and 15-minute micro-batch environmental data pipeline covering eight Indian cities with Apache Airflow DAGs, PostgreSQL 15 storage, CSV snapshots, read-only Metabase BI dashboards, and a Next.js + FastAPI web platform.",
    "primaryDomain": "Data Engineering & Analytics",
    "domains": [
      "Data Engineering & Analytics",
      "Backend & Microservices",
      "Full-Stack Development"
    ],
    "tags": [
      "Apache Airflow",
      "PostgreSQL 15",
      "Open-Meteo API",
      "Metabase",
      "FastAPI",
      "Next.js",
      "Docker Compose"
    ],
    "statusBadge": "Deployed UI · Docker Pipeline",
    "maturity": "Deployed",
    "lastUpdated": "2026-12-11",
    "personalContribution": "Built the Airflow batch/micro-batch DAGs, PostgreSQL schema and read-only Metabase role provisioning, CSV snapshot pipeline, FastAPI read-only API, and Next.js web frontend.",
    "accentColor": "emerald",
    "interactiveDemoType": "architecture-overview",
    "links": {
      "github": "https://github.com/drkanurag/India-Weather-Air-Quality-Pipeline",
      "liveDemo": "https://india-weather-air-quality-pipeline.vercel.app/"
    },
    "heroMetrics": [
      {
        "label": "City Coverage",
        "value": "8 Cities",
        "detail": "Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad",
        "evidenceStatus": "documented",
        "evidenceUrl": "https://github.com/drkanurag/India-Weather-Air-Quality-Pipeline#readme"
      },
      {
        "label": "Orchestration Cadence",
        "value": "Daily + 15m",
        "detail": "weather_master_pipeline_dag (batch) & weather_live_dag (micro-batch)",
        "evidenceStatus": "documented",
        "evidenceUrl": "https://github.com/drkanurag/India-Weather-Air-Quality-Pipeline#readme"
      },
      {
        "label": "DB Access Pattern",
        "value": "Read-Only BI",
        "detail": "Metabase and FastAPI read via dedicated metabase_ro account",
        "evidenceStatus": "documented",
        "evidenceUrl": "https://github.com/drkanurag/India-Weather-Air-Quality-Pipeline#readme"
      },
      {
        "label": "Web Interface",
        "value": "Live on Vercel",
        "detail": "Next.js web UI backed by FastAPI + Recharts + Leaflet",
        "evidenceStatus": "documented",
        "evidenceUrl": "https://india-weather-air-quality-pipeline.vercel.app/"
      }
    ],
    "architecturePatternName": "Batch + Micro-Batch ELT with Read-Only Analytics Layer",
    "architectureSummary": "Separates Airflow ingestion writes from Metabase/FastAPI reads using a dedicated PostgreSQL read-only account.",
    "searchText": "india weather & air quality intelligence pipeline india weather pipeline apache airflow 2.9 · open-meteo api · postgresql 15 · metabase · next.js + fastapi end-to-end daily batch and 15-minute micro-batch environmental data pipeline covering eight indian cities with apache airflow dags, postgresql 15 storage, csv snapshots, read-only metabase bi dashboards, and a next.js + fastapi web platform. data engineering & analytics deployed deployed ui · docker pipeline data engineering & analytics backend & microservices full-stack development apache airflow postgresql 15 open-meteo api metabase fastapi next.js docker compose monitoring weather and air quality across major indian cities requires both scheduled historical batching and near-real-time micro-batches. dual-cadence airflow etl feeding postgresql 15, csv archives, metabase dashboards, and a next.js + fastapi platform. apache airflow 2.9.2 read-only metabase_ro db role metabase + next.js/fastapi city coverage 8 cities orchestration cadence daily + 15m db access pattern read-only bi web interface live on vercel"
  },
  {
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
    "maturity": "Deployed",
    "lastUpdated": "2026-10-10",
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
    "architecturePatternName": "6-Service Governance Mesh with Client-Side Edge Mirror",
    "architectureSummary": "Every query passes through the Policy Enforcement Point (PEP), which applies the active Role ID’s Row-Level location predicate and Column-Level compensation mask before computing aggregates.",
    "searchText": "datalens enterprise — global workforce & data governance manager datalens global manager enterprise analytics · rls/cls data governance · 6-service microservices mesh multi-region enterprise workforce analytics, automated data quality remediation, and role/column-level security (rls/cls) across 8 indian metro hubs and global operations. data engineering & analytics deployed live demo · rls/cls simulation data engineering & analytics backend & microservices full-stack development data governance row-level security (rls) python fastapi javascript es6+ executive analytics microservices mesh html5 / css3 enterprise hr & operations leaders struggle with fragmented regional data and unguarded pii/compensation access. a 6-service governance mesh enforcing row-level (rls) and column-level security (cls) with live quality remediation. declarative rls/cls policy matrix isomorphic edge microservices runtime (microservices-mesh.js) governed role scopes 9 rbac roles architecture mesh 6 services security enforcement rls + cls runtime resilience dual-runtime"
  },
  {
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
    "architecturePatternName": "API Gateway + 3 Database-Isolated Fastify Microservices",
    "architectureSummary": "Gateway is the sole API entry point; each domain service owns its own PostgreSQL database.",
    "searchText": "mobiquenza — india smartphone discovery microservices platform mobiquenza react + vite · fastify api gateway · 3 postgresql microservices · full-text search india-focused smartphone discovery platform for 2022+ models featuring a react + vite frontend served by nginx, a single fastify api gateway, and three database-isolated fastify/postgresql microservices (catalog, identity, offers) with gin full-text search. backend & microservices active development active microservices repo backend & microservices full-stack development data engineering & analytics react vite typescript fastify postgresql gin full-text search nginx comparing thousands of smartphone specifications across india launches is noisy when data is flat and unindexed. database-per-service fastify microservices with gin full-text search and checksum-guarded ingestion. postgresql generated gin full-text index sha-256 checksum import guard fixed retailer host allowlist catalog entries 1,330 phones specification rows 63,807 rows service topology gateway + 3 search indexing b-tree + gin"
  },
  {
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
    "maturity": "Deployed",
    "lastUpdated": "2026-10-10",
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
    "architecturePatternName": "3NF Relational DBMS + Analytical ETL + Multi-Portal Decision UI",
    "architectureSummary": "Transactional operations enforce referential and quantity constraints in PostgreSQL 18, while analytical views aggregate diversion KPIs for the executive dashboard.",
    "searchText": "rooted — surplus food redistribution & postgresql 18 decision platform rooted platform postgresql 18 dbms · 3nf data modelling · executive decision support acid-compliant 3nf postgresql 18 relational database, python pandas analytics pipeline, and plotly.js executive decision platform engineered to raise surplus food diversion from 45% to 75%. data engineering & analytics deployed live demo · postgresql 18 3nf data engineering & analytics backend & microservices postgresql 18 pl/pgsql 3nf relational schema python pandas plotly.js rbac decision support commercial kitchens discard tonnes of edible food because surplus tracking lacks relational integrity and expiry-window visibility. a 3nf postgresql 18 database and executive decision dashboard governing the complete donor → listing → claim → pickup lifecycle. postgresql 18 (strict 3nf normalization) python pandas + sql analytical aggregations plotly.js interactive charts diversion rate target 45% → 75% database engine postgresql 18 interactive modules 5 portals analytical pipeline sql + pandas"
  },
  {
    "slug": "blume-research",
    "order": 7,
    "featured": true,
    "featuredRank": "07",
    "title": "BLUME — Behavioral Learning & Understanding in Malfeasance Evaluation",
    "shortTitle": "BLUME (Published Research)",
    "subtitle": "Peer-Reviewed AI Research (IJCRT) · Deep Learning · Real-Time CCTV Threat Detection",
    "tagline": "Published research paper (IJCRT2305259) engineering a real-time CCTV weapon & anomaly identification system using SSD MobileNet Transfer Learning, multi-architecture benchmarking, and automated Telegram threat alerts.",
    "primaryDomain": "Research",
    "domains": [
      "Research",
      "AI & Machine Learning"
    ],
    "tags": [
      "Published Research (IJCRT)",
      "TensorFlow",
      "SSD MobileNet",
      "YOLOv4",
      "Transfer Learning",
      "CNN",
      "Haar Cascade",
      "Telegram Bot API",
      "Python"
    ],
    "statusBadge": "Peer-Reviewed · IJCRT2305259",
    "maturity": "Published Research",
    "lastUpdated": "2023-05-15",
    "accentColor": "violet",
    "interactiveDemoType": "blume-benchmark",
    "links": {
      "paperUrl": "https://ijcrt.org/viewfull.php?p_id=IJCRT2305259",
      "paperPdfUrl": "https://ijcrt.org/paperdownload.php?paper=IJCRT2305259"
    },
    "heroMetrics": [
      {
        "label": "Publication Venue",
        "value": "IJCRT Vol. 11",
        "detail": "Issue 5 (May 2023) · ISSN: 2320-2882 · UIN: IJCRT2305259",
        "evidenceStatus": "published",
        "evidenceUrl": "https://ijcrt.org/viewfull.php?p_id=IJCRT2305259",
        "methodology": "Listed in IJCRT Vol. 11, Issue 5 (May 2023), Paper ID IJCRT2305259."
      },
      {
        "label": "Custom Dataset",
        "value": "600+ Images",
        "detail": "Annotated weapon & threat dataset expanded with geometric/photometric augmentation",
        "evidenceStatus": "unverified"
      },
      {
        "label": "Architectures Compared",
        "value": "4 Models",
        "detail": "Benchmarked Haar Cascade, CNN, YOLO, and SSD MobileNet across mAP & FPS",
        "evidenceStatus": "unverified"
      },
      {
        "label": "Alert Dispatch",
        "value": "Real-Time API",
        "detail": "Automated Telegram Bot API push notifications with bounding-box evidence frames",
        "evidenceStatus": "unverified"
      }
    ],
    "architecturePatternName": "Real-Time Video Inference & Automated Alerting Pipeline",
    "architectureSummary": "Live RTSP/webcam frames are preprocessed, passed through the fine-tuned SSD MobileNet TensorFlow graph, filtered by confidence threshold, and dispatched to security responders via Telegram API.",
    "searchText": "blume — behavioral learning & understanding in malfeasance evaluation blume (published research) peer-reviewed ai research (ijcrt) · deep learning · real-time cctv threat detection published research paper (ijcrt2305259) engineering a real-time cctv weapon & anomaly identification system using ssd mobilenet transfer learning, multi-architecture benchmarking, and automated telegram threat alerts. research published research peer-reviewed · ijcrt2305259 research ai & machine learning published research (ijcrt) tensorflow ssd mobilenet yolov4 transfer learning cnn haar cascade telegram bot api python passive cctv networks record crimes after the fact because human operators cannot monitor hundreds of feeds simultaneously. end-to-end transfer learning surveillance pipeline with ssd mobilenet, behavioral clustering, and instant telegram dispatch. ssd mobilenet + tensorflow transfer learning 600-image custom dataset + image augmentation telegram bot api publication venue ijcrt vol. 11 custom dataset 600+ images architectures compared 4 models alert dispatch real-time api"
  },
  {
    "slug": "aether-weather",
    "order": 8,
    "featured": false,
    "title": "AETHER — Weather Intelligence Dashboard & Python Microservices",
    "shortTitle": "AETHER Weather App",
    "subtitle": "Frontend Polish · REST APIs · In-Browser DSA (LRU, KD-Tree, Trie) · Python Gateway",
    "tagline": "Full-stack meteorological intelligence platform combining a 60 FPS React 18 UI, in-browser O(1) LRU Cache & 2D KD-Tree spatial indexing, validated psychrometric physics, and a 6-service Python gateway.",
    "primaryDomain": "Full-Stack Development",
    "domains": [
      "Full-Stack Development",
      "Backend & Microservices"
    ],
    "tags": [
      "React 18",
      "JavaScript ES6+",
      "REST APIs",
      "Data Structures (LRU / KD-Tree / Trie)",
      "Python Microservices",
      "Open-Meteo NWP & ERA5",
      "Responsive UX"
    ],
    "statusBadge": "Live Demo · GitHub Pages",
    "maturity": "Deployed",
    "lastUpdated": "2026-10-12",
    "accentColor": "amber",
    "interactiveDemoType": "aether-dsa-lab",
    "links": {
      "github": "https://github.com/drkanurag/Weather-app",
      "liveDemo": "https://drkanurag.github.io/Weather-app/",
      "secondaryDemo": "https://raw.githack.com/drkanurag/Weather-app/main/index.html",
      "secondaryDemoLabel": "Cloudflare CDN Mirror"
    },
    "heroMetrics": [
      {
        "label": "Client-Side DSA",
        "value": "O(1) LRU + KD-Tree",
        "detail": "Custom Doubly-Linked Hash LRU Cache, Prefix Trie, 2D KD-Tree & PrefixSum1D",
        "evidenceStatus": "unverified"
      },
      {
        "label": "Temporal Coverage",
        "value": "1950 → +16 Days",
        "detail": "ECMWF ERA5 Historical Reanalysis (1950–Present) + 14-day NWP Forecast",
        "evidenceStatus": "unverified"
      },
      {
        "label": "Backend Gateway",
        "value": "6 Microservices",
        "detail": "Location, Forecast, Air Quality, Lifestyle, Nowcast & Atmospheric Physics Engine",
        "evidenceStatus": "unverified"
      },
      {
        "label": "Test Verification",
        "value": "10/10 Passing",
        "detail": "Automated test suite validating psychrometrics, cache bounds & API resilience",
        "evidenceStatus": "unverified"
      }
    ],
    "architecturePatternName": "Dual-Mode React 18 Client + In-Browser DSA Layer + 6-Service Python API Gateway",
    "architectureSummary": "Client interactions hit the O(1) LRU Cache and Trie/KD-Tree first, routing misses through the token-bucket rate-limited Python Gateway or directly to open meteorological providers on static hosting.",
    "searchText": "aether — weather intelligence dashboard & python microservices aether weather app frontend polish · rest apis · in-browser dsa (lru, kd-tree, trie) · python gateway full-stack meteorological intelligence platform combining a 60 fps react 18 ui, in-browser o(1) lru cache & 2d kd-tree spatial indexing, validated psychrometric physics, and a 6-service python gateway. full-stack development deployed live demo · github pages full-stack development backend & microservices react 18 javascript es6+ rest apis data structures (lru / kd-tree / trie) python microservices open-meteo nwp & era5 responsive ux typical weather apps are shallow api wrappers that break on rate limits and lack scientific transparency. a dual-mode react 18 & python microservices platform powered by custom algorithmic data structures and validated atmospheric physics. custom o(1) lru cache + 2d kd-tree + prefixsum1d open-meteo nwp + ecmwf era5 reanalysis client-side dsa o(1) lru + kd-tree temporal coverage 1950 → +16 days backend gateway 6 microservices test verification 10/10 passing"
  },
  {
    "slug": "pothole-detection",
    "order": 9,
    "featured": false,
    "title": "Pothole Detection — YOLO11 Local Microservices Pipeline",
    "shortTitle": "Pothole Detection",
    "subtitle": "Python 3.11 · Ultralytics YOLO11 · 4 Local Microservices · Docker Compose",
    "tagline": "Modular YOLO11 pothole detection system composed of four local microservices (API gateway, inference, dataset validation, and queued model training) with strict dataset preparation guards.",
    "primaryDomain": "AI & Machine Learning",
    "domains": [
      "AI & Machine Learning",
      "Backend & Microservices"
    ],
    "tags": [
      "Python 3.11",
      "YOLO11",
      "Ultralytics",
      "FastAPI",
      "Docker Compose",
      "Computer Vision"
    ],
    "statusBadge": "Prototype · Microservices",
    "maturity": "Prototype",
    "lastUpdated": "2026-11-08",
    "accentColor": "cyan",
    "interactiveDemoType": "architecture-overview",
    "links": {
      "github": "https://github.com/drkanurag/Pothole_Detection_Project"
    },
    "heroMetrics": [
      {
        "label": "Model Family",
        "value": "YOLO11",
        "detail": "Ultralytics one-class pothole detection pipeline",
        "evidenceStatus": "documented",
        "evidenceUrl": "https://github.com/drkanurag/Pothole_Detection_Project#readme"
      },
      {
        "label": "Services",
        "value": "4 Services",
        "detail": "Gateway (:8000), Inference, Dataset (:8002), Training (:8003)",
        "evidenceStatus": "documented"
      }
    ],
    "architecturePatternName": "4-Service Local ML Microservices Architecture",
    "architectureSummary": "Separates dataset auditing, training orchestration, and inference behind a gateway.",
    "searchText": "pothole detection — yolo11 local microservices pipeline pothole detection python 3.11 · ultralytics yolo11 · 4 local microservices · docker compose modular yolo11 pothole detection system composed of four local microservices (api gateway, inference, dataset validation, and queued model training) with strict dataset preparation guards. ai & machine learning prototype prototype · microservices ai & machine learning backend & microservices python 3.11 yolo11 ultralytics fastapi docker compose computer vision bundling dataset prep, training jobs, and image inference into one script makes iteration fragile. four decoupled services separating dataset validation, queued cpu training, inference, and api gateway routing. ultralytics yolo11 separate dataset validation guard model family yolo11 services 4 services"
  },
  {
    "slug": "moviestars",
    "order": 10,
    "featured": false,
    "title": "MovieStars — Cinema Discovery & Bayesian Rating Web App",
    "shortTitle": "MovieStars",
    "subtitle": "Next.js 14 (App Router) · TypeScript · Tailwind CSS · Live on Vercel",
    "tagline": "Ad-free cinema discovery platform built with Next.js 14, TypeScript, and Tailwind CSS using Bayesian weighted ratings to avoid small-sample ranking distortions.",
    "primaryDomain": "Full-Stack Development",
    "domains": [
      "Full-Stack Development",
      "Data Engineering & Analytics"
    ],
    "tags": [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Bayesian Ratings",
      "Vercel"
    ],
    "statusBadge": "Live Web App",
    "maturity": "Deployed",
    "lastUpdated": "2026-10-31",
    "accentColor": "amber",
    "interactiveDemoType": "architecture-overview",
    "links": {
      "github": "https://github.com/drkanurag/MovieStars",
      "liveDemo": "https://movie-stars-kappa.vercel.app/"
    },
    "heroMetrics": [
      {
        "label": "Deployment",
        "value": "Live (Vercel)",
        "detail": "Accessible publicly at movie-stars-kappa.vercel.app",
        "evidenceStatus": "documented",
        "evidenceUrl": "https://movie-stars-kappa.vercel.app/"
      },
      {
        "label": "Ranking Formula",
        "value": "Bayesian",
        "detail": "Weights average scores by vote count to reduce small-sample bias",
        "evidenceStatus": "documented"
      }
    ],
    "architecturePatternName": "Next.js 14 App Router Web Application",
    "architectureSummary": "Typed React/Next.js frontend styled with Tailwind CSS and deployed on Vercel.",
    "searchText": "moviestars — cinema discovery & bayesian rating web app moviestars next.js 14 (app router) · typescript · tailwind css · live on vercel ad-free cinema discovery platform built with next.js 14, typescript, and tailwind css using bayesian weighted ratings to avoid small-sample ranking distortions. full-stack development deployed live web app full-stack development data engineering & analytics next.js 14 typescript tailwind css bayesian ratings vercel simple arithmetic rating averages let obscure titles with a handful of votes outrank widely reviewed films. clean next.js 14 cinema interface ranked with bayesian weighted averages. next.js 14 + typescript deployment live (vercel) ranking formula bayesian"
  },
  {
    "slug": "newsmag-intelligence",
    "order": 11,
    "featured": false,
    "title": "NewsMag — Fault-Isolated Real-Time News & Macro Intelligence Platform",
    "shortTitle": "NewsMag Intelligence",
    "subtitle": "Microservice News Engine · Sub-2ms Edge Cache · AI Executive Briefs & Audio Anchor",
    "tagline": "Real-time news and macro intelligence platform delivering 80% India coverage + 20% strictly filtered global macro news, 60-word executive briefs, live market pulse strip, and Web Speech audio briefings.",
    "primaryDomain": "Backend & Microservices",
    "domains": [
      "Backend & Microservices",
      "Full-Stack Development",
      "Data Engineering & Analytics"
    ],
    "tags": [
      "JavaScript ES6+",
      "Python Edge Server",
      "SSE Live Stream",
      "NLP Sentiment Lens",
      "Web Speech Synthesis",
      "Fault Isolation",
      "HTML5 / CSS3"
    ],
    "statusBadge": "< 2ms L1/L2 Cache · Live Wire",
    "maturity": "Deployed",
    "lastUpdated": "2026-10-30",
    "accentColor": "cyan",
    "interactiveDemoType": "architecture-overview",
    "links": {
      "github": "https://github.com/drkanurag/News_Application",
      "liveDemo": "https://news-application-rust.vercel.app/",
      "secondaryDemo": "https://raw.githack.com/drkanurag/News_Application/main/launch.html",
      "secondaryDemoLabel": "Instant Cloud Launch"
    },
    "heroMetrics": [
      {
        "label": "Editorial Mix",
        "value": "80% IN / 20% Global",
        "detail": "India national/tech/economy wires + macro global filter",
        "evidenceStatus": "unverified"
      },
      {
        "label": "Hydration Latency",
        "value": "< 2 ms Edge",
        "detail": "Instant L1/L2 cache hydration with 8s SSE live stream updates",
        "evidenceStatus": "unverified"
      }
    ],
    "architecturePatternName": "Fault-Isolated Wire Ingestion + L1/L2 Edge Cache",
    "architectureSummary": "Decouples per-publisher wire fetchers with circuit breakers so slow feeds never block instant L1/L2 UI hydration.",
    "searchText": "newsmag — fault-isolated real-time news & macro intelligence platform newsmag intelligence microservice news engine · sub-2ms edge cache · ai executive briefs & audio anchor real-time news and macro intelligence platform delivering 80% india coverage + 20% strictly filtered global macro news, 60-word executive briefs, live market pulse strip, and web speech audio briefings. backend & microservices deployed < 2ms l1/l2 cache · live wire backend & microservices full-stack development data engineering & analytics javascript es6+ python edge server sse live stream nlp sentiment lens web speech synthesis fault isolation html5 / css3 standard rss readers drown users in noisy foreign local news and fail when a single upstream publisher wire times out. a fault-isolated microservice news engine with an 80/20 india-macro filter, 3-bullet executive synthesizer, and hands-free audio briefing. rule-guided macro classifier + nlp summarizer editorial mix 80% in / 20% global hydration latency < 2 ms edge"
  },
  {
    "slug": "omniword-studio",
    "order": 12,
    "featured": false,
    "title": "OmniWord Studio — Enterprise Word 365 Processor, Super-Notepad & Kanban Suite",
    "shortTitle": "OmniWord Studio",
    "subtitle": "React 18 · Python 3.13 & Flask · SQLite3 · Pure-JS DOCX/PDF Engine · Pyodide WASM",
    "tagline": "All-in-one document engineering and productivity platform unifying a 6-tab Word 365 WYSIWYG processor, custom CRC32/PKZIP .DOCX exporter, Python/Markdown Super-Notepad, and Kanban/Pomodoro suite.",
    "primaryDomain": "Full-Stack Development",
    "domains": [
      "Full-Stack Development",
      "Backend & Microservices"
    ],
    "tags": [
      "React 18",
      "Python 3.13",
      "Flask",
      "SQLite3",
      "Pyodide WASM",
      "OpenXML (.DOCX)",
      "KaTeX / Mermaid / Chart.js"
    ],
    "statusBadge": "Full-Stack React + Python 3.13 + WASM",
    "maturity": "Deployed",
    "lastUpdated": "2026-10-25",
    "accentColor": "indigo",
    "interactiveDemoType": "architecture-overview",
    "links": {
      "github": "https://github.com/drkanurag/to-do-list",
      "secondaryDemo": "https://raw.githack.com/drkanurag/to-do-list/main/index.html",
      "secondaryDemoLabel": "Instant CDN Launch"
    },
    "heroMetrics": [
      {
        "label": "Export Formats",
        "value": "6 Formats",
        "detail": ".DOCX (OpenXML PKZIP), .DOC, .PDF, .MD, .HTML, .TXT",
        "evidenceStatus": "unverified"
      },
      {
        "label": "Workspaces",
        "value": "4-in-1 Suite",
        "detail": "Word 365 Ribbon, Developer Super-Notepad, Kanban Board & Bento Dashboard",
        "evidenceStatus": "unverified"
      }
    ],
    "architecturePatternName": "React 18 Fluent Workspace + Python Flask/SQLite3 + Pyodide WASM Fallback",
    "architectureSummary": "Synchronizes documents and Kanban state to SQLite3 when connected to `server.py`, or locally in browser storage with WASM Python execution.",
    "searchText": "omniword studio — enterprise word 365 processor, super-notepad & kanban suite omniword studio react 18 · python 3.13 & flask · sqlite3 · pure-js docx/pdf engine · pyodide wasm all-in-one document engineering and productivity platform unifying a 6-tab word 365 wysiwyg processor, custom crc32/pkzip .docx exporter, python/markdown super-notepad, and kanban/pomodoro suite. full-stack development deployed full-stack react + python 3.13 + wasm full-stack development backend & microservices react 18 python 3.13 flask sqlite3 pyodide wasm openxml (.docx) katex / mermaid / chart.js developers and analysts juggle separate tools for rich document authoring, code/math notes, and task management. a unified fluent 2 workspace with a pure-js pkzip openxml `.docx` generator, python/pyodide code runner, and sqlite3 backend. custom crc32 + pkzip openxml (.docx) generator export formats 6 formats workspaces 4-in-1 suite"
  },
  {
    "slug": "rigwise-pc-recommender",
    "order": 13,
    "featured": false,
    "title": "Rigwise — PC Part Recommender & Compatibility Engine",
    "shortTitle": "Rigwise PC Recommender",
    "subtitle": "Cloudflare Workers · Hardware Compatibility Rules · Budget Configurator",
    "tagline": "Interactive PC configurator, curated budget build recommender, and 16-category component shop enforcing CPU socket, DDR generation, form-factor, and PSU wattage compatibility.",
    "primaryDomain": "Full-Stack Development",
    "domains": [
      "Full-Stack Development",
      "Backend & Microservices"
    ],
    "tags": [
      "JavaScript ES6+",
      "Cloudflare Workers",
      "Compatibility Constraint Engine",
      "HTML5 / CSS3",
      "RESTful Services"
    ],
    "statusBadge": "Live Configurator + Modular Workers",
    "maturity": "Deployed",
    "lastUpdated": "2026-10-25",
    "accentColor": "emerald",
    "interactiveDemoType": "architecture-overview",
    "links": {
      "github": "https://github.com/drkanurag/PC_PART_RECOMMENDER",
      "liveDemo": "https://drkanurag.github.io/PC_PART_RECOMMENDER/"
    },
    "heroMetrics": [
      {
        "label": "Component Categories",
        "value": "16 Categories",
        "detail": "CPUs, GPUs, Motherboards, RAM, SSDs, PSUs, Cases, Coolers & Peripherals",
        "evidenceStatus": "unverified"
      },
      {
        "label": "Edge Services",
        "value": "3 Workers",
        "detail": "Modular Catalog, Recommendation & Live Retailer Price Cloudflare Workers",
        "evidenceStatus": "unverified"
      }
    ],
    "architecturePatternName": "Static Client + 3 Modular Cloudflare Workers",
    "architectureSummary": "Works standalone using the shared catalog module and optionally queries Cloudflare Workers for live Indian retailer offers.",
    "searchText": "rigwise — pc part recommender & compatibility engine rigwise pc recommender cloudflare workers · hardware compatibility rules · budget configurator interactive pc configurator, curated budget build recommender, and 16-category component shop enforcing cpu socket, ddr generation, form-factor, and psu wattage compatibility. full-stack development deployed live configurator + modular workers full-stack development backend & microservices javascript es6+ cloudflare workers compatibility constraint engine html5 / css3 restful services first-time pc builders frequently select incompatible cpu sockets, ram generations, or undersized power supplies. a constraint-checked custom pc builder paired with curated budget tiers and modular cloudflare worker microservices. client-side fallback + modular cloudflare workers component categories 16 categories edge services 3 workers"
  },
  {
    "slug": "resucraft-pro",
    "order": 14,
    "featured": false,
    "title": "ResuCraft Pro — Interactive ATS Resume Builder",
    "shortTitle": "ResuCraft Pro",
    "subtitle": "Frontend Engineering · Live Document Preview · Print/PDF Styling",
    "tagline": "Interactive browser-based resume builder with live two-pane editing, structured section management, and clean print-to-PDF formatting.",
    "primaryDomain": "Full-Stack Development",
    "domains": [
      "Full-Stack Development"
    ],
    "tags": [
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
      "DOM State Management",
      "Print CSS"
    ],
    "statusBadge": "Live Web App",
    "maturity": "Deployed",
    "lastUpdated": "2026-10-10",
    "accentColor": "amber",
    "interactiveDemoType": "architecture-overview",
    "links": {
      "github": "https://github.com/drkanurag/ResumeBuilder",
      "liveDemo": "https://drkanurag.github.io/ResumeBuilder/"
    },
    "heroMetrics": [
      {
        "label": "Preview Latency",
        "value": "0 ms Instant",
        "detail": "Real-time reactive DOM synchronization",
        "evidenceStatus": "unverified"
      }
    ],
    "architecturePatternName": "Client-Side Reactive State to Print-Media Renderer",
    "architectureSummary": "Maps form state directly to print-optimized semantic HTML.",
    "searchText": "resucraft pro — interactive ats resume builder resucraft pro frontend engineering · live document preview · print/pdf styling interactive browser-based resume builder with live two-pane editing, structured section management, and clean print-to-pdf formatting. full-stack development deployed live web app full-stack development javascript es6+ html5 css3 dom state management print css formatting clean, ats-friendly single-page resumes in word processors is tedious and error-prone. a reactive client-side resume builder with structured form inputs and print-calibrated css. vanilla js + print media queries preview latency 0 ms instant"
  },
  {
    "slug": "charge-canvas",
    "order": 15,
    "featured": false,
    "title": "VOLTHERE (Charge Canvas) — Native Android Charging Dashboard",
    "shortTitle": "Charge Canvas",
    "subtitle": "Kotlin · Native Android · BatteryManager Telemetry · Device-Local",
    "tagline": "Deliberately device-local Kotlin Android charging dashboard reading live voltage, current, battery-side power, and a locally learned time-to-full estimate with zero network permissions.",
    "primaryDomain": "Android & Desktop",
    "domains": [
      "Android & Desktop"
    ],
    "tags": [
      "Kotlin",
      "Android",
      "BatteryManager",
      "Local-First"
    ],
    "statusBadge": "Native Android App",
    "maturity": "Prototype",
    "lastUpdated": "2026-11-27",
    "accentColor": "emerald",
    "interactiveDemoType": "architecture-overview",
    "links": {
      "github": "https://github.com/drkanurag/VOLTHERE"
    },
    "heroMetrics": [
      {
        "label": "Privacy Model",
        "value": "Offline-Only",
        "detail": "Zero account, server, or network permissions",
        "evidenceStatus": "documented",
        "evidenceUrl": "https://github.com/drkanurag/VOLTHERE#readme"
      },
      {
        "label": "Target OS",
        "value": "Android 8.0+",
        "detail": "Built with Kotlin in Android Studio",
        "evidenceStatus": "documented"
      }
    ],
    "architecturePatternName": "Single-Device Android Sensor App",
    "architectureSummary": "Direct local integration with Android BatteryManager and notifications fallback.",
    "searchText": "volthere (charge canvas) — native android charging dashboard charge canvas kotlin · native android · batterymanager telemetry · device-local deliberately device-local kotlin android charging dashboard reading live voltage, current, battery-side power, and a locally learned time-to-full estimate with zero network permissions. android & desktop prototype native android app android & desktop kotlin android batterymanager local-first charging utilities often demand unnecessary network access or hide hardware-level telemetry limitations. a privacy-first kotlin charging dashboard with honest platform boundaries. kotlin + zero network permissions privacy model offline-only target os android 8.0+"
  },
  {
    "slug": "speedometer",
    "order": 16,
    "featured": false,
    "title": "Speedometer — Windows 11 Network & System Monitor",
    "shortTitle": "Speedometer",
    "subtitle": "Python · Windows Network Adapter Counters · Portable EXE & Installer",
    "tagline": "Lightweight TrafficMonitor-inspired Windows 11 taskbar strip displaying real-time upload/download throughput from native adapter counters alongside CPU and memory utilization.",
    "primaryDomain": "Android & Desktop",
    "domains": [
      "Android & Desktop"
    ],
    "tags": [
      "Python",
      "Windows 11",
      "System Monitor",
      "GitHub Releases"
    ],
    "statusBadge": "Windows Release Available",
    "maturity": "Deployed",
    "lastUpdated": "2026-11-27",
    "accentColor": "cyan",
    "interactiveDemoType": "architecture-overview",
    "links": {
      "github": "https://github.com/drkanurag/SPEEDOMETER",
      "liveDemo": "https://github.com/drkanurag/SPEEDOMETER/releases",
      "secondaryDemoLabel": "GitHub Releases"
    },
    "heroMetrics": [
      {
        "label": "Packaging",
        "value": "EXE + Setup",
        "detail": "Standalone Speedometer.exe & Speedometer-Setup.exe installer",
        "evidenceStatus": "documented",
        "evidenceUrl": "https://github.com/drkanurag/SPEEDOMETER/releases"
      },
      {
        "label": "Measurement Source",
        "value": "OS Counters",
        "detail": "Reads Windows network adapter counters — not synthetic speed tests",
        "evidenceStatus": "documented"
      }
    ],
    "architecturePatternName": "Standalone Packaged Desktop Utility",
    "architectureSummary": "Polls native Windows adapter counters and renders a compact always-accessible overlay.",
    "searchText": "speedometer — windows 11 network & system monitor speedometer python · windows network adapter counters · portable exe & installer lightweight trafficmonitor-inspired windows 11 taskbar strip displaying real-time upload/download throughput from native adapter counters alongside cpu and memory utilization. android & desktop deployed windows release available android & desktop python windows 11 system monitor github releases synthetic browser speed tests waste bandwidth and do not show continuous live adapter usage. a packaged windows 11 taskbar utility reading real os network counters. native adapter counters packaging exe + setup measurement source os counters"
  },
  {
    "slug": "zdownloader",
    "order": 17,
    "featured": false,
    "title": "Zdownloader — Media Downloader Utility & Web Interface",
    "shortTitle": "Zdownloader",
    "subtitle": "Python · Web UI · Local Engine + Vercel Hosted Companion",
    "tagline": "Media downloader utility featuring a local Python engine (`127.0.0.1:8765`) for full line speed alongside a hosted Vercel web interface and GitHub Actions CI.",
    "primaryDomain": "Android & Desktop",
    "domains": [
      "Android & Desktop",
      "Backend & Microservices"
    ],
    "tags": [
      "Python",
      "Web App",
      "GitHub Actions",
      "Vercel"
    ],
    "statusBadge": "Live Web App · CI Active",
    "maturity": "Deployed",
    "lastUpdated": "2026-11-02",
    "accentColor": "violet",
    "interactiveDemoType": "architecture-overview",
    "links": {
      "github": "https://github.com/drkanurag/Zdownloader",
      "liveDemo": "https://zdownloader-rho.vercel.app/"
    },
    "heroMetrics": [
      {
        "label": "Hosted Companion",
        "value": "Live (Vercel)",
        "detail": "zdownloader-rho.vercel.app reachable (HTTP 200)",
        "evidenceStatus": "measured",
        "evidenceUrl": "https://zdownloader-rho.vercel.app/",
        "measuredAt": "2026-12-21",
        "methodology": "Direct HTTP HEAD check returning status 200 on 2026-12-21 (verifies reachability only, not full runtime correctness)."
      },
      {
        "label": "Local Mode",
        "value": "127.0.0.1:8765",
        "detail": "Run locally via start.py or run_zdownloader.bat",
        "evidenceStatus": "documented"
      }
    ],
    "architecturePatternName": "Hybrid Local Engine + Cloud Companion UI",
    "architectureSummary": "Uses local execution for direct download speed and Vercel for lightweight cloud access.",
    "searchText": "zdownloader — media downloader utility & web interface zdownloader python · web ui · local engine + vercel hosted companion media downloader utility featuring a local python engine (`127.0.0.1:8765`) for full line speed alongside a hosted vercel web interface and github actions ci. android & desktop deployed live web app · ci active android & desktop backend & microservices python web app github actions vercel browser-only download tools hit cors and serverless timeout limits for large media files. python local downloader engine paired with a hosted web ui on vercel. local python engine hosted companion live (vercel) local mode 127.0.0.1:8765"
  },
  {
    "slug": "juixer-archive",
    "order": 18,
    "featured": false,
    "title": "JUIXER & Frontend Web Foundations Archive",
    "shortTitle": "JUIXER · Spotify · Shoe UI",
    "subtitle": "Early Frontend Foundations · Responsive Layouts · Mood & Season Recommender",
    "tagline": "Early undergraduate web development projects including JUIXER (mood & season beverage recommender), Spotify UI Clone, and responsive event/product showcases.",
    "primaryDomain": "Full-Stack Development",
    "domains": [
      "Full-Stack Development"
    ],
    "tags": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "UI Foundations"
    ],
    "statusBadge": "Archived · Source Unavailable",
    "maturity": "Archive",
    "lastUpdated": "2023-01-01",
    "accentColor": "violet",
    "interactiveDemoType": "architecture-overview",
    "links": {},
    "heroMetrics": [
      {
        "label": "Repositories",
        "value": "3 Archive Projects",
        "detail": "juixer, Spotify-Clone, shoe-website",
        "evidenceStatus": "unverified"
      }
    ],
    "architecturePatternName": "Static Multi-Page & DOM Event Architecture",
    "architectureSummary": "Pure HTML5, CSS3 Flexbox/Grid, and modular vanilla JavaScript event handlers.",
    "searchText": "juixer & frontend web foundations archive juixer · spotify · shoe ui early frontend foundations · responsive layouts · mood & season recommender early undergraduate web development projects including juixer (mood & season beverage recommender), spotify ui clone, and responsive event/product showcases. full-stack development archive archived · source unavailable full-stack development html5 css3 javascript responsive design ui foundations building core fluency in semantic html, responsive css layouts, and interactive dom manipulation. a collection of foundational web interfaces demonstrating progressive mastery of frontend fundamentals. semantic html5 & css3 grid/flexbox repositories 3 archive projects"
  }
];
