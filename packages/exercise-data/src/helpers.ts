import { EXERCISES, GROUPS } from './data/index.js';
import type { BodyView, Exercise, Level, Modality, MuscleGroup, Routine } from './types.js';

const LEVEL_ORDER: Record<Level, number> = {
  beginner: 0,
  intermediate: 1,
  advanced: 2
};

function assertLevel(level: Level): void {
  if (!Object.hasOwn(LEVEL_ORDER, level)) {
    throw new RangeError(`Nivel desconocido: ${level}`);
  }
}

export function getGroup(slug: string): MuscleGroup | undefined {
  return GROUPS.find(group => group.slug === slug);
}

export function getGroupsByView(view: BodyView): readonly MuscleGroup[] {
  if (view !== 'front' && view !== 'back') {
    throw new RangeError(`Vista desconocida: ${view}`);
  }
  return GROUPS.filter(group => group.view === view);
}

export function getExercise(slug: string): Exercise | undefined {
  return EXERCISES.find(exercise => exercise.slug === slug);
}

export function adjustForLevel(exercise: Exercise, level: Level): Exercise {
  assertLevel(level);
  if (level === 'intermediate') return { ...exercise, repsOrDuration: { ...exercise.repsOrDuration } };

  const beginner = level === 'beginner';
  const repsOrDuration = exercise.repsOrDuration.type === 'reps'
    ? {
        type: 'reps' as const,
        min: Math.max(1, exercise.repsOrDuration.min + (beginner ? -2 : 2)),
        max: Math.max(1, exercise.repsOrDuration.max + (beginner ? -2 : 2))
      }
    : {
        type: 'time' as const,
        seconds: Math.max(1, exercise.repsOrDuration.seconds + (beginner ? -5 : 5))
      };

  return {
    ...exercise,
    sets: beginner ? Math.max(1, exercise.sets - 1) : Math.max(exercise.sets, Math.min(5, exercise.sets + 1)),
    repsOrDuration,
    restSeconds: beginner
      ? exercise.restSeconds + 15
      : Math.min(exercise.restSeconds, Math.max(75, exercise.restSeconds - 15))
  };
}

export function getRoutine(groupSlug: string, modality: Modality, level: Level): Routine {
  const group = getGroup(groupSlug);
  if (!group) throw new RangeError(`Grupo no disponible: ${groupSlug}`);
  if (modality !== 'home' && modality !== 'gym') {
    throw new RangeError(`Modalidad desconocida: ${modality}`);
  }
  assertLevel(level);
  return {
    group,
    modality,
    level,
    exercises: EXERCISES
      .filter(exercise => exercise.primaryGroup === groupSlug &&
        exercise.modality === modality &&
        LEVEL_ORDER[exercise.level] <= LEVEL_ORDER[level])
      .map(exercise => adjustForLevel(exercise, level))
  };
}
