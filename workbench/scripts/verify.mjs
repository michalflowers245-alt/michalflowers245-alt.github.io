import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  validateCrossDeviceUrl,
  resolveEntryViewModel,
  filterEntries,
  summarizeCatalog
} from '../app.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_ROOT = path.resolve(ROOT, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp'
};

const TEXT_EXTS = new Set(['.html', '.css', '.js', '.mjs', '.json', '.md', '.svg', '.txt', '.gitignore']);

async function collectFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await collectFiles(full));
    else out.push(full);
  }
  return out;
}

async function run() {
  // 1. Syntax check app.js
  execFileSync(process.execPath, ['--check', path.join(ROOT, 'app.js')], { stdio: 'inherit' });
  console.log('PASS: app.js syntax check');

  // 2. Hygiene & secret / local-path / loopback scan across all workbench files
  const files = await collectFiles(ROOT);
  const secretRegexes = [
    /sk-[A-Za-z0-9]{20,}/,
    /ghp_[A-Za-z0-9]{20,}/,
    /BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY/
  ];
  let scannedText = 0;
  for (const fp of files) {
    const rel = path.relative(ROOT, fp);
    if (rel === 'scripts/verify.mjs' || rel === 'western-cooking/scripts/verify_static.mjs') continue;
    const ext = path.extname(fp).toLowerCase();
    if (!TEXT_EXTS.has(ext) && path.basename(fp) !== 'LICENSE') continue;
    const text = await readFile(fp, 'utf8');
    scannedText++;
    assert.equal(text.includes('/Users/'), false, `Found local /Users/ path in ${rel}`);
    for (const re of secretRegexes) {
      assert.equal(re.test(text), false, `Found secret-like pattern in ${rel}`);
    }
    if (rel.endsWith('.json')) {
      assert.equal(/127\.0\.0\.1|localhost|::1/i.test(text), false, `Found loopback address in ${rel}`);
    }
  }
  console.log(`PASS: hygiene scan across ${scannedText} text files (zero /Users/, zero secrets, zero loopback in JSON)`);

  // 3. Mobile HTML/CSS baseline checks
  const html = await readFile(path.join(ROOT, 'index.html'), 'utf8');
  const css = await readFile(path.join(ROOT, 'styles.css'), 'utf8');
  assert.match(html, /<meta\s+name="viewport"[^>]*width=device-width/i, 'Missing viewport meta');
  assert.ok(/@media\s*\(max-width:/.test(css), 'Missing mobile @media rules');
  console.log('PASS: mobile viewport & responsive CSS checks');

  // 4. URL validator unit assertions
  const rejected = [
    'http://127.0.0.1:4173/',
    'https://127.0.0.1:4173/',
    'http://localhost:4190/',
    'https://localhost:4190/',
    'https://0.0.0.0:8000/',
    'https://[::1]:5186/',
    'http://example.com/',
    'javascript:alert(1)',
    'file:///etc/passwd',
    'https://user:pass@example.com/'
  ];
  for (const bad of rejected) {
    assert.equal(validateCrossDeviceUrl(bad).ok, false, `Expected rejected URL: ${bad}`);
  }
  const accepted = validateCrossDeviceUrl('https://my-mac.tail1234.ts.net/ielts/');
  assert.equal(accepted.ok, true);
  assert.equal(accepted.normalized, 'https://my-mac.tail1234.ts.net/ielts/');
  assert.equal(validateCrossDeviceUrl('').empty, true);
  console.log(`PASS: URL validator rejected ${rejected.length} unsafe inputs and accepted valid HTTPS endpoint`);

  // 5. Catalog validation (real 13 entries: 5 live static + 8 private/local; 10 repos)
  const realCat = JSON.parse(await readFile(path.join(ROOT, 'catalog.json'), 'utf8'));
  const synCat = JSON.parse(await readFile(path.join(ROOT, 'catalog.synthetic.json'), 'utf8'));
  assert.equal(realCat.entries.length, 13, 'Real catalog must contain 13 entries');
  assert.equal(synCat.entries.length, 4, 'Synthetic catalog must contain 4 entries');

  const expectedLiveIds = new Map([
    ['personal-intro', 'https://michalflowers245-alt.github.io/'],
    ['healthy-western-cooking', 'https://michalflowers245-alt.github.io/workbench/western-cooking/'],
    ['photography-composition', 'https://michalflowers245-alt.github.io/workbench/photography-composition/'],
    ['cinder-moon', 'https://michalflowers245-alt.github.io/workbench/games/cinder-moon/'],
    ['do-not-answer', 'https://michalflowers245-alt.github.io/workbench/games/do-not-answer/']
  ]);

  for (const entry of realCat.entries) {
    const vm = resolveEntryViewModel(entry, {});
    if (expectedLiveIds.has(entry.id)) {
      assert.equal(vm.webLinkKind, 'public-live', `${entry.id} must be public-live`);
      assert.equal(vm.activeWebUrl, expectedLiveIds.get(entry.id));
    } else {
      assert.equal(vm.activeWebUrl, null, `${entry.id} must not claim a live URL without private endpoint`);
      assert.equal(vm.webLinkKind, 'none');
    }
    if (vm.sourceRepoUrl) {
      assert.ok(vm.sourceRepoUrl.startsWith('https://github.com/'), `Unexpected repoUrl: ${vm.sourceRepoUrl}`);
    }
  }
  const realStats = summarizeCatalog(realCat.entries, {});
  assert.deepEqual(realStats, { total: 13, live: 5, privateOrLocal: 8, repos: 10, holdOrCandidate: 0 });

  // Synthetic catalog checks
  const synStatsBefore = summarizeCatalog(synCat.entries, {});
  const synStatsAfter = summarizeCatalog(synCat.entries, { 'demo-private-wb': 'https://demo.tailnet.ts.net/app/' });
  assert.equal(synStatsBefore.live, 1);
  assert.equal(synStatsAfter.live, 2);
  assert.equal(filterEntries(synCat.entries, { group: '游戏' }).length, 1);
  assert.equal(filterEntries(synCat.entries, { query: 'Tailscale' }).length, 1);
  console.log('PASS: real (13 entries, 5 static-live, 10 repos) & synthetic (4 entries) catalog models, counters, and filters');

  // 6. Collect all required URLs across site root + 5 workbench sub-apps
  const urlsToCheck = new Set([
    '/',
    '/workbench/',
    '/workbench/styles.css',
    '/workbench/app.js',
    '/workbench/catalog.json',
    '/workbench/catalog.synthetic.json',
    '/workbench/western-cooking/',
    '/workbench/photography-composition/',
    '/workbench/games/cinder-moon/',
    '/workbench/games/do-not-answer/',
    '/workbench/games/do-not-answer/v1.html',
    '/workbench/games/do-not-answer/nighttide.html'
  ]);

  // 6a. Western cooking scripts & SVGs
  const wcFiles = await collectFiles(path.join(ROOT, 'western-cooking'));
  for (const fp of wcFiles) {
    const rel = path.relative(SITE_ROOT, fp).split(path.sep).join('/');
    if (rel.endsWith('.svg') || rel.endsWith('.js') || rel.endsWith('.css')) {
      urlsToCheck.add(`/${rel}`);
    }
  }

  // 6b. Photography composition CSS, JS & 100% of referenced image paths in data/
  const pcRoot = path.join(ROOT, 'photography-composition');
  const pcHtml = await readFile(path.join(pcRoot, 'index.html'), 'utf8');
  for (const m of pcHtml.matchAll(/(?:src|href)="\.\/([^"]+)"/g)) {
    urlsToCheck.add(`/workbench/photography-composition/${m[1]}`);
  }
  const pcDataFiles = await collectFiles(path.join(pcRoot, 'data'));
  let photoRefCount = 0;
  for (const fp of pcDataFiles) {
    if (!fp.endsWith('.js')) continue;
    const text = await readFile(fp, 'utf8');
    for (const m of text.matchAll(/assets\/images\/[^"'`\s)]+/g)) {
      photoRefCount++;
      urlsToCheck.add(`/workbench/photography-composition/${m[0]}`);
    }
  }
  assert.ok(photoRefCount >= 50, `Expected >=50 photography asset references, found ${photoRefCount}`);

  // 6c. Cinder Moon CSS, scripts & art/
  const cmRoot = path.join(ROOT, 'games/cinder-moon');
  const cmHtml = await readFile(path.join(cmRoot, 'index.html'), 'utf8');
  for (const m of cmHtml.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (!m[1].startsWith('http') && !m[1].startsWith('/')) {
      urlsToCheck.add(`/workbench/games/cinder-moon/${m[1]}`);
    }
  }
  const cmArtFiles = await collectFiles(path.join(cmRoot, 'art'));
  for (const fp of cmArtFiles) {
    const rel = path.relative(SITE_ROOT, fp).split(path.sep).join('/');
    urlsToCheck.add(`/${rel}`);
  }

  // 7. Ephemeral local HTTP serving test for SITE_ROOT
  const server = createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url || '/', 'http://127.0.0.1').pathname);
    let rel = pathname.replace(/^\/+/, '');
    if (!rel || pathname.endsWith('/')) rel = path.join(rel, 'index.html');
    const target = path.resolve(SITE_ROOT, rel);
    if (!target.startsWith(SITE_ROOT)) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    try {
      const body = await readFile(target);
      res.writeHead(200, { 'content-type': MIME[path.extname(target).toLowerCase()] || 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404).end('Not Found');
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    const { port } = server.address();
    const missing = [];
    for (const p of urlsToCheck) {
      const res = await fetch(`http://127.0.0.1:${port}${p}`);
      if (res.status !== 200) missing.push(`${res.status} ${p}`);
    }
    assert.deepEqual(missing, [], `Missing or failing static resources:\n${missing.join('\n')}`);
    console.log(`PASS: ephemeral HTTP serving returned 200 for all ${urlsToCheck.size} static resources (incl. ${photoRefCount} photography refs)`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }

  console.log('ALL HUB PORTAL CHECKS PASSED');
}

run().catch((err) => {
  console.error('FAIL:', err);
  process.exit(1);
});
