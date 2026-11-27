import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve, sep } from 'node:path';
import { JSDOM } from 'jsdom';

const { EXERCISES, GROUPS, getRoutine } = await import(process.argv[3]
  ? pathToFileURL(resolve(process.argv[3])).href
  : '@pagina-fitness/exercise-data');
const { TOOLS } = await import('@pagina-fitness/fitness-calculators');
const { PUBLISHED_ROUTES } = await import('../src/app/core/seo-routes.ts');
const { SITE_URL } = await import('../src/app/core/site-config.ts');
const { SITE_NAME } = await import('../src/app/core/site-config.ts');
const { LEGAL_CONFIG } = await import('../src/app/core/legal-config.ts');
const { LEGAL_PAGES } = await import('../src/app/features/legal/legal-pages.ts');
const { GUIDES } = await import('../src/app/features/guides/guide-data.ts');

const browser = process.argv[2]
  ? pathToFileURL(resolve(process.argv[2]) + sep)
  : new URL('../dist/web/browser/', import.meta.url);
const paths = new Set(PUBLISHED_ROUTES.map(route => route.path));
assert.equal(paths.size, 4 + LEGAL_PAGES.length + GUIDES.length + TOOLS.length + GROUPS.length * 2 + EXERCISES.length, 'Hay rutas duplicadas');
assert.equal(paths.size, PUBLISHED_ROUTES.length, 'Hay rutas duplicadas en el catálogo');

async function documentAt(path) {
  const html = await readFile(new URL(path, browser), 'utf8');
  return new JSDOM(html);
}
async function directories(path) {
  return (await readdir(new URL(path, browser), { withFileTypes: true }))
    .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
}
function checkLinks(document, selector, context) {
  const currentPath = context.startsWith('/') ? context : `/${context.replace(/index\.html$/, '').replace(/\/$/, '')}`;
  for (const link of document.querySelectorAll(selector)) {
    const href = link.getAttribute('href');
    assert.ok(href, `${context}: enlace sin href`);
    const url = new URL(href, `https://fitness.invalid${currentPath}`);
    if (url.origin !== 'https://fitness.invalid') continue;
    const path = url.pathname.replace(/\/$/, '') || '/';
    assert.ok(paths.has(path), `${context}: enlace inexistente ${href}`);
    assert.ok(!/^\s*(pulsa|haz clic|pincha)\s+aquí\s*$/i.test(link.textContent), `${context}: enlace poco descriptivo`);
  }
}

