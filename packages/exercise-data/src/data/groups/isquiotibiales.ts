import type { Exercise, MuscleGroup } from '../../types.js';

export const isquiotibiales: MuscleGroup = {
  id: 'isquiotibiales',
  slug: 'isquiotibiales',
  name: 'Isquiotibiales',
  view: 'back',
  shortDescription: 'Flexiones de rodilla y movimientos de cadera para la parte posterior del muslo.',
  seoDescription: `Los isquiotibiales se encuentran en la parte posterior del muslo e incluyen varios músculos que participan en la flexión de la rodilla y, en su mayoría, en la extensión de la cadera. Colaboran con glúteos y otros músculos de la pelvis cuando caminamos, inclinamos el tronco o acercamos el talón al cuerpo. Como cruzan distintas articulaciones, un único movimiento no describe todas sus funciones.

Esta ficha combina flexiones de rodilla con tareas de cadera y apoyo. Un curl femoral acerca el talón al cuerpo contra una resistencia; un curl con toalla añade la necesidad de controlar el deslizamiento. Una bisagra a una pierna con apoyo trabaja el equilibrio y el movimiento de cadera. El puente bilateral y el peso muerto rumano con barra ligera ya están registrados en lumbares con isquiotibiales como secundarios, mientras que el puente a una pierna figura en glúteos. Aquí se utilizan variantes distintas.

Para entrenar en casa se puede usar una toalla sobre una superficie donde deslice de forma previsible, una banda ligera o un escalón firme para apoyar los talones. Comprueba el espacio y el material antes de empezar. En el gimnasio hay máquinas de curl sentado y tumbado, además de pelotas y apoyos acolchados. Ajusta cada aparato a tu cuerpo y empieza con una resistencia que permita detener la vuelta de forma gradual.

La progresión debe ser pausada. Aprende primero una flexión de rodilla sin tirones y aumenta la amplitud o la resistencia solo cuando puedas controlar el movimiento. En una bisagra, mantén la columna neutra y sujétate a un apoyo firme; no busques bajar más a costa de redondear la espalda. En un puente con talones elevados, eleva la pelvis de forma moderada sin arquear la cintura. El nordic es una variante exigente: utiliza asistencia de brazos, un soporte seguro y un recorrido corto bajo supervisión.

Una o dos sesiones semanales separadas pueden orientar un comienzo, dependiendo de tu experiencia y del resto del trabajo de piernas. La zancada, la sentadilla búlgara y la subida al escalón ya incorporan estos músculos como secundarios. Selecciona unas pocas opciones y deja tiempo de recuperación en lugar de sumar todas las series de esta lista al mismo entrenamiento.

Evita tirar del talón de golpe, rebotar al final de una flexión y dejar que la toalla se escape sin control. También conviene evitar una carga que haga girar la pelvis o una sujeción de tobillos improvisada. Si aparece dolor, detén la actividad y consulta con un profesional sanitario o del ejercicio, especialmente si tienes una lesión previa. Estas indicaciones son generales y deben ajustarse a cada persona.`,
  relatedSlugs: ['gluteos', 'lumbares', 'cuadriceps', 'aductores'],
  svgRegionId: 'isquiotibiales'
};

