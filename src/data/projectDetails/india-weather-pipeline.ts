import type { Project } from '../../types/portfolio';

const project: Project = {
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
  "caseStudy": {
    "personalContribution": "Implemented the full Docker Compose data engineering stack: Airflow DAGs, PostgreSQL storage, CSV snapshot export, idempotent Metabase provisioning, FastAPI service, and Next.js dashboard.",
    "problem": {
      "headline": "Monitoring weather and air quality across major Indian cities requires both scheduled historical batching and near-real-time micro-batches.",
      "context": "Environmental dashboards often rely solely on ad-hoc client fetches, losing historical snapshots, reproducible ingestion schedules, and read-only BI governance.",
      "painPoints": [
        "Client-only weather widgets do not persist historical air-quality time series.",
        "BI tools should not connect with database superuser credentials.",
        "Local analytics stacks must remain reproducible across Windows and Linux hosts."
      ]
    },
    "solution": {
      "headline": "Dual-cadence Airflow ETL feeding PostgreSQL 15, CSV archives, Metabase dashboards, and a Next.js + FastAPI platform.",
      "summary": "Ingests live and daily weather and air-quality series from Open-Meteo APIs for eight Indian metros using two Apache Airflow 2.9.2 DAGs (`weather_master_pipeline_dag` and `weather_live_dag`), persisting to PostgreSQL 15 and CSV snapshots, and serving read-only analytics via `metabase_ro` to both Metabase and FastAPI.",
      "keyCapabilities": [
        "Daily batch + 15-minute micro-batch Apache Airflow 2.9.2 orchestration.",
        "Covers 8 Indian cities: Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Pune, and Ahmedabad.",
        "Idempotent Metabase provisioning (`metabase-provision` profile) in `Asia/Kolkata` timezone.",
        "Multi-page Next.js + Tailwind + Recharts + Leaflet web UI backed by FastAPI OpenAPI docs."
      ]
    },
    "architecture": {
      "patternName": "Batch + Micro-Batch ELT with Read-Only Analytics Layer",
      "summary": "Separates Airflow ingestion writes from Metabase/FastAPI reads using a dedicated PostgreSQL read-only account.",
      "nodes": [
        {
          "id": "iw-src",
          "label": "Open-Meteo APIs",
          "sublabel": "Weather & Air Quality feeds (8 cities)",
          "layer": "external"
        },
        {
          "id": "iw-af",
          "label": "Apache Airflow 2.9.2",
          "sublabel": "Daily batch + 15-min micro-batch DAGs",
          "layer": "service",
          "portOrTech": "Port 8081"
        },
        {
          "id": "iw-db",
          "label": "PostgreSQL 15 + CSV",
          "sublabel": "Time-series warehouse + snapshots",
          "layer": "data"
        },
        {
          "id": "iw-bi",
          "label": "Metabase & FastAPI",
          "sublabel": "Read-only metabase_ro account + Next.js UI",
          "layer": "client",
          "portOrTech": "Ports 3000 / 3001 / 8000"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "Open-Meteo APIs",
          "to": "Apache Airflow 2.9.2",
          "protocol": "HTTP JSON",
          "description": "Pulls weather and AQI metrics for 8 metros on daily and 15-minute schedules."
        },
        {
          "step": "02",
          "from": "Apache Airflow 2.9.2",
          "to": "PostgreSQL 15 + CSV",
          "protocol": "SQL Upsert + File Export",
          "description": "Stores structured records in PostgreSQL and writes CSV snapshots."
        },
        {
          "step": "03",
          "from": "PostgreSQL 15 + CSV",
          "to": "Metabase & FastAPI",
          "protocol": "Read-Only metabase_ro",
          "description": "Powers BI dashboards and the web platform without write access."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Apache Airflow 2.9.2",
        "category": "Orchestration",
        "rationale": "Explicit scheduling, retries, and separate DAGs for daily batch and 15-minute micro-batch ingestion."
      },
      {
        "technology": "Read-only metabase_ro DB Role",
        "category": "Security",
        "rationale": "Isolates dashboard and API queries from table mutation privileges."
      },
      {
        "technology": "Metabase + Next.js/FastAPI",
        "category": "Consumption Layer",
        "rationale": "Pairs self-service BI reporting with a tailored interactive web experience."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Reproducible Metabase Provisioning Without Data Loss",
        "symptomOrConstraint": "Re-running Docker Compose stacks can lose manually configured dashboards.",
        "engineeringSolution": "Added an idempotent `--profile provision run --rm metabase-provision` step targeting `Asia/Kolkata` timezone.",
        "outcome": "Dashboards can be restored cleanly across fresh environments."
      },
      {
        "title": "Cross-Platform Airflow Volume Permissions",
        "symptomOrConstraint": "Linux containers require UID 50000 ownership on mounted logs and data folders.",
        "engineeringSolution": "Documented explicit PowerShell and POSIX setup paths including Fernet key generation.",
        "outcome": "Predictable local startup across Windows and Linux/macOS."
      }
    ],
    "results": {
      "summary": "Complete Dockerized data engineering pipeline with a live Vercel-hosted web interface. No unverified throughput SLAs are claimed.",
      "metrics": [
        {
          "label": "Cities Monitored",
          "value": "8 Indian Metros",
          "detail": "Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad",
          "evidenceStatus": "documented"
        },
        {
          "label": "DAG Schedules",
          "value": "Daily + 15 min",
          "detail": "weather_master_pipeline_dag & weather_live_dag",
          "evidenceStatus": "documented"
        },
        {
          "label": "Analytics Account",
          "value": "metabase_ro",
          "detail": "Read-only PostgreSQL access for BI & API",
          "evidenceStatus": "documented"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Full Airflow + PostgreSQL + Metabase stack runs locally via Docker Compose rather than an always-on paid cloud cluster.",
        "Vercel live deployment showcases the web frontend separately from the local Docker orchestration stack."
      ],
      "roadmap": [
        {
          "feature": "Airflow DAGs, PostgreSQL 15, CSV snapshots & Metabase provisioning",
          "status": "Implemented",
          "notes": "Available in weather-pipeline-simple/."
        },
        {
          "feature": "Hosted scheduled ingestion with cloud object storage",
          "status": "Planned Next Step",
          "notes": "Optional migration path beyond local Docker Compose."
        }
      ]
    }
  }
};

export default project;
