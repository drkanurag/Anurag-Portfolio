import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import esbuild from 'esbuild';

const require = createRequire(import.meta.url);
const DETAILS_DIR = path.resolve('src/data/projectDetails');
const OUTPUT_PATH = path.resolve('src/data/projectSummaries.ts');

function loadDetail(filePath) {
  const built = esbuild.buildSync({
    entryPoints: [filePath],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    write: false,
  });
  const mod = { exports: {} };
  new Function('exports', 'require', 'module', built.outputFiles[0].text)(mod.exports, require, mod);
  return mod.exports.default;
}

const files = fs
  .readdirSync(DETAILS_DIR)
  .filter((f) => f.endsWith('.ts'))
  .sort();

const projects = files.map((file) => loadDetail(path.join(DETAILS_DIR, file)));
projects.sort((a, b) => a.order - b.order);

const summaries = projects.map((p) => {
  const searchText = [
    p.title,
    p.shortTitle,
    p.subtitle,
    p.tagline,
    p.primaryDomain,
    p.maturity,
    p.statusBadge,
    ...(p.domains || []),
    ...(p.tags || []),
    p.caseStudy?.problem?.headline || '',
    p.caseStudy?.solution?.headline || '',
    ...((p.caseStudy?.technologyDecisions || []).map((t) => t.technology)),
    ...((p.heroMetrics || []).map((m) => `${m.label} ${m.value}`)),
  ]
    .join(' ')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

  return {
    slug: p.slug,
    order: p.order,
    featured: p.featured,
    ...(p.featuredRank ? { featuredRank: p.featuredRank } : {}),
    title: p.title,
    shortTitle: p.shortTitle,
    subtitle: p.subtitle,
    tagline: p.tagline,
    primaryDomain: p.primaryDomain,
    domains: p.domains,
    tags: p.tags,
    statusBadge: p.statusBadge,
    maturity: p.maturity,
    lastUpdated: p.lastUpdated,
    ...(p.personalContribution ? { personalContribution: p.personalContribution } : {}),
    accentColor: p.accentColor,
    interactiveDemoType: p.interactiveDemoType,
    links: p.links,
    heroMetrics: p.heroMetrics,
    architecturePatternName: p.caseStudy?.architecture?.patternName || '',
    architectureSummary: p.caseStudy?.architecture?.summary || '',
    searchText,
  };
});

const out = `// Auto-generated from src/data/projectDetails/*.ts via scripts/generate-summaries.mjs.\n// Do not edit directly; run: npm run generate:summaries\nimport type { ProjectSummary } from '../types/portfolio';\n\nexport const PROJECT_SUMMARIES: readonly ProjectSummary[] = ${JSON.stringify(summaries, null, 2)};\n`;

fs.writeFileSync(OUTPUT_PATH, out, 'utf8');
console.log(`Generated projectSummaries.ts from ${summaries.length} authoritative detail modules.`);
