// Writes the two route lists that postbuild.mjs turns into static pages and into the sitemap.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, ROOT } from './kernels.mjs';
import { PAGES, SITE, entityRoutes } from '../route-meta.mjs';

writeFileSync(join(ASSETS, 'search-indexes/sitemap-cortexia.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(([r]) => `  <url><loc>${SITE}/${r}</loc><changefreq>monthly</changefreq></url>`).join('\n')}
</urlset>
`);
const { entities } = JSON.parse(readFileSync(join(ROOT, 'public/data/index.json'), 'utf8'));
const routes = entities.map(([id, name, type]) => ({ id, name, type, route: `/${entityRoutes(id).routes[0]}`, alsoAt: entityRoutes(id).routes.slice(1).map((r) => `/${r}`) }));
writeFileSync(join(ASSETS, 'search-indexes/route-sitemap-all-entities.json'), `{"baseUrl":${JSON.stringify(SITE)},"entityRouteCount":${routes.length},"routes":[\n${routes.map((r) => JSON.stringify(r)).join(',\n')}\n]}\n`);
console.log(PAGES.length, 'pages,', routes.length, 'records');
