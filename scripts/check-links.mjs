import fs from 'node:fs';
import path from 'node:path';

const files = [
  'src/data/profile.ts',
  'src/data/newProjects.ts',
  'src/data/legacyProjectsRaw.ts',
  'src/data/research.ts',
  'src/data/experience.ts',
];

const urlSet = new Set();
const urlRegex = /https:\/\/[^\s'"`,)]+/g;

for (const file of files) {
  const fullPath = path.resolve(file);
  if (!fs.existsSync(fullPath)) continue;
  const content = fs.readFileSync(fullPath, 'utf8');
  const matches = content.match(urlRegex) || [];
  for (const m of matches) {
    // Skip dynamic endpoints or placeholder-like paths
    if (m.includes('formspree.io')) continue;
    urlSet.add(m.replace(/[.,;]+$/, ''));
  }
}

const urls = Array.from(urlSet).sort();
console.log(`Checking ${urls.length} external URLs...`);

const failures = [];
const warnings = [];

for (const url of urls) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'portfolio-link-check' },
    });
    if (res.status === 404 || res.status === 410) {
      failures.push(`${res.status} ${url}`);
    } else if (!res.ok && res.status !== 403 && res.status !== 405) {
      warnings.push(`${res.status} ${url}`);
    } else {
      console.log(`OK   ${res.status} ${url}`);
    }
  } catch (err) {
    warnings.push(`WARN ${url} (${err.name === 'AbortError' ? 'timeout' : err.message})`);
  } finally {
    clearTimeout(timeout);
  }
}

if (warnings.length > 0) {
  console.log('\nWarnings (non-fatal):');
  for (const w of warnings) console.log(`  ${w}`);
}

if (failures.length > 0) {
  console.error('\nBroken links detected:');
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}

console.log('\nLink check complete: no 404/410 links found.');
