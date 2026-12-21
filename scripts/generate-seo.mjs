import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import esbuild from 'esbuild';

const require = createRequire(import.meta.url);
const CANONICAL_ORIGIN = 'https://drkanurag.github.io/Anurag-Portfolio';
const DIST_DIR = path.resolve('dist');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(INDEX_HTML_PATH)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const built = esbuild.buildSync({
  entryPoints: ['src/data/projectSummaries.ts'],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  write: false,
});
const mod = { exports: {} };
new Function('exports', 'require', 'module', built.outputFiles[0].text)(mod.exports, require, mod);
const { PROJECT_SUMMARIES } = mod.exports;

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const baseHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf8');

// Deterministic lastmod derived strictly from canonical project dates (never wall-clock Date)
const latestProjectDate = PROJECT_SUMMARIES.reduce(
  (max, p) => (p.lastUpdated && p.lastUpdated > max ? p.lastUpdated : max),
  '2026-01-01'
);

const sitemapUrls = [
  {
    loc: `${CANONICAL_ORIGIN}/`,
    lastmod: latestProjectDate,
    priority: '1.0',
  },
];

for (const project of PROJECT_SUMMARIES) {
  const canonicalUrl = `${CANONICAL_ORIGIN}/projects/${project.slug}/`;
  const pageTitle = `${project.title} — Case Study | Anurag Podder`;
  const description = project.tagline.slice(0, 180);

  const jsonLd =
    project.primaryDomain === 'Research'
      ? {
          '@context': 'https://schema.org',
          '@type': 'ScholarlyArticle',
          headline: project.title,
          description,
          url: canonicalUrl,
          author: { '@type': 'Person', name: 'Anurag Podder' },
          datePublished: project.lastUpdated,
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'SoftwareSourceCode',
          name: project.title,
          description,
          url: canonicalUrl,
          codeRepository: project.links?.github || undefined,
          programmingLanguage: project.tags.slice(0, 5),
          author: { '@type': 'Person', name: 'Anurag Podder' },
          dateModified: project.lastUpdated,
        };

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(pageTitle)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(pageTitle)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  );

  const prerendered = `<div id="root"><main style="max-width:760px;margin:4rem auto;padding:0 1rem;font-family:sans-serif;line-height:1.6"><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(project.subtitle)}</p><p>${escapeHtml(project.tagline)}</p><p>Domain: ${escapeHtml(project.primaryDomain)} · Status: ${escapeHtml(project.statusBadge)}</p></main></div>`;
  html = html.replace('<div id="root"></div>', prerendered);

  const outDir = path.join(DIST_DIR, 'projects', project.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');

  sitemapUrls.push({
    loc: canonicalUrl,
    lastmod: project.lastUpdated || latestProjectDate,
    priority: project.featured ? '0.9' : '0.7',
  });
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

// Write ONLY to dist/ — never dirty tracked public/ source files during builds
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(
  `Generated ${PROJECT_SUMMARIES.length} static project entry pages and dist/sitemap.xml (${sitemapUrls.length} URLs, root lastmod=${latestProjectDate}).`
);
