import type { Project } from '../../types/portfolio';

const project: Project = {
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
  "caseStudy": {
    "problem": {
      "headline": "First-time PC builders frequently select incompatible CPU sockets, RAM generations, or undersized power supplies.",
      "context": "Selecting hardware across 8+ interdependent component categories requires validating socket pinouts (AM4 vs AM5 vs LGA1700), DDR4/DDR5 support, radiator clearance, and combined TDP wattage within a target INR budget.",
      "painPoints": [
        "Incompatible motherboard and CPU/RAM pairings lead to costly returns.",
        "Static build guides quickly drift out of sync with live Indian retailer pricing."
      ]
    },
    "solution": {
      "headline": "A constraint-checked custom PC builder paired with curated budget tiers and modular Cloudflare Worker microservices.",
      "summary": "Rigwise filters compatible components step-by-step across CPU socket, RAM generation, case form factor, cooler fit, and estimated PSU wattage, backed by modular Catalog, Recommendations, and Live-Price Cloudflare Workers.",
      "keyCapabilities": [
        "Custom 8-step PC configurator with automatic socket, RAM, form-factor, and PSU wattage compatibility filtering.",
        "Curated build recommendations by budget tier with 1-click transfer into the custom builder.",
        "Paginated 16-category component shop with brand/price filtering and browser-persisted demo cart."
      ]
    },
    "architecture": {
      "patternName": "Static Client + 3 Modular Cloudflare Workers",
      "summary": "Works standalone using the shared catalog module and optionally queries Cloudflare Workers for live Indian retailer offers.",
      "nodes": [
        {
          "id": "rw-ui",
          "label": "Rigwise Configurator UI",
          "sublabel": "Custom Builder · Curated Builds · Shop",
          "layer": "client"
        },
        {
          "id": "rw-cat",
          "label": "Catalog & Compatibility Service",
          "sublabel": "Socket, DDR & TDP Constraint Filter",
          "layer": "service"
        },
        {
          "id": "rw-price",
          "label": "Live-Price Worker",
          "sublabel": "Multi-Retailer Offer Aggregator (1h Cache)",
          "layer": "external"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "Rigwise Configurator UI",
          "to": "Catalog & Compatibility Service",
          "protocol": "Constraint Predicate Evaluation",
          "description": "Filters motherboards, RAM, and PSUs dynamically as the user selects a CPU and GPU."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Client-Side Fallback + Modular Cloudflare Workers",
        "category": "Edge Architecture",
        "rationale": "Ensures the site opens and functions immediately on GitHub Pages even without backend server provisioning."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Conserving Live-Price API Quota Across Multi-Step Builds",
        "symptomOrConstraint": "Polling retailer search APIs on every step navigation would rapidly exhaust monthly quotas.",
        "engineeringSolution": "Cached fetched retailer offers in the active tab for 1 hour and triggered provider searches only on explicit user refresh.",
        "outcome": "Zero background quota waste while keeping real-time Indian retailer comparisons available on demand."
      }
    ],
    "results": {
      "summary": "Deployed interactive PC configurator and 16-category component catalog on GitHub Pages.",
      "metrics": [
        {
          "label": "Catalog Scope",
          "value": "16 Part Types",
          "detail": "Full compatibility rules across core components",
          "evidenceStatus": "unverified"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "The shopping cart is a browser-saved planning list and does not process payments or reserve inventory."
      ],
      "roadmap": [
        {
          "feature": "Custom Builder, Compatibility Filter & 16-Category Catalog",
          "status": "Implemented",
          "notes": "Live on GitHub Pages."
        }
      ]
    }
  },
  "maturity": "Deployed",
  "lastUpdated": "2026-10-25"
};

export default project;
