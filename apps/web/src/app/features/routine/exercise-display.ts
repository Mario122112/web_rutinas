import { getGroup, type Exercise, type Level, type Modality, type MuscleGroup } from '@pagina-fitness/exercise-data';

export const LEVEL_LABELS: Record<Level, string> = {
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  advanced: 'Avanzado'
};

export function modalityLabel(modality: Modality): string {
  return modality === 'home' ? 'En casa' : 'En gimnasio';
}

export function formatAmount(amount: Exercise['repsOrDuration']): string {
  return amount.type === 'reps'
    ? `${amount.min}–${amount.max} repeticiones`
    : `${amount.seconds} segundos`;
}

export function requireGroup(slug: string): MuscleGroup {
  const group = getGroup(slug);
  if (!group) throw new Error(`El catálogo referencia un grupo inexistente: ${slug}`);
  return group;
}
