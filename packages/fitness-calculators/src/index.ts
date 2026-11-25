export const TOOLS = [
  { slug: 'imc', name: 'Calculadora de IMC', description: 'Calcula el índice de masa corporal y conoce sus límites.' },
  { slug: 'calorias-macros', name: 'Calorías diarias y macros', description: 'Estima calorías y una distribución orientativa de macronutrientes.' },
  { slug: '1rm', name: 'Calculadora de 1RM estimado', description: 'Estima una repetición máxima y consulta porcentajes de trabajo.' },
  { slug: 'agua', name: 'Agua diaria orientativa', description: 'Calcula un intervalo orientativo de hidratación.' }
] as const;
export type ToolSlug = typeof TOOLS[number]['slug'];
export type ValidationError = { field: string; message: string };
export type Result<T> = { ok: true; value: T } | { ok: false; errors: ValidationError[] };
type BodyInput = { age: number; weight: number; height: number };
export type Sex = 'hombre' | 'mujer';
export type Activity = 'sedentario' | 'ligero' | 'moderado' | 'intenso' | 'muy-intenso';
export type Goal = 'mantener' | 'perder' | 'ganar';

const round = (value: number, precision: number): number => Math.round(value * precision) / precision;
function numberError(field: string, value: number, min: number, max: number, integer = false): ValidationError[] {
  return Number.isFinite(value) && value >= min && value <= max && (!integer || Number.isInteger(value))
    ? [] : [{ field, message: `Introduce ${integer ? 'un número entero' : 'un número'} entre ${min} y ${max}.` }];
}
function bodyErrors(input: BodyInput): ValidationError[] {
  return [
    ...numberError('age', input.age, 18, 100, true),
    ...numberError('weight', input.weight, 30, 300),
    ...numberError('height', input.height, 120, 230)
  ];
}

export function imc(input: BodyInput): Result<{ bmi: number; category: string; notice: string }> {
  const errors = bodyErrors(input);
  if (errors.length) return { ok: false, errors };
  const bmi = input.weight / (input.height / 100) ** 2;
  const category = bmi < 18.5 ? 'Bajo peso' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Sobrepeso'
    : bmi < 35 ? 'Obesidad I' : bmi < 40 ? 'Obesidad II' : 'Obesidad III';
  return { ok: true, value: {
    bmi: round(bmi, 10), category,
    notice: 'El IMC no distingue masa muscular de grasa y no es adecuado para menores, embarazadas ni deportistas de fuerza.'
  } };
}

const activityFactors: Record<Activity, number> = {
  sedentario: 1.2, ligero: 1.375, moderado: 1.55, intenso: 1.725, 'muy-intenso': 1.9
};
const goalFactors: Record<Goal, number> = { mantener: 1, perder: 0.85, ganar: 1.1 };
const proteinFactors: Record<Goal, number> = { mantener: 1.6, perder: 2, ganar: 1.8 };
export type CaloriesInput = BodyInput & { sex: Sex; activity: Activity; goal: Goal };
export type CaloriesResult = {
  basal: number; calories: number; protein: number; fat: number; carbohydrates: number;
  floorApplied: boolean; notices: string[];
};
export function caloriasMacros(input: CaloriesInput): Result<CaloriesResult> {
  const errors = bodyErrors(input);
  if (input.sex !== 'hombre' && input.sex !== 'mujer') errors.push({ field: 'sex', message: 'Selecciona una opción.' });
  if (!Object.hasOwn(activityFactors, input.activity)) errors.push({ field: 'activity', message: 'Selecciona una actividad.' });
  if (!Object.hasOwn(goalFactors, input.goal)) errors.push({ field: 'goal', message: 'Selecciona un objetivo.' });
  if (errors.length) return { ok: false, errors };
  const basal = 10 * input.weight + 6.25 * input.height - 5 * input.age + (input.sex === 'hombre' ? 5 : -161);
  const calculated = basal * activityFactors[input.activity] * goalFactors[input.goal];
  const floor = input.sex === 'hombre' ? 1500 : 1200;
  const calories = Math.round(Math.max(calculated, floor));
  const protein = round(input.weight * proteinFactors[input.goal] / 5, 1) * 5;
  const fat = round((calories * 0.25 / 9) / 5, 1) * 5;
  const remaining = calories - protein * 4 - fat * 9;
  if (remaining < 0) return { ok: false, errors: [{
    field: 'macros', message: 'Con estos datos, la proteína y la grasa superan las calorías estimadas. Consulta con un profesional para un cálculo personalizado.'
  }] };
  const floorApplied = calculated < floor;
  const notices = ['No es apto para embarazo, lactancia, menores ni enfermedades metabólicas sin consultar a un profesional.'];
  if (floorApplied) notices.push(`Se ha aplicado el mínimo de ${floor} kcal; no es una recomendación personalizada.`);
  return { ok: true, value: {
    basal: Math.round(basal), calories, protein, fat, carbohydrates: round((remaining / 4) / 5, 1) * 5,
    floorApplied, notices
  } };
}

export function oneRm(input: { weight: number; reps: number }): Result<{
  epley: number; brzycki: number; average: number;
  percentages: { percent: number; weight: number }[]; notice: string;
}> {
  const errors = [...numberError('weight', input.weight, 1, 500), ...numberError('reps', input.reps, 1, 12, true)];
  if (errors.length) return { ok: false, errors };
  const epley = input.weight * (1 + input.reps / 30);
  const brzycki = input.weight * 36 / (37 - input.reps);
  const average = (epley + brzycki) / 2;
  return { ok: true, value: {
    epley: round(epley, 10), brzycki: round(brzycki, 10), average: round(average, 10),
    percentages: [95, 90, 85, 80, 75, 70, 60].map(percent => ({
      percent, weight: round(average * percent / 100, 2)
    })),
    notice: input.reps > 10 ? 'Con más de 10 repeticiones la estimación es menos precisa.' : ''
  } };
}

export function agua(input: { weight: number; exerciseHours: number; heat: boolean }): Result<{
  minimum: number; maximum: number; notice: string;
}> {
  const errors = [...numberError('weight', input.weight, 30, 300), ...numberError('exerciseHours', input.exerciseHours, 0, 24)];
  if (typeof input.heat !== 'boolean') errors.push({ field: 'heat', message: 'Indica si hay calor.' });
  if (errors.length) return { ok: false, errors };
  const adjustment = 500 * input.exerciseHours + (input.heat ? 500 : 0);
  return { ok: true, value: {
    minimum: round((30 * input.weight + adjustment) / 1000, 10),
    maximum: round((35 * input.weight + adjustment) / 1000, 10),
    notice: 'Es una orientación, no una pauta individual. Algunas condiciones médicas requieren indicaciones distintas; consulta con un profesional.'
  } };
}
