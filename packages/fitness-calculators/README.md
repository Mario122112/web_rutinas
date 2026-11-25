# Calculadoras de fitness

Paquete TypeScript puro, sin dependencias de Angular. `npm test` compila y ejecuta los tests con Node; `npm run build` genera ESM y declaraciones en `dist`.

El catálogo tipado `TOOLS` define los slugs publicados. `imc`, `caloriasMacros`, `oneRm` y `agua` reciben objetos métricos y devuelven un resultado discriminado: `{ ok: true, value }` o `{ ok: false, errors }`, con errores asociados a campos.

Las fórmulas son estimaciones, no pautas individualizadas. IMC y calorías aceptan 18–100 años enteros, 30–300 kg y 120–230 cm; agua acepta 30–300 kg y 0–24 horas. La proteína se calcula con 1,6/2/1,8 g/kg para mantener/perder/ganar. Los macros se redondean a 5 g; el resto de hidratos se calcula después de redondear proteína y grasa, por lo que su energía difiere como máximo 10 kcal del objetivo. Si esos dos macros superan el objetivo se devuelve un error.

Los tests incluyen cálculos manuales, límites, categorías, suelos, avisos y tolerancia de redondeo. La clasificación de IMC se realiza antes del redondeo mostrado.

Los puntos de corte generales de IMC para adultos se contrastaron con la [OMS](https://www.who.int/data/nutrition/nlis/info/malnutrition-in-women); la división en clases I, II y III coincide con la [clasificación de los CDC](https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html).
