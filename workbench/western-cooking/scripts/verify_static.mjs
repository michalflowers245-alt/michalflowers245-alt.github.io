import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml'
};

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
  const files = await collectFiles(ROOT);

  // 1. Assert zero raster images (AI PNG/JPG/WEBP excluded)
  const rasterFiles = files.filter((fp) => /\.(png|jpe?g|webp|gif)$/i.test(fp));
  assert.equal(rasterFiles.length, 0, `Unexpected raster images in SVG-only candidate: ${rasterFiles.join(', ')}`);
  const svgFiles = files.filter((fp) => fp.endsWith('.svg'));
  assert.equal(svgFiles.length, 32, `Expected 32 SVGs, found ${svgFiles.length}`);
  console.log('PASS: zero raster images; 32 original SVG files present');

  // 2. Hygiene & JS syntax checks
  const secretRegexes = [
    /sk-[A-Za-z0-9]{20,}/,
    /ghp_[A-Za-z0-9]{20,}/,
    /BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY/
  ];
  for (const fp of files) {
    const rel = path.relative(ROOT, fp);
    if (rel === 'scripts/verify_static.mjs') continue;
    const text = await readFile(fp, 'utf8');
    assert.equal(text.includes('/Users/'), false, `Found local /Users/ path in ${rel}`);
    for (const re of secretRegexes) {
      assert.equal(re.test(text), false, `Found secret-like pattern in ${rel}`);
    }
    if (/\.(html|css|js|svg)$/.test(rel)) {
      assert.equal(/127\.0\.0\.1|localhost/i.test(text), false, `Found loopback address in ${rel}`);
      assert.equal(text.includes('assets/images/cases/'), false, `Found excluded AI case path in ${rel}`);
    }
    if (rel.endsWith('.js')) {
      execFileSync(process.execPath, ['--check', fp], { stdio: 'inherit' });
    }
  }
  console.log(`PASS: hygiene & syntax scan across ${files.length} files`);

  // 3. Load data scripts in exact index.html order inside a sandboxed vm context
  const loadOrder = [
    'assets/js/registry.js',
    'data/url-audit.js',
    'data/food-safety.js',
    'data/catalog.js',
    'data/guides.js',
    'data/categories/main-dishes.js',
    'data/categories/pasta-grains.js',
    'data/categories/salads-bowls.js',
    'data/categories/soups-starters.js',
    'data/categories/sides-sauces.js',
    'data/categories/brunch-light-desserts.js'
  ];

  const sandbox = { console, Math, Date, JSON, Object, Array, String, Number, Boolean, RegExp };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);

  for (const rel of loadOrder) {
    const code = await readFile(path.join(ROOT, rel), 'utf8');
    vm.runInContext(code, ctx, { filename: rel });
  }

  const reg = sandbox.WesternKitchenRegistry;
  assert.ok(reg, 'Missing WesternKitchenRegistry after loading scripts');
  const recipes = reg.getRecipes();
  assert.equal(recipes.length, 25, `Expected 25 recipes, found ${recipes.length}`);
  const warnings = reg.getValidationWarnings();
  assert.equal(warnings.length, 0, `Unexpected registry validation warnings: ${warnings.join('; ')}`);

  const referencedSvgs = new Set();
  for (const r of recipes) {
    assert.notEqual(r.imageType, 'ai-generated', `Recipe ${r.id} still marked ai-generated`);
    assert.ok(r.image && r.image.endsWith('.svg'), `Recipe ${r.id} image must be SVG: ${r.image}`);
    assert.equal(existsSync(path.join(ROOT, r.image)), true, `Missing image file for ${r.id}: ${r.image}`);
    referencedSvgs.add(r.image);
    if (r.secondaryDiagram?.path) {
      assert.ok(r.secondaryDiagram.path.endsWith('.svg'), `Secondary diagram must be SVG for ${r.id}`);
      assert.equal(existsSync(path.join(ROOT, r.secondaryDiagram.path)), true, `Missing secondary diagram for ${r.id}`);
      referencedSvgs.add(r.secondaryDiagram.path);
    }
    for (const d of r.relatedDiagrams || []) {
      assert.ok(d.path.endsWith('.svg'), `Related diagram must be SVG for ${r.id}: ${d.path}`);
      assert.equal(existsSync(path.join(ROOT, d.path)), true, `Missing related diagram for ${r.id}: ${d.path}`);
      referencedSvgs.add(d.path);
    }
  }
  console.log(`PASS: loaded 25 recipes in vm; verified ${referencedSvgs.size} unique SVG references exist on disk`);

  // 4. Verify ephemeral HTTP serving returns 200 for index, CSS, all JS, and all 32 SVGs
  const server = createServer(async (req, res) => {
    const pathname = new URL(req.url || '/', 'http://127.0.0.1').pathname;
    const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const target = path.resolve(ROOT, decodeURIComponent(rel));
    if (!target.startsWith(ROOT)) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    try {
      const body = await readFile(target);
      res.writeHead(200, { 'content-type': MIME[path.extname(target)] || 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404).end('Not Found');
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    const { port } = server.address();
    const httpTargets = [
      '/',
      '/assets/css/styles.css',
      ...loadOrder.map((r) => `/${r}`),
      '/assets/js/diagrams.js',
      '/assets/js/app.js',
      ...svgFiles.map((fp) => `/${path.relative(ROOT, fp)}`)
    ];
    for (const t of httpTargets) {
      const res = await fetch(`http://127.0.0.1:${port}${t}`);
      assert.equal(res.status, 200, `Expected HTTP 200 for ${t}, got ${res.status}`);
    }
    console.log(`PASS: ephemeral HTTP serving returned 200 for all ${httpTargets.length} static resources`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }

  console.log('ALL HEALTHY WESTERN COOKING STATIC CHECKS PASSED');
}

run().catch((err) => {
  console.error('FAIL:', err);
  process.exit(1);
});
