// Post-build verification & static SPA route pre-emission for GitHub Pages (GITHUB_PAGES_DEPLOYMENT §3).
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, SITE, entityRoutes } from './route-meta.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const required = ['index.html', '404.html', '.nojekyll', 'data/manifest.json', 'data/index.json', 'data/kg.json'];
for (const rel of required) {
  const full = join(dist, rel);
  if (!existsSync(full)) {
    console.error(`[postbuild] Missing required artifact: dist/${rel}`);
    process.exit(1);
  }
}

// Pre-emit an index.html for every client route and record permalink, so direct navigation on GitHub Pages
// returns HTTP 200 instead of 404.html. Each copy carries its own title, description and share image.
const template = readFileSync(join(dist, 'index.html'), 'utf-8');
const escape = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const shorten = (t) => (t.length <= 200 ? t : `${t.slice(0, 197).replace(/\s+\S*$/, '')}…`);
const metaBlock = /<!-- page-meta -->[\s\S]*?<!-- \/page-meta -->/;
if (!metaBlock.test(template)) {
  console.error('[postbuild] index.html has no page-meta block');
  process.exit(1);
}

function emit(route, title, description, image, canonical = route) {
  if (!existsSync(join(dist, 'assets', image))) {
    console.error(`[postbuild] Missing share image: ${image}`);
    process.exit(1);
  }
  const t = escape(title), d = escape(shorten(description));
  const html = template.replace(metaBlock, () => `<title>${t}</title>
    <meta name="description" content="${d}" />
    <link rel="canonical" href="${SITE}/${canonical}" />
    <meta property="og:site_name" content="CORTEXIA" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:url" content="${SITE}/${canonical}" />
    <meta property="og:image" content="${SITE}/assets/${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />`);
  mkdirSync(join(dist, route), { recursive: true });
  writeFileSync(join(dist, route, 'index.html'), html, 'utf-8');
}

const lists = join(dist, 'assets/search-indexes');
const listed = [...readFileSync(join(lists, 'sitemap-cortexia.xml'), 'utf-8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].slice(SITE.length + 1));
const records = JSON.parse(readFileSync(join(lists, 'route-sitemap-all-entities.json'), 'utf-8')).routes;
const entities = JSON.parse(readFileSync(join(dist, 'data/index.json'), 'utf-8')).entities ?? [];
if (listed.join() !== PAGES.map(([r]) => r).join() || records.map((r) => r.id).join() !== entities.map((e) => e[0]).join()) {
  console.error('[postbuild] The route lists are out of date. Run: node scripts/assets/gen-routes.mjs');
  process.exit(1);
}

let emittedRoutes = 0;
for (const [route, title, description, image] of PAGES) { emit(route, title, description, image); emittedRoutes++; }
for (const [id, name, , , definition] of entities) {
  if (!/^[A-Za-z0-9._-]+$/.test(id)) continue;
  const { routes, image } = entityRoutes(id);
  for (const route of routes) { emit(route, `${name} · CORTEXIA`, definition || name, image, routes[0]); emittedRoutes++; }
}
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...listed.map((r) => `/${r}`), ...records.map((r) => r.route)].map((r) => `<url><loc>${SITE}${r}</loc></url>`).join('\n')}
</urlset>
`);

let fileCount = 0;
let totalBytes = 0;
const maxFileBytes = 25 * 1024 * 1024;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else {
      fileCount++;
      totalBytes += st.size;
      if (st.size > maxFileBytes) {
        console.error(`[postbuild] File exceeds 25 MB GitHub Pages safety limit: ${p} (${st.size} bytes)`);
        process.exit(1);
      }
    }
  }
}

walk(dist);
console.log(`[postbuild] Verified ${fileCount} files (${emittedRoutes} static routes) in dist/ (${(totalBytes / (1024 * 1024)).toFixed(2)} MB total).`);
