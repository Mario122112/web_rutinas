import assert from 'node:assert/strict';
import test from 'node:test';
import { GUIDES } from '../src/app/features/guides/guide-data.ts';

const body = guide => guide.sections.flatMap(section => [
  ...section.paragraphs, ...(section.list ?? []),
  ...(section.questions ?? []).flatMap(item => [item.question, item.answer])
]).join(' ');
const sentences = guide => new Set(body(guide)
  .split(/[.!?…]+/u)
  .map(sentence => sentence.toLocaleLowerCase('es').replace(/[^\p{L}\p{N}]+/gu, ' ').trim())
  .filter(Boolean));

test('cada guía tiene más de 900 palabras de contenido útil', () => {
  for (const guide of GUIDES) {
    const words = body(guide).match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? [];
    assert.ok(words.length > 900, `${guide.slug}: ${words.length} palabras`);
  }
});

test('los títulos y slugs son únicos y las fechas son válidas', () => {
  const titles = GUIDES.map(guide => guide.title.trim().toLocaleLowerCase('es').replace(/\s+/g, ' '));
  assert.equal(new Set(titles).size, GUIDES.length);
  assert.equal(new Set(GUIDES.map(guide => guide.slug)).size, GUIDES.length);
  for (const guide of GUIDES) {
    for (const date of [guide.published, guide.modified].filter(Boolean)) {
      assert.match(date, /^\d{4}-\d{2}-\d{2}$/, guide.slug);
      const parsed = new Date(`${date}T00:00:00Z`);
      assert.ok(!Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === date, guide.slug);
    }
    if (guide.modified) assert.ok(guide.modified >= guide.published, guide.slug);
  }
});

test('las guías no comparten frases y su similitud no supera el 60 por ciento', () => {
  for (const [index, first] of GUIDES.entries()) {
    const firstSentences = sentences(first);
    for (const second of GUIDES.slice(index + 1)) {
      const secondSentences = sentences(second);
      const shared = [...firstSentences].filter(sentence => secondSentences.has(sentence));
      const similarity = shared.length / Math.min(firstSentences.size, secondSentences.size);
      assert.ok(similarity <= 0.6, `${first.slug}/${second.slug}: ${Math.round(similarity * 100)} % de frases compartidas`);
      assert.equal(shared.length, 0, `${first.slug}/${second.slug}: frases repetidas: ${shared.join('; ')}`);
    }
  }
});
