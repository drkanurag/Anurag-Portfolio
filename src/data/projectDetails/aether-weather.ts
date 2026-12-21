import type { Project } from '../../types/portfolio';

const project: Project = {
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
  "caseStudy": {
    "problem": {
      "headline": "Typical weather apps are shallow API wrappers that break on rate limits and lack scientific transparency.",
      "context": "Most portfolio weather applications make redundant network calls on every tab switch, crash when an API key expires, provide no historical reanalysis lookup, and fail to distinguish between observed station telemetry, NWP forecast models, and empirical psychrometric estimates.",
      "painPoints": [
        "Repeated geocoding and forecast requests cause sluggish UI transitions and API rate-limit errors.",
        "Nearest-station lookups using naive linear scans scale poorly across global coordinate sets.",
        "Users cannot explore full 24-hour (`00:00`–`23:00`) historical weather back to 1950 alongside 14-day forecasts."
      ]
    },
    "solution": {
      "headline": "A dual-mode React 18 & Python microservices platform powered by custom algorithmic data structures and validated atmospheric physics.",
      "summary": "AETHER combines a polished, responsive React 18 frontend (featuring a 60 FPS procedural sky canvas, 24-hour whole-day explorer, 14-day outlook, and multi-layer OpenStreetMap/OpenTopoMap/Windy radar maps) with an in-browser DSA layer (`O(1)` LRU Cache, `PrefixTrie`, `2D KD-Tree`, `PrefixSum1D`) and a 6-service Python gateway (`dev_server.py` + `atmospheric_engine.py`).",
      "keyCapabilities": [
        "Operates seamlessly in Standalone Static Mode (direct to keyless Open-Meteo NWP, ECMWF ERA5 Archive, Nominatim & RainViewer) or Full-Stack Python Microservices Mode (`/api/v1/*`).",
        "Implements custom in-browser data structures: O(1) Doubly-Linked List + Map LRU Cache for telemetry, Prefix Trie for instant city autocomplete, 2D KD-Tree for nearest spatial station lookup, and 1D Prefix Sum array for O(1) range temperature/precipitation queries.",
        "Computes scientific psychrometric indicators: Magnus-Tetens Dew Point, Stull (2011) Wet-Bulb Temperature ($T_w$), NWS Rothfusz Heat Index, and Environment Canada Wind Chill.",
        "Handles loading states, HTTP 400 date-boundary validation (pre-1950 or >16 days ahead), and graceful offline/fallback states."
      ]
    },
    "architecture": {
      "patternName": "Dual-Mode React 18 Client + In-Browser DSA Layer + 6-Service Python API Gateway",
      "summary": "Client interactions hit the O(1) LRU Cache and Trie/KD-Tree first, routing misses through the token-bucket rate-limited Python Gateway or directly to open meteorological providers on static hosting.",
      "nodes": [
        {
          "id": "ae-ui",
          "label": "React 18 Weather UI",
          "sublabel": "24H Explorer · 14-Day Outlook · Multi-Layer Radar Map",
          "layer": "client",
          "portOrTech": "React 18 / Canvas"
        },
        {
          "id": "ae-dsa",
          "label": "In-Browser DSA Layer",
          "sublabel": "O(1) LRU Cache · Prefix Trie · 2D KD-Tree · PrefixSum1D",
          "layer": "client",
          "portOrTech": "JavaScript DSA Engine"
        },
        {
          "id": "ae-gw",
          "label": "Python API Gateway",
          "sublabel": "Token Bucket Rate Limiter · Consistent Hash Ring",
          "layer": "gateway",
          "portOrTech": "dev_server.py /api/v1/*"
        },
        {
          "id": "ae-svc",
          "label": "6 Domain Microservices",
          "sublabel": "Location · Forecast · AQI · Lifestyle · Nowcast · Physics",
          "layer": "service",
          "portOrTech": "Python 3 Services"
        },
        {
          "id": "ae-ext",
          "label": "Meteorological Providers",
          "sublabel": "Open-Meteo NWP · ECMWF ERA5 (1950+) · Nominatim",
          "layer": "external",
          "portOrTech": "Keyless HTTPS APIs"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "React 18 Weather UI",
          "to": "In-Browser DSA Layer",
          "protocol": "Trie Autocomplete & O(1) LRU Lookup",
          "description": "Resolves city prefix queries in O(L) via Trie and checks O(1) LRU cache before making any network call."
        },
        {
          "step": "02",
          "from": "In-Browser DSA Layer",
          "to": "Python API Gateway",
          "protocol": "GET /api/v1/forecast (or Static Fallback)",
          "description": "Routes cache misses through the token-bucket rate limiter or directly to Open-Meteo/ERA5 when running on GitHub Pages."
        },
        {
          "step": "03",
          "from": "Python API Gateway",
          "to": "6 Domain Microservices",
          "protocol": "Domain Fan-Out + Psychrometrics",
          "description": "Computes Stull wet-bulb temperature, Rothfusz heat index, US AQI guidance, and 60-minute nowcast brief."
        },
        {
          "step": "04",
          "from": "In-Browser DSA Layer",
          "to": "React 18 Weather UI",
          "protocol": "PrefixSum1D Range Aggregation",
          "description": "Enables instant O(1) hourly window averages across the 24-hour timeline slider."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Custom O(1) LRU Cache + 2D KD-Tree + PrefixSum1D",
        "category": "Data Structures & Algorithms",
        "rationale": "Eliminates redundant API calls when toggling between cities or scrubbing hourly date windows, while demonstrating core computer science fundamentals in production UI code."
      },
      {
        "technology": "Open-Meteo NWP + ECMWF ERA5 Reanalysis",
        "category": "Meteorological Data",
        "rationale": "Provides keyless, high-resolution global forecasts and genuine historical reanalysis back to 1950-01-01 so the live demo never fails due to expired API keys."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Seamless Operation Across Static CDN Hosting and Local Python Microservices",
        "symptomOrConstraint": "GitHub Pages only serves static assets, whereas full backend evaluation requires exercising the 6 Python microservices.",
        "engineeringSolution": "Engineered an automatic runtime adapter that detects gateway health and falls back transparently to client-side psychrometric calculation and direct Open-Meteo/ERA5 queries.",
        "outcome": "100% uptime on GitHub Pages and Cloudflare CDN while passing all 10/10 backend unit and integration tests."
      }
    ],
    "results": {
      "summary": "Demonstrates frontend engineering polish, resilient error/loading states, algorithmic efficiency, and scientific data provenance.",
      "metrics": [
        {
          "label": "Cache Lookup Time",
          "value": "O(1) Constant",
          "detail": "Doubly-linked list + hash map LRU eviction",
          "evidenceStatus": "unverified"
        },
        {
          "label": "Automated Test Suite",
          "value": "10 / 10 Pass",
          "detail": "Verified in tests/test_aether_suite.py",
          "evidenceStatus": "unverified"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Historical queries prior to 1950-01-01 or forecast requests beyond +16 days are bounded by ECMWF ERA5 and NWP model horizons (explicitly surfaced via HTTP 400 validation banners)."
      ],
      "roadmap": [
        {
          "feature": "React 18 UI + In-Browser DSA Layer + 6-Service Python Gateway",
          "status": "Implemented",
          "notes": "Live on GitHub Pages with 1950–Present ERA5 historical explorer and 14-day forecast."
        },
        {
          "feature": "WebPush Severe Weather Alert Subscriptions",
          "status": "Planned Next Step",
          "notes": "Background service-worker notifications for extreme Wet-Bulb ($T_w > 30°C$) or AQI spikes."
        }
      ]
    },
    "algorithms": [
      {
        "requirement": "AETHER: repeated weather lookups",
        "structure": "LRU cache (hash map + doubly linked list)",
        "typescriptSignature": "get(lat: number, lon: number): WeatherData | undefined; put(lat: number, lon: number, data: WeatherData): void",
        "complexity": "O(1) get, O(1) put, O(capacity) space",
        "rationale": "Constant-time lookup and eviction with no scanning, so recent queries never trigger a second API call."
      }
    ],
    "sdlc": [
      {
        "phase": "Requirements",
        "status": "Done",
        "summary": "Specified 60 FPS responsive weather UI with offline caching and client-side psychrometric computations."
      },
      {
        "phase": "Design",
        "status": "Done",
        "summary": "Architected client-side O(1) Doubly-Linked LRU Cache and 2D KD-Tree for instant city proximity queries."
      },
      {
        "phase": "Implementation",
        "status": "Done",
        "summary": "Built in React 18 and TypeScript with Open-Meteo REST API integrations and Magnus-Tetens dew point physics."
      },
      {
        "phase": "Testing",
        "status": "Done",
        "summary": "10/10 automated tests verifying LRU cache eviction and ERA5 boundary checks."
      },
      {
        "phase": "CI/CD",
        "status": "Done",
        "summary": "Continuous deployment to GitHub Pages on every push."
      },
      {
        "phase": "Deployment",
        "status": "Done",
        "summary": "Hosted on GitHub Pages with Cloudflare CDN caching."
      },
      {
        "phase": "Monitoring",
        "status": "Designed only",
        "summary": "API error rate tracking designed for Open-Meteo endpoint degradation."
      },
      {
        "phase": "Maintenance",
        "status": "Not applicable",
        "summary": "Portfolio project."
      }
    ],
    "systemDesign": {
      "requirements": {
        "functional": [
          "Instant city weather search with prefix autocomplete",
          "Display current weather, 14-day forecasts, and historical weather back to 1950",
          "Compute Stull wet-bulb temperature and psychrometric comfort metrics on the fly"
        ],
        "nonFunctional": [
          "< 2ms cache retrieval time on repeated coordinate queries",
          "Graceful degradation when upstream Open-Meteo APIs return HTTP 429 or 500",
          "Zero server hosting costs: fully operable as a static client with edge API calls"
        ]
      },
      "dataModel": "In-memory normalized WeatherData interface with daily and hourly time-series arrays.",
      "apiDesign": [
        "GET https://api.open-meteo.com/v1/forecast — Fetches current and 14-day forecast",
        "GET https://archive-api.open-meteo.com/v1/era5 — Fetches historical data (1950–present)"
      ],
      "scaling": [
        "Client-side O(1) LRU Cache storing up to 50 recent locations in memory",
        "KD-Tree spatial index for nearest-station lookup in O(log N) time"
      ],
      "failureHandling": [
        "Automatic retry with exponential backoff on HTTP 429 rate limit responses",
        "Clear error banner on coordinates exceeding valid latitude (-90 to 90) or dates before 1950"
      ],
      "tradeoffs": [
        {
          "decision": "Client-side LRU Cache vs Browser localStorage Only",
          "chosen": "In-memory Doubly-Linked List + Hash Map (backed by localStorage)",
          "rejected": "Pure localStorage reads on every render",
          "reason": "localStorage JSON deserialization is synchronous and slow (5-10ms) for large time series. In-memory LRU delivers sub-microsecond cache hits."
        }
      ]
    }
  },
  "maturity": "Deployed",
  "lastUpdated": "2026-10-12"
};

export default project;