export const ejerciciosIsquiotibiales: readonly Exercise[] = [
  {
    id: 'curl-femoral-pie-banda', slug: 'curl-femoral-pie-banda', name: 'Curl femoral de pie con banda',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gemelos'],
    modality: 'home', equipment: ['Banda ligera', 'Anclaje bajo seguro', 'Apoyo fijo'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Fija la banda a un anclaje bajo seguro y colócala en el tobillo siguiendo sus instrucciones.',
      'Sujétate a un apoyo firme y flexiona la rodilla sin mover la pelvis.',
      'Devuelve el pie despacio y repite con la otra pierna.'
    ],
    commonMistakes: ['Tirar con una sacudida para acercar el talón.', 'Usar un anclaje que pueda soltarse.'],
    tips: ['Empieza con una resistencia pequeña y sin rebotes.', 'Mantén la pierna de apoyo estable durante la serie.']
  },
  {
    id: 'puente-talones-elevados', slug: 'puente-talones-elevados', name: 'Puente con talones elevados',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gluteos', 'lumbares'],
    modality: 'home', equipment: ['Escalón bajo firme', 'Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Túmbate y apoya ambos talones sobre un escalón bajo que no se desplace.',
      'Eleva suavemente la pelvis sin forzar la zona lumbar.',
      'Baja con control evitando que los talones resbalen.'
    ],
    commonMistakes: ['Hiperextender la espalda al elevar la cadera.', 'Utilizar un apoyo que se mueve bajo los talones.'],
    tips: ['Prueba primero el puente en el suelo ya registrado en lumbares.', 'Mantén un recorrido moderado sin impulsar la pelvis.']
  },
  {
    id: 'curl-isquiotibiales-toalla', slug: 'curl-isquiotibiales-toalla', name: 'Curl femoral con toalla deslizante',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gluteos', 'lumbares'],
    modality: 'home', equipment: ['Toalla pequeña', 'Suelo liso', 'Esterilla'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Túmbate con los talones sobre una toalla que deslice de manera previsible.',
      'Eleva ligeramente la pelvis y acerca los talones flexionando las rodillas.',
      'Aleja los pies lentamente sin dejar que la toalla se escape de forma brusca.'
    ],
    commonMistakes: ['Deslizar los pies con un tirón y perder la posición.', 'Arquear la zona lumbar al extender las piernas.'],
    tips: ['Comprueba antes la fricción del suelo y deja espacio libre.', 'Acorta el recorrido si no puedes frenar la vuelta.']
  },
  {
    id: 'bisagra-unilateral-apoyo', slug: 'bisagra-unilateral-apoyo', name: 'Bisagra a una pierna con apoyo',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gluteos', 'lumbares'],
    modality: 'home', equipment: ['Apoyo fijo y resistente'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Sujeta un apoyo fijo y permanece sobre una pierna con la rodilla ligeramente flexionada.',
      'Inclina el tronco desde la cadera mientras la otra pierna se desplaza hacia atrás.',
      'Mantén la columna neutra, regresa lentamente y cambia de lado.'
    ],
    commonMistakes: ['Redondear la espalda para llegar más abajo.', 'Girar la pelvis para elevar la pierna libre.'],
    tips: ['Domina primero una bisagra con ambos pies apoyados.', 'Utiliza un recorrido corto que no comprometa el equilibrio.']
  },
  {
    id: 'pasos-talones-puente', slug: 'pasos-talones-puente', name: 'Pasos de talones desde puente',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gluteos', 'lumbares'],
    modality: 'home', equipment: ['Esterilla'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 5, max: 8 }, restSeconds: 120,
    steps: [
      'Desde un puente bajo, apoya ambos talones sobre una superficie que no resbale.',
      'Aleja los talones en pasos pequeños manteniendo la pelvis controlada.',
      'Acércalos de nuevo sin tirones y baja la cadera para descansar.'
    ],
    commonMistakes: ['Dar pasos largos que hacen caer la pelvis.', 'Arquear la espalda para mantener la cadera elevada.'],
    tips: ['Ensaya antes el puente con apoyo bilateral.', 'Detén la serie si no puedes frenar cada paso.']
  },
  {
    id: 'curl-femoral-maquina-sentado', slug: 'curl-femoral-maquina-sentado', name: 'Curl femoral sentado en máquina',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gemelos'],
    modality: 'gym', equipment: ['Máquina de curl femoral sentado'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta el respaldo y los rodillos para alinear cómodamente las rodillas con el eje de la máquina.',
      'Flexiona las rodillas llevando el apoyo hacia abajo sin despegar la pelvis.',
      'Regresa despacio evitando que las placas reboten.'
    ],
    commonMistakes: ['Impulsar el rodillo mediante un tirón.', 'Separar la cadera del asiento para mover más carga.'],
    tips: ['Consulta cómo regular los apoyos antes de iniciar la serie.', 'Selecciona una resistencia que puedas controlar al volver.']
  },
  {
    id: 'curl-femoral-maquina-tumbado', slug: 'curl-femoral-maquina-tumbado', name: 'Curl femoral tumbado en máquina',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gemelos'],
    modality: 'gym', equipment: ['Máquina de curl femoral tumbado'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta el rodillo y túmbate con la pelvis apoyada sobre la máquina.',
      'Flexiona las rodillas para acercar el rodillo sin levantar la cadera.',
      'Extiende las piernas lentamente sin dejar caer el peso.'
    ],
    commonMistakes: ['Levantar la pelvis para superar una resistencia excesiva.', 'Rebotar el rodillo en el final de la bajada.'],
    tips: ['Utiliza una amplitud que puedas mantener sin molestias.', 'Prueba el ajuste con poca carga antes de empezar.']
  },
  {
    id: 'curl-femoral-pelota', slug: 'curl-femoral-pelota', name: 'Curl femoral con pelota de estabilidad',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gluteos', 'lumbares'],
    modality: 'gym', equipment: ['Pelota de estabilidad', 'Esterilla'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Túmbate sobre una esterilla y apoya los talones en una pelota bien inflada.',
      'Eleva ligeramente la pelvis y acerca la pelota flexionando las rodillas.',
      'Aleja la pelota lentamente sin dejar que ruede fuera de control.'
    ],
    commonMistakes: ['Impulsar la pelota con un tirón de piernas.', 'Hundir o arquear la espalda al extender las rodillas.'],
    tips: ['Deja espacio libre alrededor antes de comenzar.', 'Acorta la amplitud si la pelota se desplaza hacia un lado.']
  },
  {
    id: 'curl-femoral-polea-tobillera', slug: 'curl-femoral-polea-tobillera', name: 'Curl femoral unilateral en polea baja',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gemelos'],
    modality: 'gym', equipment: ['Polea baja', 'Tobillera', 'Apoyo fijo'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta la tobillera y sitúate frente a la polea sujetando un apoyo estable.',
      'Flexiona la rodilla para desplazar el pie hacia atrás sin mover el tronco.',
      'Vuelve despacio y completa el mismo número de repeticiones con la otra pierna.'
    ],
    commonMistakes: ['Balancear el tronco para levantar el peso.', 'Soltar el control del cable al extender la rodilla.'],
    tips: ['Selecciona una resistencia moderada y fija bien la tobillera.', 'Mantén el pie de apoyo completamente estable.']
  },
  {
    id: 'nordic-asistido-recorrido-corto', slug: 'nordic-asistido-recorrido-corto', name: 'Nordic asistido de recorrido corto',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gluteos', 'gemelos'],
    modality: 'gym', equipment: ['Soporte de tobillos seguro', 'Colchoneta', 'Apoyo elevado para manos'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 4, max: 6 }, restSeconds: 120,
    steps: [
      'Arrodíllate sobre una colchoneta con los tobillos sujetos en un soporte diseñado para ello.',
      'Con supervisión, inclina lentamente el cuerpo solo unos grados hacia delante.',
      'Apoya las manos en una superficie elevada y firme para ayudarte a volver sin rebotes.'
    ],
    commonMistakes: ['Dejarse caer sin asistencia o usar un anclaje improvisado.', 'Aumentar el recorrido con tirones cuando ya no se controla el descenso.'],
    tips: ['Practica antes variantes más sencillas de flexión de rodilla.', 'Usa asistencia durante toda la progresión y detente ante cualquier molestia.']
  }
];
