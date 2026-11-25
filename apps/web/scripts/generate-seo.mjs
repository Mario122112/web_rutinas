import { writeFile } from 'node:fs/promises';
import { PUBLISHED_ROUTES } from '../src/app/core/seo-routes.ts';
import { SITE_URL } from '../src/app/core/site-config.ts';

const site = new URL(SITE_URL);
if (!['https:', 'http:'].includes(site.protocol) || site.origin !== SITE_URL || site.username || site.password) {
  throw new Error('SITE_URL debe ser un origen absoluto sin barra final, ruta, credenciales ni parámetros.');
}
const escapeXml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const indexable = PUBLISHED_ROUTES.filter(route => route.indexable);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map(route => `  <url><loc>${escapeXml(SITE_URL + route.path)}</loc></url>`).join('\n')}\n</urlset>\n`;
const robots = `User-agent: *\nSitemap: ${SITE_URL}/sitemap.xml\n`;
const browser = new URL('../dist/web/browser/', import.meta.url);
await Promise.all([
  writeFile(new URL('sitemap.xml', browser), sitemap),
  writeFile(new URL('robots.txt', browser), robots)
]);
