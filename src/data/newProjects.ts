import type { Project } from '../types/portfolio';

export const NEW_PROJECTS: readonly Project[] = [
  {
    slug: 'drishya-ai-labs',
    order: 1,
    featured: true,
    featuredRank: '01',
    title: 'Drishya Plant Intelligence — Industrial Alarm & Shift Evidence Workspace',
    shortTitle: 'Drishya Plant Intelligence',
    subtitle: 'Alarm Aggregation · PostgreSQL Least-Privilege Roles · Docker Compose v2 · Simulation / Review',
    tagline:
      'Development and simulation-labeled alarm intelligence workspace that groups recurring plant alarm activations by tag and console so shift teams can inspect affected assets and keep acknowledgements inside the app — with no external plant connection or write path.',
    primaryDomain: 'AI & Machine Learning',
    domains: ['AI & Machine Learning', 'Data Engineering & Analytics', 'Backend & Microservices'],
    tags: ['Python', 'PostgreSQL', 'Alembic', 'Docker Compose', 'RBAC', 'FastAPI', 'Simulation'],
    statusBadge: 'Simulation / Review Branch',
    maturity: 'Simulation / Review',
    lastUpdated: '2026-12-19',
    personalContribution:
      'Designed the alarm-grouping workspace, PostgreSQL role separation (migration owner vs. restricted NOSUPERUSER NOBYPASSRLS runtime role), Alembic migrations, and Docker Compose bootstrap flow.',
    accentColor: 'cyan',
    interactiveDemoType: 'drishya-alarm-lab',
    links: {
      github: 'https://github.com/drkanurag/DrishyaAILabs',
      githubLabel: 'View GitHub Repository',
    },
    heroMetrics: [
      {
        label: 'Plant Write Path',
        value: 'Read-Only',
        detail: 'No external plant connected; acknowledgements stay inside the app',
        verified: false,
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/DrishyaAILabs#readme',
      },
      {
        label: 'DB Runtime Role',
        value: 'Least-Privilege',
        detail: 'Runtime uses drishya_app (NOSUPERUSER, NOBYPASSRLS)',
        verified: false,
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/DrishyaAILabs#readme',
      },
      {
        label: 'Chattering Model',
        value: 'Disabled',
        detail: 'Explicitly disabled after failing evaluation',
        verified: false,
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/DrishyaAILabs#readme',
      },
      {
        label: 'Environment Status',
        value: 'Simulation',
        detail: 'Review branch for development and explicitly labelled simulation',
        verified: false,
        evidenceStatus: 'simulated',
        evidenceUrl: 'https://github.com/drkanurag/DrishyaAILabs#readme',
      },
    ],
    caseStudy: {
      personalContribution:
        'Built the repository, Docker Compose v2 local deployment, PostgreSQL privilege separation, Alembic schema migration runner, and alarm-grouping shift workflow.',
      problem: {
        headline: 'Raw alarm row counts hide recurring equipment issues during shift handovers.',
        context:
          'When a small operations team receives bursts of alarm activations, inspecting raw row lists makes it difficult to spot which tags and consoles are repeatedly triggering.',
        painPoints: [
          'Flat alarm logs obscure recurring tag/console bursts.',
          'Operational tools must avoid accidental write paths to live industrial systems.',
          'Models that fail offline evaluation should not be deployed silently as active alerts.',
        ],
      },
      solution: {
        headline: 'A simulation-first alarm workspace with strict database privilege separation and honest ML gating.',
        summary:
          'Drishya groups activations by tag and console, highlights affected assets, and records shift acknowledgements strictly within the application. No external plant is connected, and the chattering classifier is disabled after failing evaluation.',
        keyCapabilities: [
          'Groups alarm activations by tag and console to surface recurring equipment patterns.',
          'Runs database migrations via a separate owner role (`drishya`) and serves the API exclusively via a restricted role (`drishya_app` with NOSUPERUSER NOBYPASSRLS).',
          'Keeps recommendations and acknowledgements strictly app-internal with zero plant write path.',
          'Discloses review/simulation status and disables the chattering classifier pending better evaluation results.',
        ],
      },
      architecture: {
        patternName: 'Docker Compose v2 · One-Shot Migration + Restricted Runtime API',
        summary:
          'Separates schema ownership from runtime API execution inside a reproducible local stack.',
        nodes: [
          { id: 'dr-ui', label: 'Operator Workspace UI', sublabel: 'Localhost:3000 · Tag/Console Grouping', layer: 'client' },
          { id: 'dr-api', label: 'Backend API', sublabel: 'Uses restricted drishya_app role', layer: 'service', portOrTech: 'Python · Bootstrap CLI' },
          { id: 'dr-mig', label: 'One-Shot Migrate', sublabel: 'Alembic migrations + role setup', layer: 'service', portOrTech: 'Alembic' },
          { id: 'dr-db', label: 'PostgreSQL', sublabel: 'Persistent volume · No plant write path', layer: 'data', portOrTech: 'PostgreSQL' },
        ],
        flows: [
          {
            step: '01',
            from: 'One-Shot Migrate',
            to: 'PostgreSQL',
            protocol: 'MIGRATION_DATABASE_URL',
            description: 'Runs Alembic migrations and provisions restricted runtime role `drishya_app`.',
          },
          {
            step: '02',
            from: 'Backend API',
            to: 'PostgreSQL',
            protocol: 'DATABASE_URL (drishya_app)',
            description: 'Serves alarm queries and stores internal acknowledgements with least-privilege permissions.',
          },
        ],
      },
      technologyDecisions: [
        {
          technology: 'Split DB Roles (Owner vs. Runtime)',
          category: 'Database Security',
          rationale: 'Prevents the running API container from altering schemas or bypassing Row-Level Security.',
        },
        {
          technology: 'Disabled Chattering Classifier',
          category: 'ML Governance',
          rationale: 'Rather than shipping a low-quality classifier, the failing model is gated off and disclosed openly.',
        },
        {
          technology: 'Docker Compose v2 + One-Shot Migrate',
          category: 'Orchestration',
          rationale: 'Ensures deterministic startup order and clean secret injection via local `.env` files.',
        },
      ],
      engineeringChallenges: [
        {
          title: 'Honest Model Evaluation Gating',
          symptomOrConstraint: 'The initial chattering classifier did not meet evaluation criteria.',
          engineeringSolution: 'Disabled the classifier in runtime behavior and documented its status clearly in the README and implementation report.',
          outcome: 'Avoids presenting unreliable predictions as production-ready diagnostics.',
        },
        {
          title: 'Safe Default Data Boundaries',
          symptomOrConstraint: 'Industrial software prototypes must never imply live control or write access.',
          engineeringSolution: 'Isolated acknowledgements inside the app database and enforced an empty initial workspace until explicit event ingestion.',
          outcome: 'Clear, safe review environment for development and simulation.',
        },
      ],
      results: {
        summary:
          'Active development and review-branch system demonstrating security-first PostgreSQL role separation, clean Alembic migrations, and transparent ML gating. No live plant benchmarks are claimed.',
        metrics: [
          {
            label: 'Deployment Status',
            value: 'Simulation / Review',
            detail: 'Explicitly labelled development branch; no external plant connected',
            evidenceStatus: 'simulated',
          },
          {
            label: 'Chattering Classifier',
            value: 'Disabled',
            detail: 'Failed evaluation; kept off until retrained and validated',
            evidenceStatus: 'documented',
          },
          {
            label: 'Database Security Model',
            value: 'NOSUPERUSER / NOBYPASSRLS',
            detail: 'Restricted drishya_app runtime role provisioned during migration',
            evidenceStatus: 'documented',
          },
        ],
      },
      testingAndValidation: [
        'Local Docker Compose configuration validation (`docker compose config --quiet`).',
        'One-shot Alembic migration verification and manual bootstrap workflow.',
        'Chattering classifier evaluation performed; model disabled due to failing benchmark.',
      ],
      limitationsAndNextSteps: {
        limitations: [
          'Development and simulation review branch — not connected to any live industrial plant.',
          'Chattering classifier failed its evaluation and is disabled.',
          'An empty site contains no events until sample or ingested data is loaded.',
        ],
        roadmap: [
          {
            feature: 'Least-privilege role split & Alembic one-shot migrations',
            status: 'Implemented',
            notes: 'Documented in repository README and DATABASE.md.',
          },
          {
            feature: 'Retrain and re-evaluate chattering classifier',
            status: 'Planned Next Step',
            notes: 'Keep disabled until evaluation thresholds are reproducibly met.',
          },
        ],
      },
    },
  },
  {
    slug: 'india-weather-pipeline',
    order: 3,
    featured: true,
    featuredRank: '03',
    title: 'India Weather & Air Quality Intelligence Pipeline',
    shortTitle: 'India Weather Pipeline',
    subtitle: 'Apache Airflow 2.9 · Open-Meteo API · PostgreSQL 15 · Metabase · Next.js + FastAPI',
    tagline:
      'End-to-end daily batch and 15-minute micro-batch environmental data pipeline covering eight Indian cities with Apache Airflow DAGs, PostgreSQL 15 storage, CSV snapshots, read-only Metabase BI dashboards, and a Next.js + FastAPI web platform.',
    primaryDomain: 'Data Engineering & Analytics',
    domains: ['Data Engineering & Analytics', 'Backend & Microservices', 'Full-Stack Development'],
    tags: ['Apache Airflow', 'PostgreSQL 15', 'Open-Meteo API', 'Metabase', 'FastAPI', 'Next.js', 'Docker Compose'],
    statusBadge: 'Deployed UI · Docker Pipeline',
    maturity: 'Deployed',
    lastUpdated: '2026-12-11',
    personalContribution:
      'Built the Airflow batch/micro-batch DAGs, PostgreSQL schema and read-only Metabase role provisioning, CSV snapshot pipeline, FastAPI read-only API, and Next.js web frontend.',
    accentColor: 'emerald',
    interactiveDemoType: 'architecture-overview',
    links: {
      github: 'https://github.com/drkanurag/India-Weather-Air-Quality-Pipeline',
      liveDemo: 'https://india-weather-air-quality-pipeline.vercel.app/',
    },
    heroMetrics: [
      {
        label: 'City Coverage',
        value: '8 Cities',
        detail: 'Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/India-Weather-Air-Quality-Pipeline#readme',
      },
      {
        label: 'Orchestration Cadence',
        value: 'Daily + 15m',
        detail: 'weather_master_pipeline_dag (batch) & weather_live_dag (micro-batch)',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/India-Weather-Air-Quality-Pipeline#readme',
      },
      {
        label: 'DB Access Pattern',
        value: 'Read-Only BI',
        detail: 'Metabase and FastAPI read via dedicated metabase_ro account',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/India-Weather-Air-Quality-Pipeline#readme',
      },
      {
        label: 'Web Interface',
        value: 'Live on Vercel',
        detail: 'Next.js web UI backed by FastAPI + Recharts + Leaflet',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://india-weather-air-quality-pipeline.vercel.app/',
      },
    ],
    caseStudy: {
      personalContribution:
        'Implemented the full Docker Compose data engineering stack: Airflow DAGs, PostgreSQL storage, CSV snapshot export, idempotent Metabase provisioning, FastAPI service, and Next.js dashboard.',
      problem: {
        headline: 'Monitoring weather and air quality across major Indian cities requires both scheduled historical batching and near-real-time micro-batches.',
        context:
          'Environmental dashboards often rely solely on ad-hoc client fetches, losing historical snapshots, reproducible ingestion schedules, and read-only BI governance.',
        painPoints: [
          'Client-only weather widgets do not persist historical air-quality time series.',
          'BI tools should not connect with database superuser credentials.',
          'Local analytics stacks must remain reproducible across Windows and Linux hosts.',
        ],
      },
      solution: {
        headline: 'Dual-cadence Airflow ETL feeding PostgreSQL 15, CSV archives, Metabase dashboards, and a Next.js + FastAPI platform.',
        summary:
          'Ingests live and daily weather and air-quality series from Open-Meteo APIs for eight Indian metros using two Apache Airflow 2.9.2 DAGs (`weather_master_pipeline_dag` and `weather_live_dag`), persisting to PostgreSQL 15 and CSV snapshots, and serving read-only analytics via `metabase_ro` to both Metabase and FastAPI.',
        keyCapabilities: [
          'Daily batch + 15-minute micro-batch Apache Airflow 2.9.2 orchestration.',
          'Covers 8 Indian cities: Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Pune, and Ahmedabad.',
          'Idempotent Metabase provisioning (`metabase-provision` profile) in `Asia/Kolkata` timezone.',
          'Multi-page Next.js + Tailwind + Recharts + Leaflet web UI backed by FastAPI OpenAPI docs.',
        ],
      },
      architecture: {
        patternName: 'Batch + Micro-Batch ELT with Read-Only Analytics Layer',
        summary: 'Separates Airflow ingestion writes from Metabase/FastAPI reads using a dedicated PostgreSQL read-only account.',
        nodes: [
          { id: 'iw-src', label: 'Open-Meteo APIs', sublabel: 'Weather & Air Quality feeds (8 cities)', layer: 'external' },
          { id: 'iw-af', label: 'Apache Airflow 2.9.2', sublabel: 'Daily batch + 15-min micro-batch DAGs', layer: 'service', portOrTech: 'Port 8081' },
          { id: 'iw-db', label: 'PostgreSQL 15 + CSV', sublabel: 'Time-series warehouse + snapshots', layer: 'data' },
          { id: 'iw-bi', label: 'Metabase & FastAPI', sublabel: 'Read-only metabase_ro account + Next.js UI', layer: 'client', portOrTech: 'Ports 3000 / 3001 / 8000' },
        ],
        flows: [
          {
            step: '01',
            from: 'Open-Meteo APIs',
            to: 'Apache Airflow 2.9.2',
            protocol: 'HTTP JSON',
            description: 'Pulls weather and AQI metrics for 8 metros on daily and 15-minute schedules.',
          },
          {
            step: '02',
            from: 'Apache Airflow 2.9.2',
            to: 'PostgreSQL 15 + CSV',
            protocol: 'SQL Upsert + File Export',
            description: 'Stores structured records in PostgreSQL and writes CSV snapshots.',
          },
          {
            step: '03',
            from: 'PostgreSQL 15 + CSV',
            to: 'Metabase & FastAPI',
            protocol: 'Read-Only metabase_ro',
            description: 'Powers BI dashboards and the web platform without write access.',
          },
        ],
      },
      technologyDecisions: [
        {
          technology: 'Apache Airflow 2.9.2',
          category: 'Orchestration',
          rationale: 'Explicit scheduling, retries, and separate DAGs for daily batch and 15-minute micro-batch ingestion.',
        },
        {
          technology: 'Read-only metabase_ro DB Role',
          category: 'Security',
          rationale: 'Isolates dashboard and API queries from table mutation privileges.',
        },
        {
          technology: 'Metabase + Next.js/FastAPI',
          category: 'Consumption Layer',
          rationale: 'Pairs self-service BI reporting with a tailored interactive web experience.',
        },
      ],
      engineeringChallenges: [
        {
          title: 'Reproducible Metabase Provisioning Without Data Loss',
          symptomOrConstraint: 'Re-running Docker Compose stacks can lose manually configured dashboards.',
          engineeringSolution: 'Added an idempotent `--profile provision run --rm metabase-provision` step targeting `Asia/Kolkata` timezone.',
          outcome: 'Dashboards can be restored cleanly across fresh environments.',
        },
        {
          title: 'Cross-Platform Airflow Volume Permissions',
          symptomOrConstraint: 'Linux containers require UID 50000 ownership on mounted logs and data folders.',
          engineeringSolution: 'Documented explicit PowerShell and POSIX setup paths including Fernet key generation.',
          outcome: 'Predictable local startup across Windows and Linux/macOS.',
        },
      ],
      results: {
        summary:
          'Complete Dockerized data engineering pipeline with a live Vercel-hosted web interface. No unverified throughput SLAs are claimed.',
        metrics: [
          { label: 'Cities Monitored', value: '8 Indian Metros', detail: 'Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad', evidenceStatus: 'documented' },
          { label: 'DAG Schedules', value: 'Daily + 15 min', detail: 'weather_master_pipeline_dag & weather_live_dag', evidenceStatus: 'documented' },
          { label: 'Analytics Account', value: 'metabase_ro', detail: 'Read-only PostgreSQL access for BI & API', evidenceStatus: 'documented' },
        ],
      },
      limitationsAndNextSteps: {
        limitations: [
          'Full Airflow + PostgreSQL + Metabase stack runs locally via Docker Compose rather than an always-on paid cloud cluster.',
          'Vercel live deployment showcases the web frontend separately from the local Docker orchestration stack.',
        ],
        roadmap: [
          { feature: 'Airflow DAGs, PostgreSQL 15, CSV snapshots & Metabase provisioning', status: 'Implemented', notes: 'Available in weather-pipeline-simple/.' },
          { feature: 'Hosted scheduled ingestion with cloud object storage', status: 'Planned Next Step', notes: 'Optional migration path beyond local Docker Compose.' },
        ],
      },
    },
  },
  {
    slug: 'mobiquenza',
    order: 5,
    featured: true,
    featuredRank: '05',
    title: 'MOBIQUENZA — India Smartphone Discovery Microservices Platform',
    shortTitle: 'MOBIQUENZA',
    subtitle: 'React + Vite · Fastify API Gateway · 3 PostgreSQL Microservices · Full-Text Search',
    tagline:
      'India-focused smartphone discovery platform for 2022+ models featuring a React + Vite frontend served by Nginx, a single Fastify API gateway, and three database-isolated Fastify/PostgreSQL microservices (Catalog, Identity, Offers) with GIN full-text search.',
    primaryDomain: 'Backend & Microservices',
    domains: ['Backend & Microservices', 'Full-Stack Development', 'Data Engineering & Analytics'],
    tags: ['React', 'Vite', 'TypeScript', 'Fastify', 'PostgreSQL', 'GIN Full-Text Search', 'Nginx'],
    statusBadge: 'Active Microservices Repo',
    maturity: 'Active Development',
    lastUpdated: '2026-12-12',
    personalContribution:
      'Architected the 4-service Fastify topology, per-service PostgreSQL schemas, SHA-256 idempotent CSV catalog importer, GIN full-text search indexing, and React + Vite storefront.',
    accentColor: 'indigo',
    interactiveDemoType: 'architecture-overview',
    links: {
      github: 'https://github.com/drkanurag/MOBIQUENZA',
    },
    heroMetrics: [
      {
        label: 'Catalog Entries',
        value: '1,330 Phones',
        detail: 'Bundled CSV source exports (2022+ smartphones)',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/MOBIQUENZA#readme',
      },
      {
        label: 'Specification Rows',
        value: '63,807 Rows',
        detail: 'Normalized source-linked specifications imported transactionally',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/MOBIQUENZA#readme',
      },
      {
        label: 'Service Topology',
        value: 'Gateway + 3',
        detail: 'Fastify gateway → Catalog, Identity, and Offers services',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/MOBIQUENZA#readme',
      },
      {
        label: 'Search Indexing',
        value: 'B-Tree + GIN',
        detail: 'Generated full-text document across product & spec fields',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/MOBIQUENZA#readme',
      },
    ],
    caseStudy: {
      personalContribution:
        'Built the React/Vite UI, Fastify gateway, Catalog/Identity/Offers services, transactional CSV import with SHA-256 idempotency, and fixed retailer host allowlist.',
      problem: {
        headline: 'Comparing thousands of smartphone specifications across India launches is noisy when data is flat and unindexed.',
        context:
          'Smartphones released from 2022 onward carry dozens of structured attributes per model. Discovery apps need clean search, launch-review gating, accessory category relationships, and safe outbound retailer links.',
        painPoints: [
          'Unnormalized specs make cross-attribute search slow and brittle.',
          'Retailer redirect generators require strict host allowlisting to avoid open-redirect bugs.',
          'Re-importing large source exports on startup should be idempotent.',
        ],
      },
      solution: {
        headline: 'Database-per-service Fastify microservices with GIN full-text search and checksum-guarded ingestion.',
        summary:
          'Routes browser traffic from React + Vite (Nginx) through a single Fastify API gateway into three isolated Fastify + PostgreSQL services: Catalog (phones, specs, launch review candidates, accessory categories), Identity (scrypt-hashed users and slug-based favorites), and Offers (host-allowlisted retailer search links and click logs).',
        keyCapabilities: [
          'GIN-indexed generated full-text search across product and specification fields; B-tree indexes on brand and year.',
          'SHA-256 checksum check prevents re-importing unchanged 63,807-row specification datasets on restart.',
          '275 launch-review candidates held outside the public catalog until India launch verification.',
          'Identity favorites store phone slugs without cross-service foreign keys; passwords use salted scrypt hashing.',
          'Offers service builds retailer links from a fixed host allowlist.',
        ],
      },
      architecture: {
        patternName: 'API Gateway + 3 Database-Isolated Fastify Microservices',
        summary: 'Gateway is the sole API entry point; each domain service owns its own PostgreSQL database.',
        nodes: [
          { id: 'mq-web', label: 'Web App (React + Vite)', sublabel: 'Served by Nginx', layer: 'client' },
          { id: 'mq-gw', label: 'API Gateway (Fastify)', sublabel: 'Single API entry point', layer: 'gateway' },
          { id: 'mq-cat', label: 'Catalog Service', sublabel: 'Fastify + PostgreSQL (GIN + B-tree)', layer: 'service' },
          { id: 'mq-id', label: 'Identity & Offers Services', sublabel: 'Users/favorites + allowlisted retailer links', layer: 'service' },
        ],
        flows: [
          {
            step: '01',
            from: 'Web App (React + Vite)',
            to: 'API Gateway (Fastify)',
            protocol: 'HTTP REST',
            description: 'All browser search, auth, favorite, and offer requests traverse one gateway.',
          },
          {
            step: '02',
            from: 'API Gateway (Fastify)',
            to: 'Catalog Service',
            protocol: 'HTTP REST',
            description: 'Serves full-text phone search, specs, launch-review gating, and accessory category links.',
          },
        ],
      },
      technologyDecisions: [
        {
          technology: 'PostgreSQL Generated GIN Full-Text Index',
          category: 'Search',
          rationale: 'Eliminates an extra search cluster while supporting fast keyword queries across 63,807 specification rows.',
        },
        {
          technology: 'SHA-256 Checksum Import Guard',
          category: 'Ingestion',
          rationale: 'Makes transactional CSV startup imports idempotent and avoids wasted startup work.',
        },
        {
          technology: 'Fixed Retailer Host Allowlist',
          category: 'Security',
          rationale: 'Prevents arbitrary outbound redirects from user-controlled parameters.',
        },
      ],
      engineeringChallenges: [
        {
          title: 'Avoiding Cross-Service Foreign Key Coupling',
          symptomOrConstraint: 'User favorites reference phones stored in a separate Catalog database.',
          engineeringSolution: 'Stored stable phone slugs in the Identity service instead of cross-database foreign keys.',
          outcome: 'Preserves independent database boundaries across services.',
        },
        {
          title: 'Honest Accessory Fitment Labelling',
          symptomOrConstraint: 'Category links between phones and accessories are not verified physical fitment proofs.',
          engineeringSolution: 'Explicitly documented `phone_accessories` as suggested accessory categories rather than guaranteed fitment.',
          outcome: 'Transparent product claims matching underlying source data.',
        },
      ],
      results: {
        summary:
          'Structured full-stack microservices repository with 1,330 catalog entries and 63,807 specification rows from bundled source exports.',
        metrics: [
          { label: 'Catalog Entries', value: '1,330', detail: 'Smartphones catalogued from 2022 onward', evidenceStatus: 'documented' },
          { label: 'Launch Review Queue', value: '275', detail: 'Held out pending India launch review', evidenceStatus: 'documented' },
          { label: 'Spec Rows', value: '63,807', detail: 'Transactionally imported from CSV exports', evidenceStatus: 'documented' },
        ],
      },
      limitationsAndNextSteps: {
        limitations: [
          'Retailer links open India search results rather than guaranteed live product listings.',
          'Accessory category associations are suggestions, not verified physical fitment.',
        ],
        roadmap: [
          { feature: 'Fastify gateway, 3 isolated PostgreSQL services, GIN search', status: 'Implemented', notes: 'Complete in MOBIQUENZA repo.' },
          { feature: 'Public cloud deployment & live pricing connectors', status: 'Planned Next Step', notes: 'Currently structured for local/containerized execution.' },
        ],
      },
    },
  },
  {
    slug: 'pothole-detection',
    order: 9,
    featured: false,
    title: 'Pothole Detection — YOLO11 Local Microservices Pipeline',
    shortTitle: 'Pothole Detection',
    subtitle: 'Python 3.11 · Ultralytics YOLO11 · 4 Local Microservices · Docker Compose',
    tagline:
      'Modular YOLO11 pothole detection system composed of four local microservices (API gateway, inference, dataset validation, and queued model training) with strict dataset preparation guards.',
    primaryDomain: 'AI & Machine Learning',
    domains: ['AI & Machine Learning', 'Backend & Microservices'],
    tags: ['Python 3.11', 'YOLO11', 'Ultralytics', 'FastAPI', 'Docker Compose', 'Computer Vision'],
    statusBadge: 'Prototype · Microservices',
    maturity: 'Prototype',
    lastUpdated: '2026-11-08',
    accentColor: 'cyan',
    interactiveDemoType: 'architecture-overview',
    links: {
      github: 'https://github.com/drkanurag/Pothole_Detection_Project',
    },
    heroMetrics: [
      {
        label: 'Model Family',
        value: 'YOLO11',
        detail: 'Ultralytics one-class pothole detection pipeline',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/Pothole_Detection_Project#readme',
      },
      {
        label: 'Services',
        value: '4 Services',
        detail: 'Gateway (:8000), Inference, Dataset (:8002), Training (:8003)',
        evidenceStatus: 'documented',
      },
    ],
    caseStudy: {
      problem: {
        headline: 'Bundling dataset prep, training jobs, and image inference into one script makes iteration fragile.',
        context: 'Mixed-source pothole datasets often have mismatched label formats and folder structures.',
        painPoints: [
          'Incompatible multi-class archives corrupt single-class pothole training if merged blindly.',
          'Training jobs should be decoupled from synchronous detection endpoints.',
        ],
      },
      solution: {
        headline: 'Four decoupled services separating dataset validation, queued CPU training, inference, and API gateway routing.',
        summary:
          'Separates compatible one-class pothole datasets from excluded archives, exposes validation checks via `:8002/dataset/summary`, queues training jobs via `:8003/jobs`, and serves detections at `:8000/api/v1/detect`.',
        keyCapabilities: [
          'Dataset preparation script validates YOLO coordinates and refuses to overwrite existing files.',
          'Excludes incompatible multi-class and image-level archives from the one-class model.',
          'Docker Compose orchestration for Gateway, Inference, Dataset, and Training APIs.',
        ],
      },
      architecture: {
        patternName: '4-Service Local ML Microservices Architecture',
        summary: 'Separates dataset auditing, training orchestration, and inference behind a gateway.',
        nodes: [
          { id: 'pd-gw', label: 'API Gateway', sublabel: 'POST /api/v1/detect', layer: 'gateway', portOrTech: 'Port 8000' },
          { id: 'pd-inf', label: 'Inference Service', sublabel: 'Loads MODEL_PATH best.pt', layer: 'service' },
          { id: 'pd-ds', label: 'Dataset Service', sublabel: 'YOLO label & pair validation', layer: 'service', portOrTech: 'Port 8002' },
          { id: 'pd-tr', label: 'Training Jobs Service', sublabel: 'Queued YOLO11 runs (CPU default)', layer: 'service', portOrTech: 'Port 8003' },
        ],
        flows: [
          { step: '01', from: 'Dataset Service', to: 'Training Jobs Service', protocol: 'HTTP JSON', description: 'Audits dataset splits before kicking off a queued training job.' },
          { step: '02', from: 'API Gateway', to: 'Inference Service', protocol: 'Multipart Image', description: 'Routes uploaded road photos for bounding-box detection.' },
        ],
      },
      technologyDecisions: [
        { technology: 'Ultralytics YOLO11', category: 'Computer Vision', rationale: 'Streamlined training, evaluation, and prediction workflow for single-class detection.' },
        { technology: 'Separate Dataset Validation Guard', category: 'Data Quality', rationale: 'Prevents mixing incompatible annotations into the default pothole-only model.' },
      ],
      engineeringChallenges: [
        {
          title: 'Heterogeneous Archive Formats',
          symptomOrConstraint: 'Four provided archives contained mixed labels (pothole-only boxes, multi-class boxes, and unboxed folders).',
          engineeringSolution: 'Used `scripts/prepare_dataset.py` to include only compatible one-class detection data while documenting excluded archives.',
          outcome: 'Clean, repeatable dataset preparation without silent label corruption.',
        },
      ],
      results: {
        summary: 'Reproducible local microservices repository for dataset validation, YOLO11 training, and inference.',
        metrics: [
          { label: 'Service Count', value: '4 Local APIs', detail: 'Gateway, Inference, Dataset, Queued Training', evidenceStatus: 'documented' },
        ],
      },
      limitationsAndNextSteps: {
        limitations: [
          'Training defaults to CPU in Docker Compose and requires local execution for full runs.',
          'Inference requires a trained `best.pt` checkpoint from a training run.',
        ],
        roadmap: [
          { feature: 'Dataset guard, 4-service Docker Compose stack & CLI tools', status: 'Implemented', notes: 'Complete in repository.' },
          { feature: 'Publish verified validation mAP report after full GPU training', status: 'Planned Next Step', notes: 'Add reproducible metrics once trained on GPU.' },
        ],
      },
    },
  },
  {
    slug: 'moviestars',
    order: 10,
    featured: false,
    title: 'MovieStars — Cinema Discovery & Bayesian Rating Web App',
    shortTitle: 'MovieStars',
    subtitle: 'Next.js 14 (App Router) · TypeScript · Tailwind CSS · Live on Vercel',
    tagline:
      'Ad-free cinema discovery platform built with Next.js 14, TypeScript, and Tailwind CSS using Bayesian weighted ratings to avoid small-sample ranking distortions.',
    primaryDomain: 'Full-Stack Development',
    domains: ['Full-Stack Development', 'Data Engineering & Analytics'],
    tags: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Bayesian Ratings', 'Vercel'],
    statusBadge: 'Live Web App',
    maturity: 'Deployed',
    lastUpdated: '2026-10-31',
    accentColor: 'amber',
    interactiveDemoType: 'architecture-overview',
    links: {
      github: 'https://github.com/drkanurag/MovieStars',
      liveDemo: 'https://movie-stars-kappa.vercel.app/',
    },
    heroMetrics: [
      {
        label: 'Deployment',
        value: 'Live (Vercel)',
        detail: 'Accessible publicly at movie-stars-kappa.vercel.app',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://movie-stars-kappa.vercel.app/',
      },
      {
        label: 'Ranking Formula',
        value: 'Bayesian',
        detail: 'Weights average scores by vote count to reduce small-sample bias',
        evidenceStatus: 'documented',
      },
    ],
    caseStudy: {
      problem: {
        headline: 'Simple arithmetic rating averages let obscure titles with a handful of votes outrank widely reviewed films.',
        context: 'Users also experience ad-heavy, cluttered interfaces on legacy movie databases.',
        painPoints: [
          'Unweighted averages distort top-rated movie lists.',
          'Cluttered UIs distract from quick discovery.',
        ],
      },
      solution: {
        headline: 'Clean Next.js 14 cinema interface ranked with Bayesian weighted averages.',
        summary:
          'Delivers a focused discovery experience deployed on Vercel with TypeScript and Tailwind CSS.',
        keyCapabilities: [
          'Bayesian rating calculation balancing mean rating and minimum vote threshold.',
          'Clean, ad-free Next.js App Router UI deployed to Vercel.',
        ],
      },
      architecture: {
        patternName: 'Next.js 14 App Router Web Application',
        summary: 'Typed React/Next.js frontend styled with Tailwind CSS and deployed on Vercel.',
        nodes: [{ id: 'ms-ui', label: 'MovieStars Next.js App', sublabel: 'TypeScript · Tailwind · App Router', layer: 'client' }],
        flows: [{ step: '01', from: 'User', to: 'MovieStars UI', protocol: 'HTTPS', description: 'Explores ranked cinema catalog and title details.' }],
      },
      technologyDecisions: [
        { technology: 'Next.js 14 + TypeScript', category: 'Frontend', rationale: 'Structured App Router pages with strong type safety and simple Vercel deployment.' },
      ],
      engineeringChallenges: [
        {
          title: 'Mitigating Small-Sample Rating Bias',
          symptomOrConstraint: 'A film with 2 five-star ratings outranks established classics under raw averages.',
          engineeringSolution: 'Applied Bayesian weighted rating smoothing toward the global mean.',
          outcome: 'More balanced rankings across titles with uneven vote counts.',
        },
      ],
      results: {
        summary: 'Deployed live on Vercel with Bayesian rating sorting and responsive layout.',
        metrics: [{ label: 'Live URL', value: 'HTTP 200', detail: 'Verified reachable on Vercel', evidenceStatus: 'measured', measuredAt: '2026-12-21' }],
      },
      limitationsAndNextSteps: {
        limitations: ['Catalog scale claims in the repo README describe target architecture rather than live-indexed rows on the hosted demo.'],
        roadmap: [{ feature: 'Next.js discovery UI & Bayesian ratings', status: 'Implemented', notes: 'Live on Vercel.' }],
      },
    },
  },
  {
    slug: 'charge-canvas',
    order: 15,
    featured: false,
    title: 'VOLTHERE (Charge Canvas) — Native Android Charging Dashboard',
    shortTitle: 'Charge Canvas',
    subtitle: 'Kotlin · Native Android · BatteryManager Telemetry · Device-Local',
    tagline:
      'Deliberately device-local Kotlin Android charging dashboard reading live voltage, current, battery-side power, and a locally learned time-to-full estimate with zero network permissions.',
    primaryDomain: 'Android & Desktop',
    domains: ['Android & Desktop'],
    tags: ['Kotlin', 'Android', 'BatteryManager', 'Local-First'],
    statusBadge: 'Native Android App',
    maturity: 'Prototype',
    lastUpdated: '2026-11-27',
    accentColor: 'emerald',
    interactiveDemoType: 'architecture-overview',
    links: {
      github: 'https://github.com/drkanurag/VOLTHERE',
    },
    heroMetrics: [
      {
        label: 'Privacy Model',
        value: 'Offline-Only',
        detail: 'Zero account, server, or network permissions',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/VOLTHERE#readme',
      },
      {
        label: 'Target OS',
        value: 'Android 8.0+',
        detail: 'Built with Kotlin in Android Studio',
        evidenceStatus: 'documented',
      },
    ],
    caseStudy: {
      problem: {
        headline: 'Charging utilities often demand unnecessary network access or hide hardware-level telemetry limitations.',
        context: 'Android exposes battery-side readings rather than USB-PD negotiated adapter wattage, and OEMs restrict background activity launches.',
        painPoints: [
          'Over-engineered apps add accounts and cloud servers for local sensor data.',
          'Unavailable driver readings should display honestly instead of fabricated values.',
        ],
      },
      solution: {
        headline: 'A privacy-first Kotlin charging dashboard with honest platform boundaries.',
        summary:
          'Reads voltage, current, and charging state from Android `BatteryManager`, calculates battery-side power, learns a local time-to-full estimate as percentage advances, and displays `—` whenever hardware drivers omit a reading.',
        keyCapabilities: [
          'Live battery voltage, current, battery-side charging power, and level (`xx.xx%`).',
          'Device-local operation with zero network permissions.',
          'Transparent documentation of OEM background-launch and Always-On Display limits.',
        ],
      },
      architecture: {
        patternName: 'Single-Device Android Sensor App',
        summary: 'Direct local integration with Android BatteryManager and notifications fallback.',
        nodes: [{ id: 'cc-app', label: 'Charge Canvas (Kotlin)', sublabel: 'BatteryManager → Local Telemetry UI', layer: 'client' }],
        flows: [{ step: '01', from: 'BatteryManager', to: 'Charge Canvas UI', protocol: 'Android System API', description: 'Streams voltage/current readings locally without external servers.' }],
      },
      technologyDecisions: [
        { technology: 'Kotlin + Zero Network Permissions', category: 'Android', rationale: 'Keeps the app lightweight, private, and free of unnecessary microservices.' },
      ],
      engineeringChallenges: [
        {
          title: 'Honest Driver & OEM Boundaries',
          symptomOrConstraint: 'Not all Android handsets report decimal capacity or allow automatic wake-on-charge.',
          engineeringSolution: 'Displays `—` for missing readings and provides a notification tap-to-open fallback.',
          outcome: 'Reliable, honest behavior across diverse Android hardware.',
        },
      ],
      results: {
        summary: 'Open-source Kotlin Android project built without cloud dependencies.',
        metrics: [{ label: 'Network Permissions', value: 'None', detail: '100% device-local telemetry', evidenceStatus: 'documented' }],
      },
      limitationsAndNextSteps: {
        limitations: [
          'Cannot replace system low-power Always-On Display or bypass OEM background-launch restrictions.',
          'Reports battery-side rather than USB-PD negotiated adapter-side voltage/current.',
        ],
        roadmap: [{ feature: 'Live charging dashboard & honest fallback states', status: 'Implemented', notes: 'Available on GitHub.' }],
      },
    },
  },
  {
    slug: 'speedometer',
    order: 16,
    featured: false,
    title: 'Speedometer — Windows 11 Network & System Monitor',
    shortTitle: 'Speedometer',
    subtitle: 'Python · Windows Network Adapter Counters · Portable EXE & Installer',
    tagline:
      'Lightweight TrafficMonitor-inspired Windows 11 taskbar strip displaying real-time upload/download throughput from native adapter counters alongside CPU and memory utilization.',
    primaryDomain: 'Android & Desktop',
    domains: ['Android & Desktop'],
    tags: ['Python', 'Windows 11', 'System Monitor', 'GitHub Releases'],
    statusBadge: 'Windows Release Available',
    maturity: 'Deployed',
    lastUpdated: '2026-11-27',
    accentColor: 'cyan',
    interactiveDemoType: 'architecture-overview',
    links: {
      github: 'https://github.com/drkanurag/SPEEDOMETER',
      liveDemo: 'https://github.com/drkanurag/SPEEDOMETER/releases',
      secondaryDemoLabel: 'GitHub Releases',
    },
    heroMetrics: [
      {
        label: 'Packaging',
        value: 'EXE + Setup',
        detail: 'Standalone Speedometer.exe & Speedometer-Setup.exe installer',
        evidenceStatus: 'documented',
        evidenceUrl: 'https://github.com/drkanurag/SPEEDOMETER/releases',
      },
      {
        label: 'Measurement Source',
        value: 'OS Counters',
        detail: 'Reads Windows network adapter counters — not synthetic speed tests',
        evidenceStatus: 'documented',
      },
    ],
    caseStudy: {
      problem: {
        headline: 'Synthetic browser speed tests waste bandwidth and do not show continuous live adapter usage.',
        context: 'Windows 11 users often want a compact taskbar-aligned throughput and resource monitor without installing heavy suites.',
        painPoints: [
          'Running Python scripts manually is inconvenient for everyday desktop use.',
          'Users need live upload/download rates and historical traffic statistics at a glance.',
        ],
      },
      solution: {
        headline: 'A packaged Windows 11 taskbar utility reading real OS network counters.',
        summary:
          'Provides both a portable executable and an installer on GitHub Releases with window skins, taskbar alignment, connection details, and historical traffic statistics.',
        keyCapabilities: [
          'Real-time upload/download throughput from Windows network adapter counters.',
          'Live CPU and memory utilization in a taskbar-sized strip.',
          'Portable `.exe` and `%LOCALAPPDATA%` installer via GitHub Releases.',
        ],
      },
      architecture: {
        patternName: 'Standalone Packaged Desktop Utility',
        summary: 'Polls native Windows adapter counters and renders a compact always-accessible overlay.',
        nodes: [{ id: 'sp-app', label: 'Speedometer Desktop UI', sublabel: 'Taskbar Strip · System Tray · History', layer: 'client' }],
        flows: [{ step: '01', from: 'Windows Counters', to: 'Taskbar Strip', protocol: 'Local OS Polling', description: 'Calculates live throughput deltas without sending traffic.' }],
      },
      technologyDecisions: [
        { technology: 'Native Adapter Counters', category: 'Telemetry', rationale: 'Zero synthetic bandwidth consumption and accurate reflection of real app traffic.' },
      ],
      engineeringChallenges: [
        {
          title: 'Zero-Dependency End-User Distribution',
          symptomOrConstraint: 'Most Windows users do not have a local Python runtime configured.',
          engineeringSolution: 'Packaged standalone portable `Speedometer.exe` and `Speedometer-Setup.exe` published on GitHub Releases.',
          outcome: 'Double-click launch on Windows 11 with no manual Python setup.',
        },
      ],
      results: {
        summary: 'Published Windows 11 desktop utility with portable and installer releases.',
        metrics: [{ label: 'Distribution', value: 'GitHub Releases', detail: 'Portable EXE and Windows Installer', evidenceStatus: 'documented' }],
      },
      limitationsAndNextSteps: {
        limitations: ['Built specifically for Windows 11 taskbar and adapter counters.'],
        roadmap: [{ feature: 'Taskbar strip, tray menu, skins & releases', status: 'Implemented', notes: 'Published on GitHub Releases.' }],
      },
    },
  },
  {
    slug: 'zdownloader',
    order: 17,
    featured: false,
    title: 'Zdownloader — Media Downloader Utility & Web Interface',
    shortTitle: 'Zdownloader',
    subtitle: 'Python · Web UI · Local Engine + Vercel Hosted Companion',
    tagline:
      'Media downloader utility featuring a local Python engine (`127.0.0.1:8765`) for full line speed alongside a hosted Vercel web interface and GitHub Actions CI.',
    primaryDomain: 'Android & Desktop',
    domains: ['Android & Desktop', 'Backend & Microservices'],
    tags: ['Python', 'Web App', 'GitHub Actions', 'Vercel'],
    statusBadge: 'Live Web App · CI Active',
    maturity: 'Deployed',
    lastUpdated: '2026-11-02',
    accentColor: 'violet',
    interactiveDemoType: 'architecture-overview',
    links: {
      github: 'https://github.com/drkanurag/Zdownloader',
      liveDemo: 'https://zdownloader-rho.vercel.app/',
    },
    heroMetrics: [
      {
        label: 'Hosted Companion',
        value: 'Live (Vercel)',
        detail: 'zdownloader-rho.vercel.app reachable (HTTP 200)',
        evidenceStatus: 'measured',
        measuredAt: '2026-12-21',
        evidenceUrl: 'https://zdownloader-rho.vercel.app/',
      },
      {
        label: 'Local Mode',
        value: '127.0.0.1:8765',
        detail: 'Run locally via start.py or run_zdownloader.bat',
        evidenceStatus: 'documented',
      },
    ],
    caseStudy: {
      problem: {
        headline: 'Browser-only download tools hit CORS and serverless timeout limits for large media files.',
        context: 'A hybrid utility lets users browse the UI online while running the heavy download engine locally when needed.',
        painPoints: [
          'Serverless functions are poorly suited for long-running high-bandwidth streams.',
          'Users need simple one-command local launch.',
        ],
      },
      solution: {
        headline: 'Python local downloader engine paired with a hosted web UI on Vercel.',
        summary: 'Provides both a hosted companion interface and a local Python server (`start.py`) with automated GitHub Actions tests.',
        keyCapabilities: [
          'Local Python engine launched with `run_zdownloader.bat` or `python start.py`.',
          'Hosted Vercel companion web UI and GitHub Pages mirror.',
          'GitHub Actions CI test workflow.',
        ],
      },
      architecture: {
        patternName: 'Hybrid Local Engine + Cloud Companion UI',
        summary: 'Uses local execution for direct download speed and Vercel for lightweight cloud access.',
        nodes: [{ id: 'zd-ui', label: 'Web UI (Vercel / Local)', sublabel: 'Single-page download client', layer: 'client' }, { id: 'zd-eng', label: 'Python Engine', sublabel: '127.0.0.1:8765 local server', layer: 'service' }],
        flows: [{ step: '01', from: 'Web UI', to: 'Python Engine', protocol: 'HTTP Localhost', description: 'Dispatches download tasks directly when running locally.' }],
      },
      technologyDecisions: [
        { technology: 'Local Python Engine', category: 'Runtime', rationale: 'Avoids serverless timeout restrictions for large downloads.' },
      ],
      engineeringChallenges: [
        {
          title: 'Mixed Content & Browser Limits',
          symptomOrConstraint: 'Hosted HTTPS pages face browser restrictions when calling local HTTP servers.',
          engineeringSolution: 'Recommended serving the UI directly from `http://127.0.0.1:8765` for local full-speed runs.',
          outcome: 'Clean local UX without Mixed Content warnings.',
        },
      ],
      results: {
        summary: 'Deployed companion UI with automated CI tests and local Windows/Python launcher.',
        metrics: [{ label: 'Vercel Status', value: 'HTTP 200', detail: 'Verified live companion URL', evidenceStatus: 'measured', measuredAt: '2026-12-21' }],
      },
      limitationsAndNextSteps: {
        limitations: ['Full-speed downloads require running the local Python engine on the user machine.'],
        roadmap: [{ feature: 'Local engine, Vercel UI & GitHub Actions CI', status: 'Implemented', notes: 'Complete in repository.' }],
      },
    },
  },
];