const sitemapText = await readFile(new URL('sitemap.xml', browser), 'utf8');
const sitemap = new JSDOM(sitemapText, { contentType: 'text/xml' });
const sitemapUrls = [...sitemap.window.document.querySelectorAll('url > loc')].map(node => node.textContent);
const expectedUrls = PUBLISHED_ROUTES.filter(route => route.indexable).map(route => SITE_URL + route.path);
assert.deepEqual([...sitemapUrls].sort(), [...expectedUrls].sort(), 'El sitemap no coincide con las rutas indexables');
assert.equal(sitemap.window.document.querySelectorAll('lastmod').length, 0);
assert.ok(sitemapUrls.every(url => new URL(url).origin === SITE_URL));
sitemap.window.close();
const robots = await readFile(new URL('robots.txt', browser), 'utf8');
assert.doesNotMatch(robots, /^Disallow:/m);
assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
const adsTxt = await readFile(new URL('ads.txt', browser), 'utf8');
assert.match(adsTxt, /^(?:#\s*google\.com, pub-XXXXXXXXXXXXXXXX|google\.com, pub-\d{16}), DIRECT, f08c47fec0942fa0\s*$/m);
assert.doesNotMatch(adsTxt, /^\s*google\.com,.*X+/m);
const titles = new Set();
const descriptions = new Set();
for (const route of PUBLISHED_ROUTES) {
  const file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}/index.html`;
  const page = await documentAt(file);
  const document = page.window.document;
  assert.equal(document.querySelectorAll('script[src*="pagead2.googlesyndication.com"], ins.adsbygoogle, .future-space').length, 0, `${file}: publicidad en SSR`);
  assert.equal(document.querySelectorAll('.ad-label').length, 0, `${file}: etiqueta publicitaria en SSR`);
  const slots = [...document.querySelectorAll('app-ad-slot')];
  assert.ok(slots.length <= 2, `${file}: máximo de dos espacios en móvil`);
  const expectedPlacement = ({ home: 'home', 'routine-home': 'routine', 'routine-gym': 'routine', exercise: 'exercise', tool: 'tool', guide: 'guide' })[route.kind];
  assert.equal(slots.length, expectedPlacement ? 1 : 0, `${file}: número de ubicaciones publicitarias`);
  for (const slot of slots) {
    assert.equal(slot.getAttribute('placement'), expectedPlacement, `${file}: ubicación publicitaria`);
    assert.equal(slot.children.length, 0, `${file}: el espacio prerenderizado debe estar vacío`);
    assert.ok(!slot.closest('form, .exercise-grid, .selectors, .routine-actions, app-body-map, app-rest-timer'), `${file}: espacio junto a un control`);
    const control = 'button, input, select, textarea, app-body-map, app-rest-timer, .selectors, .routine-actions';
    assert.ok(!slot.previousElementSibling?.matches(control) && !slot.nextElementSibling?.matches(control), `${file}: espacio hermano de un control`);
    if (expectedPlacement === 'home') {
      assert.equal(slot.previousElementSibling?.tagName, 'SECTION', `${file}: falta sección anterior`);
      assert.equal(slot.nextElementSibling?.tagName, 'SECTION', `${file}: falta sección posterior`);
    } else if (expectedPlacement === 'routine') {
      assert.ok(slot.previousElementSibling?.classList.contains('routine-section'), `${file}: debe ir tras los ejercicios`);
      assert.ok(slot.nextElementSibling?.classList.contains('about-group'), `${file}: debe ir antes de la descripción`);
    } else if (expectedPlacement === 'exercise') {
      assert.equal(slot.previousElementSibling?.getAttribute('aria-labelledby'), 'steps-title', `${file}: debe ir tras los pasos`);
    } else if (expectedPlacement === 'tool') {
      assert.ok(slot.parentElement?.classList.contains('editorial'), `${file}: fuera del texto editorial`);
      assert.equal(slot.nextElementSibling?.querySelector('h2')?.textContent, 'Preguntas frecuentes', `${file}: debe ir antes de preguntas frecuentes`);
    } else {
      assert.ok(slot.parentElement?.classList.contains('guide-content'), `${file}: fuera de la guía`);
      assert.equal(slot.previousElementSibling?.tagName, 'SECTION', `${file}: falta sección anterior`);
      assert.equal(slot.nextElementSibling?.tagName, 'SECTION', `${file}: falta sección posterior`);
    }
  }
  assert.equal(document.documentElement.lang, 'es', file);
  assert.equal(document.querySelectorAll('h1').length, 1, file);
  let heading = 0;
  for (const node of document.querySelectorAll('h1,h2,h3,h4,h5,h6')) {
    const level = Number(node.tagName[1]);
    assert.ok(level <= heading + 1, `${file}: salto de h${heading} a h${level}`);
    heading = level;
  }
  const title = document.title;
  const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
  assert.ok(title && title.length <= 60, `${file}: título de ${title.length} caracteres`);
  assert.ok(description && description.length >= 120 && description.length <= 160, `${file}: descripción de ${description?.length} caracteres`);
  assert.ok(!titles.has(title), `${file}: título duplicado ${title}`);
  assert.ok(!descriptions.has(description), `${file}: descripción duplicada`);
  titles.add(title);
  descriptions.add(description);
  const canonicals = document.querySelectorAll('link[rel="canonical"]');
  assert.equal(canonicals.length, 1, `${file}: canonical`);
  assert.equal(canonicals[0].getAttribute('href'), SITE_URL + route.path, `${file}: canonical incorrecto`);
  assert.equal(new URL(canonicals[0].getAttribute('href')).search, '', file);
  const robotsTag = document.querySelector('meta[name="robots"]')?.getAttribute('content');
  assert.equal(robotsTag, route.indexable ? undefined : 'noindex, follow', file);
  for (const [property, value] of Object.entries({
    'og:title': title, 'og:description': description, 'og:url': SITE_URL + route.path,
    'og:type': 'website', 'og:locale': 'es_ES', 'og:site_name': undefined,
    'og:image': `${SITE_URL}/social-card.svg`
  })) {
    const actual = document.querySelector(`meta[property="${property}"]`)?.getAttribute('content');
    assert.ok(actual, `${file}: falta ${property}`);
    if (value !== undefined) assert.equal(actual, value, `${file}: ${property}`);
  }
  assert.equal(document.querySelector('meta[name="twitter:card"]')?.getAttribute('content'), 'summary_large_image', file);
  for (const property of ['title', 'description', 'image']) {
    assert.ok(document.querySelector(`meta[name="twitter:${property}"]`)?.getAttribute('content'), `${file}: twitter:${property}`);
  }
  const scripts = document.querySelectorAll('script[type="application/ld+json"]');
  assert.equal(scripts.length, route.kind === 'guide' ? 2 : 1, `${file}: JSON-LD`);
  const schemas = [...scripts].map(script => JSON.parse(script.textContent));
  const schema = schemas[0];
  assert.equal(schema['@type'], route.kind === 'home' ? 'WebSite' : 'BreadcrumbList', file);
  if (schema.itemListElement) {
    for (const crumb of schema.itemListElement) assert.ok(expectedUrls.includes(crumb.item) || crumb.item === `${SITE_URL}/mis-rutinas`, file);
  }
  if (route.kind === 'guide') {
    const guide = GUIDES.find(item => item.slug === route.slug);
    assert.ok(guide, file);
    const article = schemas.find(item => item['@type'] === 'Article');
    assert.ok(article, `${file}: falta Article`);
    assert.equal(article.headline, guide.title, file);
    assert.equal(article.datePublished, guide.published, file);
    assert.match(article.datePublished, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(!Number.isNaN(Date.parse(`${article.datePublished}T00:00:00Z`)), file);
    assert.ok(article.datePublished <= new Date().toISOString().slice(0, 10), `${file}: fecha futura`);
    assert.equal(article.dateModified, guide.modified, file);
    assert.deepEqual(article.author, { '@type': 'Organization', name: SITE_NAME }, file);
    assert.deepEqual(article.publisher, { '@type': 'Organization', name: SITE_NAME }, file);
    assert.equal(article.mainEntityOfPage, SITE_URL + route.path, file);
    const words = document.querySelector('.guide-content')?.textContent.trim().split(/\s+/).length ?? 0;
    assert.ok(words > 900, `${file}: guía de ${words} palabras`);
  }
  if (route.kind === 'legal') {
    assert.ok(document.body.textContent.includes(LEGAL_CONFIG.updated[route.slug]), `${file}: fecha de actualización`);
    if (route.slug === 'aviso-legal' || route.slug === 'politica-privacidad') {
      for (const value of [LEGAL_CONFIG.holder, LEGAL_CONFIG.taxId, LEGAL_CONFIG.address, LEGAL_CONFIG.email]) {
        assert.ok(document.body.textContent.includes(value), `${file}: falta dato configurado`);
      }
    }
    if (route.slug === 'contacto') assert.ok(document.querySelector(`a[href="mailto:${LEGAL_CONFIG.email}"]`));
  }
  checkLinks(document, 'a[href]', route.path);
  assert.ok(document.querySelector('footer a[href="/herramientas"]'), `${file}: falta enlace en pie`);
  page.window.close();
}

assert.deepEqual(await directories('musculo/'), GROUPS.map(group => group.slug).sort());
assert.deepEqual(await directories('ejercicio/'), EXERCISES.map(exercise => exercise.slug).sort());
assert.deepEqual(await directories('herramientas/'), TOOLS.map(tool => tool.slug).sort());

const home = await documentAt('index.html');
const homeLinks = [...home.window.document.querySelectorAll('.group-list a')].map(link => link.getAttribute('href'));
assert.equal(homeLinks.length, GROUPS.length, 'La lista inicial debe contener todos los grupos');
assert.ok(home.window.document.querySelector('svg[role="img"]'), 'Falta el SVG en el HTML inicial');
for (const group of GROUPS) assert.ok(homeLinks.includes(`/musculo/${group.slug}`), `Falta ${group.slug}`);
assert.ok(home.window.document.querySelector('a[href="/herramientas"]'));
home.window.close();
const saved = await documentAt('mis-rutinas/index.html');
assert.equal(saved.window.document.querySelector('meta[name="robots"]')?.getAttribute('content'), 'noindex, follow');
assert.ok(saved.window.document.body.textContent.includes('Aún no tienes rutinas favoritas.'));
saved.window.close();
const toolIndex = await documentAt('herramientas/index.html');
assert.equal(toolIndex.window.document.querySelectorAll('h1').length, 1);
for (const tool of TOOLS) assert.ok(toolIndex.window.document.querySelector(`a[href="/herramientas/${tool.slug}"]`));
checkLinks(toolIndex.window.document, 'main a', 'herramientas');
toolIndex.window.close();
for (const tool of TOOLS) {
  const path = `herramientas/${tool.slug}/index.html`;
  const page = await documentAt(path);
  const document = page.window.document;
  assert.equal(document.querySelectorAll('h1').length, 1, path);
  assert.equal(document.querySelector('.result'), null, `${path}: resultado en SSR`);
  assert.ok([...document.querySelectorAll('input[type="number"]')].every(input => !input.value), `${path}: formulario con valores`);
  const words = document.querySelector('.editorial')?.textContent?.trim().split(/\s+/).length ?? 0;
  assert.ok(words > 300, `${path}: texto editorial de ${words} palabras`);
  assert.equal(document.querySelectorAll('.editorial h3').length, 4, path);
  checkLinks(document, 'main a', path);
  page.window.close();
}

for (const group of GROUPS) {
  assert.deepEqual(await directories(`musculo/${group.slug}/`), ['gimnasio']);
  for (const modality of ['home', 'gym']) {
    const path = `musculo/${group.slug}/${modality === 'gym' ? 'gimnasio/' : ''}index.html`;
    const page = await documentAt(path);
    const document = page.window.document;
    const label = modality === 'home' ? 'en casa' : 'en gimnasio';
    assert.equal(document.querySelectorAll('h1').length, 1, path);
    assert.equal(document.querySelector('h1')?.textContent, `Rutina de ${group.name} ${label}`, path);
    const cards = [...document.querySelectorAll('.exercise-card')];
    const expected = getRoutine(group.slug, modality, 'intermediate').exercises;
    assert.deepEqual(cards.map(card => card.getAttribute('data-exercise')).sort(), expected.map(exercise => exercise.slug).sort(), path);
    assert.ok(cards.every(card => card.getAttribute('data-modality') === modality), `${path}: modalidad incorrecta`);
    assert.equal(document.querySelector('.favorite')?.getAttribute('aria-pressed'), 'false', `${path}: favorito en SSR`);
    assert.ok([...document.querySelectorAll('.mark-done')].every(button => button.getAttribute('aria-pressed') === 'false'), `${path}: progreso en SSR`);
    checkLinks(document, '.exercise-card a, section a', path);
    page.window.close();
  }
}
for (const exercise of EXERCISES) {
  const path = `ejercicio/${exercise.slug}/index.html`;
  const page = await documentAt(path);
  const document = page.window.document;
  assert.equal(document.querySelectorAll('h1').length, 1, path);
  assert.equal(document.querySelector('h1')?.textContent, exercise.name, path);
  for (const image of document.querySelectorAll('.visual-frames img')) {
    const src = image.getAttribute('src');
    assert.ok(src && /^\/exercise-(?:(?:images|everkinetic)\/[a-z0-9-]+\/frame-[13]\.svg|illustrations\/[a-z0-9-]+\/frame-[13]\.webp|generated\/[a-z0-9-]+\/frame-[13]\.png)$/.test(src), `${path}: ruta de imagen inválida`);
    await readFile(new URL(src.slice(1), browser));
  }
  checkLinks(document, 'main a', path);
  page.window.close();
}
console.log(`Prerender verificado: ${paths.size} rutas, ${LEGAL_PAGES.length} páginas legales y ${GUIDES.length} guías.`);
