import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { EXERCISES, GROUPS, GROUP_SLUGS, getRoutine } from '../dist/index.js';

const nonemptyString = value => typeof value === 'string' && value.trim().length > 0;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const nonemptyStrings = value => Array.isArray(value) && value.length > 0 && value.every(nonemptyString);
const positiveInteger = value => Number.isInteger(value) && value > 0;

test('el catálogo y los slugs publicados son únicos y válidos', () => {
  assert.equal(GROUP_SLUGS.length, 17);
  assert.equal(new Set(GROUP_SLUGS).size, GROUP_SLUGS.length);
  assert.ok(GROUP_SLUGS.every(slug => slugPattern.test(slug)));
  assert.equal(GROUPS.length, 17);
  assert.deepEqual(GROUPS.map(group => group.slug).sort(), [...GROUP_SLUGS].sort());
  assert.equal(GROUPS.filter(group => group.view === 'front').length, 9);
  assert.equal(GROUPS.filter(group => group.view === 'back').length, 8);
  const slugs = [...GROUPS, ...EXERCISES].map(item => item.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.ok(slugs.every(slug => slugPattern.test(slug)));
  const ids = [...GROUPS, ...EXERCISES].map(item => item.id);
  assert.ok(ids.every(nonemptyString));
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(GROUPS.map(group => group.seoDescription)).size, GROUPS.length);
  assert.equal(new Set(GROUPS.map(group => group.svgRegionId)).size, GROUPS.length);
  const files = readdirSync(new URL('../src/data/groups/', import.meta.url))
    .filter(filename => filename.endsWith('.ts'))
    .map(filename => filename.slice(0, -3));
  assert.deepEqual(files.sort(), GROUPS.map(group => group.slug).sort());
});

test('los nombres de ejercicios son únicos en todo el catálogo publicado', () => {
  const names = EXERCISES.map(exercise => exercise.name.trim().toLocaleLowerCase('es').replace(/\s+/g, ' '));
  assert.equal(new Set(names).size, names.length, 'Hay nombres de ejercicios duplicados');
});

test('las descripciones no comparten más del 60 % de sus frases', () => {
  const sentences = description => new Set(description
    .split(/[.!?…]+/u)
    .map(sentence => sentence.toLocaleLowerCase('es').replace(/[^\p{L}\p{N}]+/gu, ' ').trim())
    .filter(Boolean));
  for (const [index, first] of GROUPS.entries()) {
    const firstSentences = sentences(first.seoDescription);
    for (const second of GROUPS.slice(index + 1)) {
      const secondSentences = sentences(second.seoDescription);
      const shared = [...firstSentences].filter(sentence => secondSentences.has(sentence)).length;
      const similarity = shared / Math.min(firstSentences.size, secondSentences.size);
      assert.ok(similarity <= 0.6, `${first.slug}/${second.slug}: ${Math.round(similarity * 100)} % de frases compartidas`);
    }
  }
});

test('cada grupo publicado tiene datos completos y al menos seis ejercicios por modalidad', () => {
  assert.ok(GROUPS.length > 0);
  for (const group of GROUPS) {
    assert.ok(GROUP_SLUGS.includes(group.slug), group.slug);
    for (const value of [group.id, group.slug, group.name, group.shortDescription, group.seoDescription, group.svgRegionId]) {
      assert.ok(nonemptyString(value), group.slug);
    }
    assert.ok(['front', 'back'].includes(group.view), group.slug);
    assert.ok(nonemptyStrings(group.relatedSlugs), group.slug);
    assert.ok(group.relatedSlugs.every(slug => slug !== group.slug && GROUP_SLUGS.includes(slug)), group.slug);
    const words = group.seoDescription.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? [];
    assert.ok(words.length > 300, `${group.slug}: ${words.length} palabras`);
    for (const modality of ['home', 'gym']) {
      assert.ok(EXERCISES.filter(exercise => exercise.primaryGroup === group.slug && exercise.modality === modality).length >= 6,
        `${group.slug}: faltan ejercicios de ${modality}`);
      const availableLevels = new Set(EXERCISES.filter(exercise =>
        exercise.primaryGroup === group.slug && exercise.modality === modality).map(exercise => exercise.level));
      assert.deepEqual([...availableLevels].sort(), ['advanced', 'beginner', 'intermediate'], `${group.slug}/${modality}`);
      for (const level of ['beginner', 'intermediate', 'advanced']) {
        const routine = getRoutine(group.slug, modality, level);
        assert.ok(routine.exercises.length > 0, `${group.slug}: sin ejercicios para ${modality}/${level}`);
        assert.ok(routine.exercises.every(exercise => exercise.modality === modality && exercise.primaryGroup === group.slug));
      }
    }
  }
});

test('todas las relaciones apuntan a grupos publicados', () => {
  const publishedSlugs = new Set(GROUPS.map(group => group.slug));
  for (const group of GROUPS) {
    for (const slug of group.relatedSlugs) {
      assert.ok(publishedSlugs.has(slug), `${group.slug}: no existe ${slug}`);
    }
  }
  for (const exercise of EXERCISES) {
    for (const slug of exercise.secondaryGroups) {
      assert.ok(publishedSlugs.has(slug), `${exercise.slug}: no existe ${slug}`);
    }
  }
});

test('los textos de ejecución no se repiten entre ejercicios', () => {
  const seen = new Map();
  for (const field of ['steps', 'commonMistakes', 'tips']) {
    for (const exercise of EXERCISES) {
      for (const text of exercise[field]) {
        assert.ok(!seen.has(text), `${field}: ${exercise.slug} repite texto de ${seen.get(text)}`);
        seen.set(text, exercise.slug);
      }
    }
  }
});

test('los ejercicios tienen campos completos y referencias del catálogo', () => {
  for (const exercise of EXERCISES) {
    for (const value of [exercise.id, exercise.slug, exercise.name, exercise.primaryGroup]) {
      assert.ok(nonemptyString(value), exercise.slug);
    }
    assert.ok(GROUPS.some(group => group.slug === exercise.primaryGroup), exercise.slug);
    assert.ok(nonemptyStrings(exercise.secondaryGroups), exercise.slug);
    assert.ok(exercise.secondaryGroups.every(slug => slug !== exercise.primaryGroup && GROUP_SLUGS.includes(slug)), exercise.slug);
    assert.ok(['home', 'gym'].includes(exercise.modality), exercise.slug);
    assert.ok(['beginner', 'intermediate', 'advanced'].includes(exercise.level), exercise.slug);
    assert.ok(nonemptyStrings(exercise.equipment), exercise.slug);
    assert.ok(nonemptyStrings(exercise.steps) && exercise.steps.length >= 3 && exercise.steps.length <= 6, exercise.slug);
    assert.ok(nonemptyStrings(exercise.commonMistakes), exercise.slug);
    assert.ok(nonemptyStrings(exercise.tips), exercise.slug);
    assert.ok(positiveInteger(exercise.sets) && positiveInteger(exercise.restSeconds), exercise.slug);
    const value = exercise.repsOrDuration;
    assert.ok(value && (
      (value.type === 'reps' && positiveInteger(value.min) && positiveInteger(value.max) && value.min <= value.max) ||
      (value.type === 'time' && positiveInteger(value.seconds))
    ), exercise.slug);
  }
});
