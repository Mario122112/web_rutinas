# Datos de ejercicio

Paquete TypeScript independiente de Angular. `npm run build` genera módulos ESM y declaraciones en `dist`; `npm test` compila y ejecuta los tests con el runner integrado de Node.

## Estructura

- `src/types.ts`: tipos de grupos, ejercicios y rutinas.
- `src/data/catalog.ts`: slugs de los 17 grupos.
- `src/data/groups/`: una ficha y sus ejercicios por grupo.
- `src/data/additional-exercises.ts`: ejercicios adicionales por grupo y modalidad.
- `src/data/index.ts`: registro de grupos y ejercicios.
- `src/helpers.ts`: búsquedas y reglas de rutina.
- `src/index.ts`: punto único de exportación.
- `test/`: pruebas de integridad y funciones auxiliares.

`getGroup` y `getExercise` devuelven `undefined` cuando no encuentran un slug; `getRoutine` lanza `RangeError` si el grupo no existe o recibe una modalidad o nivel inválidos. La rutina contiene solo ejercicios cuyo grupo principal, modalidad y nivel técnico son compatibles con la selección. Los grupos secundarios documentan la participación de otros músculos, pero no incorporan automáticamente el ejercicio a sus rutinas.

## Niveles

El nivel de cada ejercicio expresa la dificultad técnica de la variante, no una valoración de la persona. Una rutina solo incluye ejercicios del grupo y modalidad elegidos cuyo nivel no exceda el seleccionado. Las cifras del ejercicio son la referencia intermedia:

- Principiante: una serie y dos repeticiones menos, o cinco segundos menos; mínimos de una serie, una repetición o un segundo. Descanso: 15 segundos más.
- Intermedio: mantiene las cifras de referencia.
- Avanzado: una serie más hasta cinco, sin reducir si ya hay cinco o más; dos repeticiones o cinco segundos más. Descanso: 15 segundos menos, sin reducirlo por debajo de 75 segundos ni aumentarlo si ya era menor.

El ajuste devuelve un ejercicio nuevo y mantiene su nivel técnico. Estas reglas son orientativas, no una prescripción individual; reduce o interrumpe el ejercicio si no puedes mantener la técnica y consulta con un profesional antes de empezar. No es necesario realizar todos los ejercicios devueltos en una sesión.

## Mantenimiento

Para añadir un grupo, crea su ficha en `src/data/groups/<slug>.ts`, incorpora el slug al catálogo y registra la ficha y su colección de ejercicios en `src/data/index.ts`. Actualiza también las expectativas de distribución y tamaño del catálogo si se amplía. Para añadir un ejercicio, inclúyelo en la colección de su grupo principal, usa identificadores y nombres únicos y referencia solo grupos existentes. Si un movimiento ya existe, actualiza sus grupos secundarios en vez de duplicarlo.

Ejecuta `npm --workspace packages/exercise-data test` desde la raíz. Los tests comprueban tamaño y vistas del catálogo, referencias, identificadores y nombres únicos, descripciones y similitud, campos obligatorios, cobertura y niveles por modalidad, textos repetidos y aislamiento de las rutinas. También verifican las búsquedas y los límites del ajuste por nivel. Estas comprobaciones no sustituyen la revisión editorial ni profesional del contenido.
