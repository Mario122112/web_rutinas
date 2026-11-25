export type Modality = 'home' | 'gym';
export type Level = 'beginner' | 'intermediate' | 'advanced';
export type BodyView = 'front' | 'back';

export interface MuscleGroup {
  id: string;
  slug: string;
  name: string;
  view: BodyView;
  shortDescription: string;
  seoDescription: string;
  relatedSlugs: readonly string[];
  svgRegionId: string;
}

export interface Exercise {
  id: string;
  slug: string;
  name: string;
  primaryGroup: string;
  secondaryGroups: readonly string[];
  modality: Modality;
  equipment: readonly string[];
  level: Level;
  sets: number;
  repsOrDuration: { type: 'reps'; min: number; max: number } | { type: 'time'; seconds: number };
  restSeconds: number;
  steps: readonly string[];
  commonMistakes: readonly string[];
  tips: readonly string[];
}

export interface Routine {
  group: MuscleGroup;
  modality: Modality;
  level: Level;
  exercises: readonly Exercise[];
}
