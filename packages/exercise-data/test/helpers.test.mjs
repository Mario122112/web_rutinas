import test from 'node:test';
import assert from 'node:assert/strict';
import {
  adjustForLevel, getExercise, getGroup, getGroupsByView, getRoutine,
  EXERCISES, GROUPS, GROUP_SLUGS
} from '../dist/index.js';

test('las búsquedas recorren el catálogo y sus ejercicios', () => {
  for (const slug of GROUP_SLUGS) {
    assert.equal(getGroup(slug), GROUPS.find(group => group.slug === slug));
  }
  for (const exercise of EXERCISES) {
    assert.equal(getExercise(exercise.slug), exercise);
  }
  assert.equal(getGroup('__inexistente__'), undefined);
  assert.equal(getExercise('__inexistente__'), undefined);
  for (const view of ['front', 'back']) {
    assert.deepEqual(getGroupsByView(view), GROUPS.filter(group => group.view === view));
  }
  assert.throws(() => getGroupsByView('invalid'), RangeError);
});

test('las rutinas filtran modalidad y dificultad y rechazan entradas inválidas', () => {
  const order = { beginner: 0, intermediate: 1, advanced: 2 };
  for (const group of GROUPS) {
    for (const modality of ['home', 'gym']) {
      for (const level of Object.keys(order)) {
        const routine = getRoutine(group.slug, modality, level);
        const expected = EXERCISES.filter(exercise => exercise.primaryGroup === group.slug &&
          exercise.modality === modality && order[exercise.level] <= order[level]);
        assert.deepEqual(routine.exercises, expected.map(exercise => adjustForLevel(exercise, level)));
        assert.ok(routine.exercises.every(exercise => exercise.modality === modality));
      }
    }
    assert.throws(() => getRoutine(group.slug, 'otro', 'beginner'), RangeError);
    assert.throws(() => getRoutine(group.slug, 'home', 'otro'), RangeError);
  }
  assert.throws(() => getRoutine('__inexistente__', 'home', 'beginner'), RangeError);
});

test('ajusta repeticiones, series y descanso sin mutar el ejercicio base', () => {
  assert.ok(EXERCISES.length > 0);
  const original = {
    ...EXERCISES[0], sets: 3, restSeconds: 90,
    repsOrDuration: { type: 'reps', min: 6, max: 12 }
  };
  const before = structuredClone(original);
  const beginner = adjustForLevel(original, 'beginner');
  assert.equal(beginner.sets, 2);
  assert.deepEqual(beginner.repsOrDuration, { type: 'reps', min: 4, max: 10 });
  assert.equal(beginner.restSeconds, 105);
  const advanced = adjustForLevel(original, 'advanced');
  assert.equal(advanced.sets, 4);
  assert.deepEqual(advanced.repsOrDuration, { type: 'reps', min: 8, max: 14 });
  assert.equal(advanced.restSeconds, 75);
  assert.deepEqual(adjustForLevel(original, 'intermediate'), original);
  assert.deepEqual(original, before);
  assert.throws(() => adjustForLevel(original, 'otro'), RangeError);
});

test('aplica límites y soporta ejercicios medidos por tiempo', () => {
  assert.ok(EXERCISES.length > 0);
  const timed = { ...EXERCISES[0], sets: 1, restSeconds: 60, repsOrDuration: { type: 'time', seconds: 4 } };
  assert.deepEqual(adjustForLevel(timed, 'beginner').repsOrDuration, { type: 'time', seconds: 1 });
  assert.equal(adjustForLevel(timed, 'beginner').sets, 1);
  assert.deepEqual(adjustForLevel(timed, 'advanced').repsOrDuration, { type: 'time', seconds: 9 });
  assert.equal(adjustForLevel(timed, 'advanced').restSeconds, 60);
  assert.equal(adjustForLevel({ ...timed, sets: 5 }, 'advanced').sets, 5);
});
