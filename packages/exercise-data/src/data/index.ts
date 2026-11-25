import { pecho, ejerciciosPecho } from './groups/pecho.js';
import { hombros, ejerciciosHombros } from './groups/hombros.js';
import { biceps, ejerciciosBiceps } from './groups/biceps.js';
import { triceps, ejerciciosTriceps } from './groups/triceps.js';
import { antebrazos, ejerciciosAntebrazos } from './groups/antebrazos.js';
import { abdominales, ejerciciosAbdominales } from './groups/abdominales.js';
import { oblicuos, ejerciciosOblicuos } from './groups/oblicuos.js';
import { lumbares, ejerciciosLumbares } from './groups/lumbares.js';
import { trapecio, ejerciciosTrapecio } from './groups/trapecio.js';
import { dorsales, ejerciciosDorsales } from './groups/dorsales.js';
import { hombrosPosteriores, ejerciciosHombrosPosteriores } from './groups/hombros-posteriores.js';
import { gluteos, ejerciciosGluteos } from './groups/gluteos.js';
import { cuadriceps, ejerciciosCuadriceps } from './groups/cuadriceps.js';
import { isquiotibiales, ejerciciosIsquiotibiales } from './groups/isquiotibiales.js';
import { aductores, ejerciciosAductores } from './groups/aductores.js';
import { gemelos, ejerciciosGemelos } from './groups/gemelos.js';
import { tibiales, ejerciciosTibiales } from './groups/tibiales.js';
import { ADDITIONAL_EXERCISES } from './additional-exercises.js';
import type { Exercise, MuscleGroup } from '../types.js';

export { GROUP_SLUGS } from './catalog.js';

export const GROUPS: readonly MuscleGroup[] = [
  pecho, hombros, biceps, triceps, antebrazos, abdominales, oblicuos, lumbares, trapecio,
  dorsales, hombrosPosteriores, gluteos, cuadriceps, isquiotibiales, aductores, gemelos, tibiales
];
export const EXERCISES: readonly Exercise[] = [
  ...ejerciciosPecho,
  ...ejerciciosHombros,
  ...ejerciciosBiceps,
  ...ejerciciosTriceps,
  ...ejerciciosAntebrazos,
  ...ejerciciosAbdominales,
  ...ejerciciosOblicuos,
  ...ejerciciosLumbares,
  ...ejerciciosTrapecio,
  ...ejerciciosDorsales,
  ...ejerciciosHombrosPosteriores,
  ...ejerciciosGluteos,
  ...ejerciciosCuadriceps,
  ...ejerciciosIsquiotibiales,
  ...ejerciciosAductores,
  ...ejerciciosGemelos,
  ...ejerciciosTibiales,
  ...ADDITIONAL_EXERCISES
];
