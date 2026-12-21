# Anurag Podder — Portfolio

[![CI](https://github.com/drkanurag/Anurag-Portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/drkanurag/Anurag-Portfolio/actions/workflows/deploy.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white)](tsconfig.json)

Personal engineering portfolio showcasing AI/ML, computer vision, data engineering, databases, microservices, full-stack web apps, native Android/desktop tools, and published research.

- **GitHub Pages:** https://drkanurag.github.io/Anurag-Portfolio/ *(requires Settings → Pages → Source: **GitHub Actions**)*
- **LinkedIn:** https://www.linkedin.com/in/anurag-podder-4a86211a6/
- **GitHub:** https://github.com/drkanurag
- **Résumé PDF:** `public/Anurag_Podder_Resume.pdf`

## Flagship Projects

1. **Drishya Plant Intelligence** — Simulation/review alarm-grouping workspace with PostgreSQL least-privilege roles (`drishya_app`) and disabled failing chattering classifier disclosed transparently.
2. **RoadVision AI** — Dual-model YOLOv8 WBF ensemble across 4 standardized pavement distress classes and ASTM D6433 severity scoring.
3. **India Weather & Air Quality Intelligence Pipeline** — Apache Airflow 2.9 daily batch + 15-minute micro-batch DAGs, PostgreSQL 15, CSV snapshots, read-only Metabase dashboards, and Next.js + FastAPI UI.
4. **DataLens Global Manager** — Multi-role workforce analytics architecture with simulated RLS/CLS governance demo.
5. **MOBIQUENZA** — React + Vite frontend, Fastify API gateway, and three database-isolated Fastify/PostgreSQL microservices with GIN full-text search.
6. **Rooted Surplus Food Platform** — Normalized 3NF PostgreSQL 18 schema and simulated food diversion target dashboard.
7. **BLUME (IJCRT2305259)** — Peer-reviewed CCTV weapon detection research paper (May 2023).

> Interactive project demos use sample data for illustration and are not live production measurements.

## Architecture

```text
src/
├── components/       # Layout, navigation, dialogs, sections, lazy-loaded labs & case studies
├── data/             # Single-source profile, experience, skills, research, and project modules
├── lib/              # Routing parser, catalogue engine, LRU cache, contact/clipboard & asset helpers
├── tests/            # Vitest + React Testing Library tests
└── types/            # Shared TypeScript interfaces including EvidenceStatus & ProjectMetric
tests/e2e/            # Playwright end-to-end, responsive overflow, and axe accessibility specs
scripts/              # External link checker
```

## Key Features

- CSS-variable dark and light themes with `localStorage` persistence, system-preference detection, and flash-free initialization.
- Responsive navigation header with accessible mobile drawer and no horizontal overflow from 320px to 1440px.
- Single typed hash router supporting direct links, refresh, back/forward, filter query parameters, and a custom 404 route.
- Native `<dialog>` Command Palette (`Ctrl+K` / `Cmd+K`) and Résumé modal with PDF preview fallback.
- Global reduced-motion preference toggle honoring OS changes.
- Real capacity-2 `LRUCache` powering the AETHER interactive demo.
- Lazy-loaded interactive labs and case-study pages.

## Development & Verification

Requires **Node.js >= 22.6**.

```bash
npm ci
npm run dev          # http://localhost:5173
npm run lint
npm run typecheck
npm test             # Vitest unit & component tests
npm run build        # Outputs dist/
npm run test:e2e     # Playwright + axe accessibility checks
npm run check:links  # Reports broken external URLs
```

## Deployment

- **GitHub Pages:** `.github/workflows/deploy.yml` builds with `VITE_BASE_PATH=/Anurag-Portfolio/`, validates `dist/index.html` and required public assets, deploys `dist/` via `actions/deploy-pages@v4`, and runs a post-deployment smoke test. In GitHub repository settings, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** so the legacy Jekyll `pages-build-deployment` workflow does not overwrite the built app.
- **Vercel:** Uses default `/` base path with security headers configured in `vercel.json`.

## License

MIT
