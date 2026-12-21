import type { Project } from '../../types/portfolio';

const project: Project = {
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
  "caseStudy": {
    "personalContribution": "Built the repository, Docker Compose v2 local deployment, PostgreSQL privilege separation, Alembic schema migration runner, and alarm-grouping shift workflow.",
    "problem": {
      "headline": "Raw alarm row counts hide recurring equipment issues during shift handovers.",
      "context": "When a small operations team receives bursts of alarm activations, inspecting raw row lists makes it difficult to spot which tags and consoles are repeatedly triggering.",
      "painPoints": [
        "Flat alarm logs obscure recurring tag/console bursts.",
        "Operational tools must avoid accidental write paths to live industrial systems.",
        "Models that fail offline evaluation should not be deployed silently as active alerts."
      ]
    },
    "solution": {
      "headline": "A simulation-first alarm workspace with strict database privilege separation and honest ML gating.",
      "summary": "Drishya groups activations by tag and console, highlights affected assets, and records shift acknowledgements strictly within the application. No external plant is connected, and the chattering classifier is disabled after failing evaluation.",
      "keyCapabilities": [
        "Groups alarm activations by tag and console to surface recurring equipment patterns.",
        "Runs database migrations via a separate owner role (`drishya`) and serves the API exclusively via a restricted role (`drishya_app` with NOSUPERUSER NOBYPASSRLS).",
        "Keeps recommendations and acknowledgements strictly app-internal with zero plant write path.",
        "Discloses review/simulation status and disables the chattering classifier pending better evaluation results."
      ]
    },
    "architecture": {
      "patternName": "Docker Compose v2 · One-Shot Migration + Restricted Runtime API",
      "summary": "Separates schema ownership from runtime API execution inside a reproducible local stack.",
      "nodes": [
        {
          "id": "dr-ui",
          "label": "Operator Workspace UI",
          "sublabel": "Localhost:3000 · Tag/Console Grouping",
          "layer": "client"
        },
        {
          "id": "dr-api",
          "label": "Backend API",
          "sublabel": "Uses restricted drishya_app role",
          "layer": "service",
          "portOrTech": "Python · Bootstrap CLI"
        },
        {
          "id": "dr-mig",
          "label": "One-Shot Migrate",
          "sublabel": "Alembic migrations + role setup",
          "layer": "service",
          "portOrTech": "Alembic"
        },
        {
          "id": "dr-db",
          "label": "PostgreSQL",
          "sublabel": "Persistent volume · No plant write path",
          "layer": "data",
          "portOrTech": "PostgreSQL"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "One-Shot Migrate",
          "to": "PostgreSQL",
          "protocol": "MIGRATION_DATABASE_URL",
          "description": "Runs Alembic migrations and provisions restricted runtime role `drishya_app`."
        },
        {
          "step": "02",
          "from": "Backend API",
          "to": "PostgreSQL",
          "protocol": "DATABASE_URL (drishya_app)",
          "description": "Serves alarm queries and stores internal acknowledgements with least-privilege permissions."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Split DB Roles (Owner vs. Runtime)",
        "category": "Database Security",
        "rationale": "Prevents the running API container from altering schemas or bypassing Row-Level Security."
      },
      {
        "technology": "Disabled Chattering Classifier",
        "category": "ML Governance",
        "rationale": "Rather than shipping a low-quality classifier, the failing model is gated off and disclosed openly."
      },
      {
        "technology": "Docker Compose v2 + One-Shot Migrate",
        "category": "Orchestration",
        "rationale": "Ensures deterministic startup order and clean secret injection via local `.env` files."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Honest Model Evaluation Gating",
        "symptomOrConstraint": "The initial chattering classifier did not meet evaluation criteria.",
        "engineeringSolution": "Disabled the classifier in runtime behavior and documented its status clearly in the README and implementation report.",
        "outcome": "Avoids presenting unreliable predictions as production-ready diagnostics."
      },
      {
        "title": "Safe Default Data Boundaries",
        "symptomOrConstraint": "Industrial software prototypes must never imply live control or write access.",
        "engineeringSolution": "Isolated acknowledgements inside the app database and enforced an empty initial workspace until explicit event ingestion.",
        "outcome": "Clear, safe review environment for development and simulation."
      }
    ],
    "results": {
      "summary": "Active development and review-branch system demonstrating security-first PostgreSQL role separation, clean Alembic migrations, and transparent ML gating. No live plant benchmarks are claimed.",
      "metrics": [
        {
          "label": "Deployment Status",
          "value": "Simulation / Review",
          "detail": "Explicitly labelled development branch; no external plant connected",
          "evidenceStatus": "simulated"
        },
        {
          "label": "Chattering Classifier",
          "value": "Disabled",
          "detail": "Failed evaluation; kept off until retrained and validated",
          "evidenceStatus": "documented"
        },
        {
          "label": "Database Security Model",
          "value": "NOSUPERUSER / NOBYPASSRLS",
          "detail": "Restricted drishya_app runtime role provisioned during migration",
          "evidenceStatus": "documented"
        }
      ]
    },
    "testingAndValidation": [
      "Local Docker Compose configuration validation (`docker compose config --quiet`).",
      "One-shot Alembic migration verification and manual bootstrap workflow.",
      "Chattering classifier evaluation performed; model disabled due to failing benchmark."
    ],
    "limitationsAndNextSteps": {
      "limitations": [
        "Development and simulation review branch — not connected to any live industrial plant.",
        "Chattering classifier failed its evaluation and is disabled.",
        "An empty site contains no events until sample or ingested data is loaded."
      ],
      "roadmap": [
        {
          "feature": "Least-privilege role split & Alembic one-shot migrations",
          "status": "Implemented",
          "notes": "Documented in repository README and DATABASE.md."
        },
        {
          "feature": "Retrain and re-evaluate chattering classifier",
          "status": "Planned Next Step",
          "notes": "Keep disabled until evaluation thresholds are reproducibly met."
        }
      ]
    }
  }
};

export default project;
