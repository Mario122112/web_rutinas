import { test } from 'node:test';
import assert from 'node:assert/strict';
import { agua, caloriasMacros, imc, oneRm, TOOLS } from '../dist/index.js';

const body = { age: 30, weight: 70, height: 170 };
const calories = { ...body, sex: 'hombre', activity: 'moderado', goal: 'mantener' };
const value = result => { assert.equal(result.ok, true, JSON.stringify(result)); return result.value; };

test('IMC: cálculo manual y categorías sin redondear antes de clasificar', () => {
  // 70 / 1,70² = 24,221..., que se presenta como 24,2.
  assert.equal(value(imc(body)).bmi, 24.2);
  for (const [weight, category] of [[45, 'Bajo peso'], [50, 'Normal'], [70, 'Sobrepeso'], [85, 'Obesidad I'], [95, 'Obesidad II'], [110, 'Obesidad III']]) {
    assert.equal(value(imc({ age: 30, height: 160, weight })).category, category);
  }
  for (const [weight, category] of [[74, 'Normal'], [100, 'Sobrepeso'], [120, 'Obesidad I'], [140, 'Obesidad II'], [160, 'Obesidad III']]) {
    assert.equal(value(imc({ age: 30, height: 200, weight })).category, category);
  }
  assert.equal(value(imc({ ...body, weight: 72.2 })).category, 'Normal'); // 24,9827... se muestra como 25,0
});

test('Mifflin, actividad, objetivo y macros usan los coeficientes acordados', () => {
  // 700 + 1062,5 - 150 + 5 = 1617,5; por 1,55 = 2507,125 kcal.
  // Proteína 112 -> 110 g; grasa 2507*0,25/9 -> 70 g; resto -> 360 g.
  assert.deepEqual(value(caloriasMacros(calories)), {
    basal: 1618, calories: 2507, protein: 110, fat: 70, carbohydrates: 360,
    floorApplied: false, notices: ['No es apto para embarazo, lactancia, menores ni enfermedades metabólicas sin consultar a un profesional.']
  });
  assert.equal(value(caloriasMacros({ ...calories, goal: 'perder' })).protein, 140);
  assert.equal(value(caloriasMacros({ ...calories, goal: 'ganar' })).protein, 125);
  assert.equal(value(caloriasMacros({ ...calories, goal: 'perder' })).calories, Math.round(1617.5 * 1.55 * 0.85));
  assert.equal(value(caloriasMacros({ ...calories, goal: 'ganar' })).calories, Math.round(1617.5 * 1.55 * 1.1));
  const factors = { sedentario: 1.2, ligero: 1.375, moderado: 1.55, intenso: 1.725, 'muy-intenso': 1.9 };
  for (const [activity, factor] of Object.entries(factors)) {
    assert.equal(value(caloriasMacros({ ...calories, activity })).calories, Math.round(1617.5 * factor));
  }
  assert.equal(value(caloriasMacros({ ...calories, sex: 'mujer' })).basal, 1452);
});

test('suelo calórico, suma de macros y combinaciones incompatibles', () => {
  for (const [sex, floor] of [['mujer', 1200], ['hombre', 1500]]) {
    const result = value(caloriasMacros({ age: 100, height: 120, weight: 30, sex, activity: 'sedentario', goal: 'perder' }));
    assert.equal(result.calories, floor);
    assert.equal(result.floorApplied, true);
    assert.match(result.notices.join(' '), /mínimo/);
  }
  for (const goal of ['mantener', 'perder', 'ganar']) {
    const result = value(caloriasMacros({ ...calories, goal }));
    // Los hidratos absorben el resto; al redondearlos a 5 g el error es como máximo 10 kcal.
    assert.ok(Math.abs(result.protein * 4 + result.fat * 9 + result.carbohydrates * 4 - result.calories) <= 10);
  }
  assert.equal(caloriasMacros({ age: 100, weight: 300, height: 120, sex: 'mujer', activity: 'sedentario', goal: 'perder' }).ok, false);
});

test('1RM: Epley, Brzycki, media y porcentajes', () => {
  // 100 kg × (1+10/30) = 133,333...; 100 × 36/(37-10) = 133,333...
  const result = value(oneRm({ weight: 100, reps: 10 }));
  assert.equal(result.epley, 133.3);
  assert.equal(result.brzycki, 133.3);
  assert.equal(result.average, 133.3);
  assert.deepEqual(result.percentages.map(x => x.weight), [126.5, 120, 113.5, 106.5, 100, 93.5, 80]);
  // 100 × (1+5/30) = 116,666...; 100 × 36/32 = 112,5; media = 114,583...
  const different = value(oneRm({ weight: 100, reps: 5 }));
  assert.equal(different.epley, 116.7);
  assert.equal(different.brzycki, 112.5);
  assert.equal(different.average, 114.6);
  assert.match(value(oneRm({ weight: 100, reps: 11 })).notice, /menos precisa/);
});

test('agua: rango y ajustes calculados a mano', () => {
  // 70 × 30–35 ml + 1,5 × 500 ml + 500 ml = 3350–3700 ml.
  const result = value(agua({ weight: 70, exerciseHours: 1.5, heat: true }));
  assert.equal(result.minimum, 3.4);
  assert.equal(result.maximum, 3.7);
  assert.match(result.notice, /condiciones médicas/);
});

test('límites de cada campo numérico, incluidos NaN y enteros', () => {
  for (const [field, min, max] of [['age', 18, 100], ['weight', 30, 300], ['height', 120, 230]]) {
    for (const fn of [imc, caloriasMacros]) {
      const base = fn === imc ? body : calories;
      for (const n of [min, max]) assert.equal(fn({ ...base, [field]: n }).ok, true, `${field} ${n}`);
      const step = field === 'age' ? 1 : 0.1;
      for (const n of [min - step, max + step, NaN]) assert.equal(fn({ ...base, [field]: n }).ok, false, `${field} ${n}`);
    }
  }
  assert.equal(imc({ ...body, age: 18.5 }).ok, false);
  for (const [field, min, max] of [['weight', 1, 500], ['reps', 1, 12]]) {
    for (const n of [min, max]) assert.equal(oneRm({ weight: 50, reps: 5, [field]: n }).ok, true);
    for (const n of [min - 0.1, max + 0.1, NaN]) assert.equal(oneRm({ weight: 50, reps: 5, [field]: n }).ok, false);
  }
  assert.equal(oneRm({ weight: 50, reps: 1.5 }).ok, false);
  for (const [field, min, max] of [['weight', 30, 300], ['exerciseHours', 0, 24]]) {
    for (const n of [min, max]) assert.equal(agua({ weight: 70, exerciseHours: 1, heat: false, [field]: n }).ok, true);
    for (const n of [min - 0.1, max + 0.1, NaN]) assert.equal(agua({ weight: 70, exerciseHours: 1, heat: false, [field]: n }).ok, false);
  }
  assert.equal(caloriasMacros({ ...calories, sex: 'otro' }).ok, false);
  assert.equal(caloriasMacros({ ...calories, activity: 'otro' }).ok, false);
  assert.equal(caloriasMacros({ ...calories, goal: 'otro' }).ok, false);
  assert.equal(agua({ weight: 70, exerciseHours: 1, heat: 'sí' }).ok, false);
  assert.equal(new Set(TOOLS.map(tool => tool.slug)).size, 4);
});
