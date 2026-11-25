import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { SITE_URL } from '../src/app/core/site-config.ts';
import { LEGAL_CONFIG } from '../src/app/core/legal-config.ts';
import { ADS_ENABLED, ADSENSE_PUBLISHER_ID, AD_SLOTS, CONSENT_PROVIDER, OPEN_TCF_PREFERENCES, adsConfigError } from '../src/app/core/ads-config.ts';
import { LEGAL_PAGES } from '../src/app/features/legal/legal-pages.ts';
import { GUIDES } from '../src/app/features/guides/guide-data.ts';

const marker = /fictici|por\s+(sustituir|definir)|placeholder|xxxxxxxx|pendiente/i;
const validText = value => typeof value === 'string' && value.trim().length > 0 && !marker.test(value);
const validDate = value => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
};

export function publishErrors({ siteUrl, legal, ads, adsTxt }) {
  const errors = [];
  try {
    const url = new URL(siteUrl);
    if (!['http:', 'https:'].includes(url.protocol) || url.origin !== siteUrl ||
        url.username || url.password || /(^|\.)(example\.(com|org|net)|localhost)$/.test(url.hostname) ||
        url.hostname.endsWith('.invalid')) errors.push('SITE_URL debe ser el origen público real.');
  } catch {
    errors.push('SITE_URL debe ser un origen absoluto válido.');
  }
  for (const [field, label] of Object.entries({
    holder: 'Titular', taxId: 'NIF/CIF', address: 'Domicilio',
    contactRetention: 'Conservación del correo', serverLogRetention: 'Conservación de registros',
    contactLegalBasis: 'Base legal de contacto'
  })) if (!validText(legal[field])) errors.push(`${label}: sustituye el marcador.`);
  if (!validText(legal.email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(legal.email) ||
      /@(?:[^@]+\.)?(?:invalid|example\.(?:com|org|net))$/i.test(legal.email)) {
    errors.push('Correo de contacto: sustituye el marcador.');
  }
  for (const page of LEGAL_PAGES) {
    if (!validDate(legal.updated?.[page.slug])) errors.push(`${page.slug}: configura una fecha real de actualización (AAAA-MM-DD).`);
  }
  if (ads.enabled) {
    const error = adsConfigError(ads);
    if (error) errors.push(error);
    for (const placement of Object.keys(AD_SLOTS)) {
      if (!/^\d+$/.test(ads.slots?.[placement] ?? '')) errors.push(`Slot ${placement}: sustituye el marcador.`);
    }
    const publisher = typeof ads.publisherId === 'string' ? ads.publisherId.replace(/^ca-/, '') : '';
    const expected = ['google.com', publisher, 'DIRECT', 'f08c47fec0942fa0'];
    const active = typeof adsTxt === 'string' && adsTxt.split(/\r?\n/).some(line => {
      if (line.trimStart().startsWith('#')) return false;
      const parts = line.split(',').map(part => part.trim());
      return parts.length === expected.length && parts.every((part, index) => part === expected[index]);
    });
    if (!active) errors.push('ads.txt: activa la línea correspondiente al ID de editor.');
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  console.warn(`Antes de publicar, revisa las fechas reales de todas las guías:\n${GUIDES.map(guide =>
    `- ${guide.slug}: publicación ${guide.published}${guide.modified ? `; modificación ${guide.modified}` : ''}`).join('\n')}`);
  const errors = publishErrors({
    siteUrl: SITE_URL, legal: LEGAL_CONFIG,
    adsTxt: ADS_ENABLED ? readFileSync(new URL('../public/ads.txt', import.meta.url), 'utf8') : '',
    ads: {
      enabled: ADS_ENABLED, publisherId: ADSENSE_PUBLISHER_ID, slots: AD_SLOTS,
      consentProvider: CONSENT_PROVIDER, openTcfPreferences: OPEN_TCF_PREFERENCES
    }
  });
  if (errors.length) {
    console.error(`Publicación bloqueada:\n- ${errors.join('\n- ')}`);
    process.exitCode = 1;
  } else console.log('Configuración de publicación validada; revisa también los textos con un profesional.');
}
