import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { LEGAL_PAGES } from '../src/app/features/legal/legal-pages.ts';
import { publishErrors } from './check-publish.mjs';
import { GUIDES } from '../src/app/features/guides/guide-data.ts';

const ready = () => ({
  siteUrl: 'https://sitio.prueba',
  legal: {
    holder: 'Entidad de prueba', taxId: 'ID-123', address: 'Dirección de prueba 1',
    email: 'contacto@dominio.prueba', contactRetention: 'Hasta finalizar la consulta',
    serverLogRetention: 'Durante un periodo definido', contactLegalBasis: 'Base documentada para la prueba',
    updated: Object.fromEntries(LEGAL_PAGES.map(page => [page.slug, '2026-01-15']))
  },
  ads: {
    enabled: false, publisherId: 'ca-pub-XXXXXXXXXXXXXXXX', consentProvider: 'none',
    openTcfPreferences: null, slots: { home: 'SLOT_HOME', routine: 'SLOT_ROUTINE', tool: 'SLOT_TOOL', exercise: 'SLOT_EXERCISE', guide: 'SLOT_GUIDE' }
  }
});

test('check:publish bloquea la configuración real con marcadores', () => {
  const result = spawnSync(process.execPath, [fileURLToPath(new URL('./check-publish.mjs', import.meta.url))], { encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Publicación bloqueada/);
  assert.match(result.stderr, /SITE_URL/);
  assert.match(result.stderr, /Titular/);
});

test('check:publish recuerda revisar las fechas de todas las guías', () => {
  const result = spawnSync(process.execPath, [fileURLToPath(new URL('./check-publish.mjs', import.meta.url))], { encoding: 'utf8' });
  assert.match(result.stderr, /revisa las fechas reales de todas las guías/i);
  for (const guide of GUIDES) {
    assert.ok(result.stderr.includes(`${guide.slug}: publicación ${guide.published}`), guide.slug);
  }
});

test('acepta datos de prueba completos y no exige IDs publicitarios si están desactivados', () => {
  assert.deepEqual(publishErrors(ready()), []);
});

test('rechaza cada dato legal obligatorio, las fechas inválidas y el dominio de ejemplo', () => {
  const value = ready();
  value.siteUrl = 'https://example.com';
  value.legal.holder = 'TITULAR FICTICIO POR SUSTITUIR';
  value.legal.email = 'contacto@ejemplo.invalid';
  value.legal.updated.contacto = '2026-02-31';
  const errors = publishErrors(value);
  for (const fragment of ['SITE_URL', 'Titular', 'Correo', 'contacto']) assert.ok(errors.some(error => error.includes(fragment)), fragment);
  for (const field of ['taxId', 'address', 'contactRetention', 'serverLogRetention', 'contactLegalBasis']) {
    const invalid = ready();
    invalid.legal[field] = '';
    assert.ok(publishErrors(invalid).length, field);
  }
});

test('con publicidad activa exige editor, CMP y todos los espacios reales', () => {
  const value = ready();
  value.ads.enabled = true;
  assert.ok(publishErrors(value).length > 1);
  value.ads.publisherId = 'ca-pub-1234567890123456';
  value.ads.consentProvider = 'tcf';
  value.ads.openTcfPreferences = () => {};
  value.ads.slots = { home: '1', routine: '2', tool: '3', exercise: '4', guide: '5' };
  value.adsTxt = 'google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0';
  assert.deepEqual(publishErrors(value), []);
  value.adsTxt = '# google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0';
  assert.ok(publishErrors(value).some(error => error.includes('ads.txt')));
  value.adsTxt = 'google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0';
  delete value.ads.slots.guide;
  assert.ok(publishErrors(value).some(error => error.includes('guide')));
});
