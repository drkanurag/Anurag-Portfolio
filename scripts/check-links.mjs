import esbuild from 'esbuild';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

function loadModule(entryPoint) {
  const built = esbuild.buildSync({
    entryPoints: [entryPoint],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    write: false,
  });
  const mod = { exports: {} };
  new Function('exports', 'require', 'module', built.outputFiles[0].text)(mod.exports, require, mod);
  return mod.exports;
}

const { PROFILE_DATA } = loadModule('src/data/profile.ts');
const { TIMELINE_ITEMS } = loadModule('src/data/experience.ts');
const { BLUME_RESEARCH_DATA } = loadModule('src/data/research.ts');
const { PROJECT_SUMMARIES } = loadModule('src/data/projectSummaries.ts');

const urlSet = new Set();

function addUrl(raw) {
  if (!raw || typeof raw !== 'string') return;
  const trimmed = raw.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return;
  if (trimmed.includes('formspree.io')) return;
  urlSet.add(trimmed);
}

// Collect ONLY active normalized links (never regex-scan dead code or comments)
Object.values(PROFILE_DATA.contacts || {}).forEach(addUrl);
for (const item of TIMELINE_ITEMS) {
  addUrl(item.link?.url);
}
addUrl(BLUME_RESEARCH_DATA.publicationUrl);
addUrl(BLUME_RESEARCH_DATA.pdfDownloadUrl);
for (const proj of PROJECT_SUMMARIES) {
  addUrl(proj.links?.github);
  addUrl(proj.links?.liveDemo);
  addUrl(proj.links?.secondaryDemo);
  addUrl(proj.links?.paperUrl);
  addUrl(proj.links?.paperPdfUrl);
  for (const m of proj.heroMetrics || []) {
    addUrl(m.evidenceUrl);
  }
}

const urls = Array.from(urlSet).sort();
console.log(`Checking ${urls.length} active URLs from normalized data (concurrency=5)...`);

async function attemptRequest(url, method) {
  return fetch(url, {
    method,
    redirect: 'follow',
    signal: AbortSignal.timeout(10000),
    headers: { 'User-Agent': 'portfolio-link-check' },
  });
}

async function checkUrl(url) {
  let lastError = null;

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      let response = await attemptRequest(url, 'HEAD');
      if (response.status === 403 || response.status === 405) {
        response = await attemptRequest(url, 'GET');
        await response.body?.cancel();
      }

      if (response.status === 404 || response.status === 410) {
        return { url, status: 'broken', httpStatus: response.status };
      }
      if (response.status === 429) {
        return { url, status: 'rate-limited', httpStatus: response.status };
      }
      if (response.status === 401 || response.status === 403) {
        return { url, status: 'auth-restricted', httpStatus: response.status };
      }
      if (response.status >= 500) {
        if (attempt < 2) continue;
        return { url, status: 'temporarily-unavailable', httpStatus: response.status };
      }
      if (!response.ok) {
        return { url, status: 'inconclusive', httpStatus: response.status };
      }
      return { url, status: 'reachable', httpStatus: response.status };
    } catch (err) {
      lastError = err;
      if (attempt < 2) continue;
    }
  }

  return {
    url,
    status: 'temporarily-unavailable',
    reason: lastError?.name === 'TimeoutError' ? 'timeout' : lastError?.message || 'network error',
  };
}

const results = [];
const CONCURRENCY = 5;
for (let i = 0; i < urls.length; i += CONCURRENCY) {
  const batch = urls.slice(i, i + CONCURRENCY);
  const settled = await Promise.all(batch.map(checkUrl));
  results.push(...settled);
}

const byStatus = {};
for (const r of results) {
  byStatus[r.status] = (byStatus[r.status] || 0) + 1;
  const code = r.httpStatus ? `HTTP ${r.httpStatus}` : r.reason || '';
  console.log(`${r.status.padEnd(24)} ${code.padEnd(10)} ${r.url}`);
}

console.log('\nSummary:', byStatus);

const broken = results.filter((r) => r.status === 'broken');
if (broken.length > 0) {
  console.error('\nBroken links detected (404/410):');
  for (const b of broken) console.error(`  ${b.httpStatus} ${b.url}`);
  process.exit(1);
}

console.log('\nNote: HTTP 200 confirms reachability only, not full runtime correctness.');
