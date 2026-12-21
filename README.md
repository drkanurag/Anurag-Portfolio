# Anurag Podder — Portfolio

[![CI](https://github.com/drkanurag/Anurag-Portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/drkanurag/Anurag-Portfolio/actions/workflows/deploy.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white)](tsconfig.json)

Personal engineering portfolio showcasing AI/ML, computer vision, data engineering, databases, microservices, full-stack web apps, native Android/desktop tools, and published research.

- **GitHub Pages:** https://drkanurag.github.io/Anurag-Portfolio/ *(requires **Settings → Pages → Source: GitHub Actions**)*
- **LinkedIn:** https://www.linkedin.com/in/anurag-podder-4a86211a6/
- **GitHub:** https://github.com/drkanurag
- **Résumé PDF:** `public/Anurag_Podder_Resume.pdf`

## Architecture

```text
public/
├── theme-init.js               # External blocking theme/motion bootstrap (no unsafe-inline script)
├── Anurag_Podder_Resume.pdf
├── robots.txt
└── sitemap.xml                 # Generated from canonical project summaries on build
scripts/
├── generate-seo.mjs            # Generates static /projects/<slug>/index.html + sitemap.xml
└── check-links.mjs             # Checks normalized URLs (HEAD with GET fallback, bounded concurrency)
src/
├── components/
│   ├── ErrorBoundary.tsx       # Retry / reload boundary for lazy routes and labs
│   ├── labs/                   # 7 independent lazy-loaded interactive sample-data labs
│   └── ...                     # Navbar, Hero, Projects, CaseStudy, CommandPalette, Resume, Contact
├── data/
│   ├── projectSummaries.ts     # Lightweight summaries + compact search text bundled eagerly
│   ├── projectDetails/*.ts     # 18 per-project lazy detail chunks loaded on demand
│   ├── profile.ts              # Contact & positioning single source of truth
│   ├── experience.ts           # Timeline rendered by ExperienceSection & ResumeModal
│   ├── skills.ts               # Competencies linked to project slugs
│   └── research.ts             # IJCRT2305259 publication metadata
├── hooks/
│   └── useSystemPreference.ts  # Reactive prefers-color-scheme & prefers-reduced-motion hook
├── lib/
│   ├── routing.ts              # URL-authoritative catalogue filters, hash + pathname parser
│   ├── projectLoader.ts        # import.meta.glob dynamic loader with in-memory cache
│   ├── catalogueEngine.ts      # Summary-based filtering & sorting engine
│   ├── contact.ts              # Timeout, abort, HTTP 429 & network error classification
│   ├── lruCache.ts             # Capacity-bounded LRU cache used by AETHER lab
│   └── urlValidation.ts        # Safe http/https external URL validator
└── tests/                      # Vitest + React Testing Library specs
tests/e2e/                      # Playwright E2E, responsive clipping & axe WCAG AA specs
```

## Technology Stack

- React 18 · TypeScript 5.8 · Tailwind CSS 3 · Vite 6 · Lucide React
- Vitest · React Testing Library · Playwright · axe-core
- GitHub Actions CI/CD (separate CI & production concurrency, weekly scheduled link check, Dependabot)

## Key Features

- **Route-preserving accessibility:** Skip link moves focus to `#main-content` without mutating hash routes.
- **URL-authoritative catalogue filtering:** `#catalogue?domain=...&tag=...&q=...&sort=...` syncs cleanly across refresh, sharing, back/forward, and returning from case studies.
- **Explicit System / Light / Dark & System / Reduced / Normal controls:** Persists only deliberate user overrides (`portfolio-theme-override`, `portfolio-motion-override`); honors OS changes live without refresh.
- **Strict Contact Form:** Native HTML5 email validation + JS-side validation, inline `aria-invalid`/`aria-describedby` messages, duplicate-submit ref guard, unmount abort, and typed timeout/429/network handling without claiming timed-out messages weren't delivered.
- **Code-split performance:** Lightweight summaries bundled upfront; all 18 full case studies and all 7 interactive labs load lazily in isolated chunks wrapped in `ErrorBoundary`.
- **Static SEO entry pages:** `npm run build` automatically generates `/projects/<slug>/index.html` for all 18 projects with unique metadata, canonical URLs, JSON-LD, prerendered summary HTML, and `sitemap.xml`.
- **Strict CSP:** External `public/theme-init.js` allows `script-src 'self'` with no `unsafe-inline` scripts in `vercel.json`.

## Setup & Commands

Requires **Node.js >= 22.6**.

```bash
npm ci
npm run dev              # http://localhost:5173
npm run lint             # ESLint (--max-warnings 0)
npm run typecheck        # tsc --noEmit
npm test                 # Vitest unit & component tests
npm run build            # Typecheck + Vite build + static SEO/sitemap generation
npm run test:e2e         # Playwright + axe checks (run `npx playwright install chromium` once)
npm run check:links      # Checks active URLs from normalized data modules
```

### Environment Variables

- `VITE_BASE_PATH` — Asset base path (`/` for Vercel default; `/Anurag-Portfolio/` for GitHub Pages).
- `PLAYWRIGHT_BASE_PATH` — Base path used by Playwright (`/` or `/Anurag-Portfolio/`).

No secret keys or credentials are required or exposed in `VITE_*` variables.

## Project Data & Evidence Management

Every project metric carries an explicit `evidenceStatus`:

- `measured` — Supported by a benchmark/check with `methodology`, `measuredAt`, and `evidenceUrl`.
- `published` — Backed by a peer-reviewed or published paper URL.
- `documented` — Documented directly in the project's repository README or source code.
- `simulated` — Illustrative or sample-data demonstration values.
- `target` — Design goal rather than a measured outcome.
- `unverified` — Legacy claim without an attached reproducible artifact or source.

Never assign `measured` or `documented` based on metric names or latency numbers alone.

### Adding a New Project

1. Add the slug to `ProjectSlug` in `src/types/portfolio.ts`.
2. Create `src/data/projectDetails/<slug>.ts` exporting `default: Project` with explicit `evidenceStatus` on every metric.
3. Add a matching entry to `src/data/projectSummaries.ts` (including concise `searchText`).
4. Run `npm run typecheck && npm test && npm run build && npm run check:links`. `scripts/generate-seo.mjs` will automatically generate `/projects/<slug>/index.html` and include it in `sitemap.xml`.

## Deployment

- **GitHub Pages:** `.github/workflows/deploy.yml` runs lint, typecheck, Vitest, production audit, Playwright Chromium tests against **both** `/` and `/Anurag-Portfolio/` builds, validates all required files (`index.html`, `theme-init.js`, résumé PDF, favicon, `robots.txt`, `sitemap.xml`, static project pages), deploys `dist/`, and runs a live smoke test.
- **Vercel:** Uses default `/` base path with security headers and strict CSP in `vercel.json`.

## Known Limitations

- Remaining 11 moderate dev-only advisories come from the legacy `eslint` 8 / `@typescript-eslint` 7 toolchain (fixing requires a breaking migration to ESLint 9/10 flat config).
- Automated HTTP checks cannot verify LinkedIn profiles (`HTTP 999` anti-bot response) or full runtime correctness of external live demos.
- Run `npx playwright install chromium` once locally before executing `npm run test:e2e`.

## License

MIT
