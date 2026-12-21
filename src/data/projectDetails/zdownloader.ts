import type { Project } from '../../types/portfolio';

const project: Project = {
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
  "caseStudy": {
    "problem": {
      "headline": "Browser-only download tools hit CORS and serverless timeout limits for large media files.",
      "context": "A hybrid utility lets users browse the UI online while running the heavy download engine locally when needed.",
      "painPoints": [
        "Serverless functions are poorly suited for long-running high-bandwidth streams.",
        "Users need simple one-command local launch."
      ]
    },
    "solution": {
      "headline": "Python local downloader engine paired with a hosted web UI on Vercel.",
      "summary": "Provides both a hosted companion interface and a local Python server (`start.py`) with automated GitHub Actions tests.",
      "keyCapabilities": [
        "Local Python engine launched with `run_zdownloader.bat` or `python start.py`.",
        "Hosted Vercel companion web UI and GitHub Pages mirror.",
        "GitHub Actions CI test workflow."
      ]
    },
    "architecture": {
      "patternName": "Hybrid Local Engine + Cloud Companion UI",
      "summary": "Uses local execution for direct download speed and Vercel for lightweight cloud access.",
      "nodes": [
        {
          "id": "zd-ui",
          "label": "Web UI (Vercel / Local)",
          "sublabel": "Single-page download client",
          "layer": "client"
        },
        {
          "id": "zd-eng",
          "label": "Python Engine",
          "sublabel": "127.0.0.1:8765 local server",
          "layer": "service"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "Web UI",
          "to": "Python Engine",
          "protocol": "HTTP Localhost",
          "description": "Dispatches download tasks directly when running locally."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Local Python Engine",
        "category": "Runtime",
        "rationale": "Avoids serverless timeout restrictions for large downloads."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Mixed Content & Browser Limits",
        "symptomOrConstraint": "Hosted HTTPS pages face browser restrictions when calling local HTTP servers.",
        "engineeringSolution": "Recommended serving the UI directly from `http://127.0.0.1:8765` for local full-speed runs.",
        "outcome": "Clean local UX without Mixed Content warnings."
      }
    ],
    "results": {
      "summary": "Deployed companion UI with automated CI tests and local Windows/Python launcher.",
      "metrics": [
        {
          "label": "Vercel Status",
          "value": "HTTP 200",
          "detail": "Verified live companion URL",
          "evidenceStatus": "measured",
          "measuredAt": "2026-12-21",
          "methodology": "Direct HTTP HEAD check returning status 200 on 2026-12-21 (verifies reachability only, not full runtime correctness)."
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Full-speed downloads require running the local Python engine on the user machine."
      ],
      "roadmap": [
        {
          "feature": "Local engine, Vercel UI & GitHub Actions CI",
          "status": "Implemented",
          "notes": "Complete in repository."
        }
      ]
    }
  }
};

export default project;
