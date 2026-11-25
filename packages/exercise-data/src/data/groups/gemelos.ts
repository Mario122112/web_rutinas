import type { Exercise, MuscleGroup } from '../../types.js';

export const gemelos: MuscleGroup = {
  id: 'gemelos',
  slug: 'gemelos',
  name: 'Gemelos',
  view: 'back',
  shortDescription: 'Elevaciones controladas de talones con rodillas extendidas o flexionadas.',
  seoDescription: `La pantorrilla incluye los gastrocnemios, conocidos habitualmente como gemelos, y el sóleo, situado por debajo. Ambos contribuyen a elevar el talón al empujar con la parte delantera del pie. Los gastrocnemios también cruzan la rodilla, por lo que la posición de esta modifica su participación. Estos músculos colaboran con otras estructuras del tobillo al caminar, subir un escalón o mantener el equilibrio.

Esta ficha reúne elevaciones de talones de pie, sentado y con distintos apoyos. Una variante con rodillas flexionadas ofrece una posición diferente a una elevación con piernas casi extendidas. La prensa y las máquinas permiten regular la resistencia, mientras que en casa puede bastar el peso corporal. Ninguna opción exige alcanzar una altura extrema: el objetivo es mover el tobillo de forma gradual y mantener un apoyo seguro.

Empieza en una superficie plana y estable, cerca de una pared o apoyo firme. Sube los talones lentamente, haz una pausa breve arriba y desciende bajo control; realiza otra pausa abajo antes de repetir. No rebotes sobre el tendón de Aquiles ni dejes caer el peso al final del recorrido. Si utilizas un escalón, comprueba que no se desplace y limita el descenso a una amplitud cómoda.

En una elevación sentado, apoya bien los pies y mantén la carga estable sobre los muslos si decides añadir resistencia. En la prensa, ajusta el asiento y los seguros, mantén la pelvis y la espalda apoyadas y evita bloquear las rodillas. Las máquinas de pantorrilla también requieren ajustar la altura antes de soltar la carga. Selecciona un peso que puedas detener tanto arriba como abajo sin usar el tronco para impulsarte.

Una o dos sesiones semanales separadas pueden orientar un comienzo, según la experiencia y el resto de la actividad. Caminar, subir escaleras y otros ejercicios de piernas también implican la pantorrilla, de modo que conviene considerar ese trabajo al elegir el volumen. Comienza con pocas series y deja tiempo de recuperación; no hace falta realizar todas las variantes de esta lista en una sola sesión.

Entre los errores habituales están rebotar rápidamente, desplazar el peso solo hacia el borde del pie y mantener el equilibrio sobre un apoyo inseguro. No fuerces el tobillo hacia un estiramiento doloroso para alcanzar más profundidad. Si aparece dolor, detén la actividad y consulta con un profesional sanitario o del ejercicio, especialmente si hay una lesión previa. Combina el trabajo de elevación del talón con movimientos de dorsiflexión para explorar también el control de la parte anterior de la pierna.`,
  relatedSlugs: ['tibiales', 'isquiotibiales', 'cuadriceps', 'gluteos'],
  svgRegionId: 'gemelos'
};

export const ejerciciosGemelos: readonly Exercise[] = [
  {
    id: 'elevacion-talones-suelo-bilateral', slug: 'elevacion-talones-suelo-bilateral', name: 'Elevación de talones de pie en suelo',
    primaryGroup: 'gemelos', secondaryGroups: ['tibiales'],
    modality: 'home', equipment: ['Apoyo fijo y resistente'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: [
      'Ponte de pie junto a un apoyo firme con ambos pies paralelos.',
      'Eleva los talones lentamente y haz una breve pausa arriba.',
      'Desciende bajo control, pausa abajo y repite sin rebotar.'
    ],
    commonMistakes: ['Rebotar sobre los tobillos para subir más rápido.', 'Desplazar el peso hacia un solo borde del pie.'],
    tips: ['Sujétate al apoyo si necesitas equilibrio.', 'Evita una altura que no puedas controlar.']
  },
  {
    id: 'elevacion-talones-sentado-casa', slug: 'elevacion-talones-sentado-casa', name: 'Elevación de talones sentado sin carga',
    primaryGroup: 'gemelos', secondaryGroups: ['tibiales'],
    modality: 'home', equipment: ['Silla estable'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: [
      'Siéntate con los pies apoyados y las rodillas flexionadas.',
      'Eleva ambos talones de forma lenta y espera un instante en la parte alta.',
      'Apóyalos despacio, pausa en el suelo y continúa sin impulsos.'
    ],
    commonMistakes: ['Levantar las puntas de los pies durante el movimiento.', 'Golpear los talones contra el suelo al bajar.'],
    tips: ['Comprueba que la silla no tenga ruedas ni se desplace.', 'Mantén el peso repartido entre ambos pies.']
  },
  {
    id: 'elevacion-talon-unilateral-apoyo', slug: 'elevacion-talon-unilateral-apoyo', name: 'Elevación de talón a una pierna con apoyo',
    primaryGroup: 'gemelos', secondaryGroups: ['tibiales'],
    modality: 'home', equipment: ['Apoyo fijo y resistente'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Sujeta un apoyo firme y permanece sobre un pie en suelo plano.',
      'Sube el talón despacio y haz una pausa breve arriba.',
      'Baja sin rebote, pausa en el suelo y cambia de pie tras la serie.'
    ],
    commonMistakes: ['Usar un impulso de la rodilla para completar la subida.', 'Dejar que el tobillo se desplace hacia un lado.'],
    tips: ['Practica primero con ambos pies si no mantienes el equilibrio.', 'Haz el mismo número de repeticiones por pierna.']
  },
  {
    id: 'elevacion-talones-rodillas-flexionadas', slug: 'elevacion-talones-rodillas-flexionadas', name: 'Elevación de talones con rodillas flexionadas',
    primaryGroup: 'gemelos', secondaryGroups: ['cuadriceps', 'tibiales'],
    modality: 'home', equipment: ['Apoyo fijo y resistente'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 90,
    steps: [
      'Sujeta un apoyo y flexiona ligeramente las rodillas manteniendo el torso estable.',
      'Levanta los talones de forma gradual y espera brevemente arriba.',
      'Baja con lentitud, pausa abajo y repite sin que las rodillas reboten.'
    ],
    commonMistakes: ['Subir y bajar con pequeños saltos.', 'Cambiar mucho la flexión de rodillas durante cada repetición.'],
    tips: ['Elige una flexión cómoda que puedas mantener.', 'Conserva el contacto de la parte delantera de los pies con el suelo.']
  },
  {
    id: 'elevacion-talones-escalon-control', slug: 'elevacion-talones-escalon-control', name: 'Elevación de talones en escalón',
    primaryGroup: 'gemelos', secondaryGroups: ['tibiales'],
    modality: 'home', equipment: ['Escalón firme', 'Apoyo fijo'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Apoya la parte delantera de los pies en un escalón firme y sujeta un apoyo fijo.',
      'Eleva los talones lentamente y mantén una pausa corta en la parte alta.',
      'Desciende a una profundidad cómoda, pausa abajo y vuelve sin rebote.'
    ],
    commonMistakes: ['Dejar caer los talones por debajo de un rango tolerable.', 'Usar un escalón que se desplace bajo los pies.'],
    tips: ['Domina antes las elevaciones en suelo plano.', 'Evita forzar el tendón de Aquiles en la posición baja.']
  },
  {
    id: 'elevacion-gemelos-maquina-pie', slug: 'elevacion-gemelos-maquina-pie', name: 'Elevación de gemelos de pie en máquina',
    primaryGroup: 'gemelos', secondaryGroups: ['tibiales'],
    modality: 'gym', equipment: ['Máquina de gemelos de pie'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta los apoyos de la máquina y coloca los pies de manera estable.',
      'Eleva los talones lentamente y mantén un instante la posición alta.',
      'Baja dentro de un rango cómodo, pausa abajo y evita rebotar.'
    ],
    commonMistakes: ['Golpear los topes al descender.', 'Flexionar el tronco para impulsar la carga.'],
    tips: ['Solicita ayuda para regular el equipo si es necesario.', 'Comienza con poco peso y controla el descenso.']
  },
  {
    id: 'elevacion-gemelos-maquina-sentado', slug: 'elevacion-gemelos-maquina-sentado', name: 'Elevación de gemelos sentado en máquina',
    primaryGroup: 'gemelos', secondaryGroups: ['tibiales'],
    modality: 'gym', equipment: ['Máquina de gemelos sentado'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: [
      'Ajusta el asiento y coloca los apoyos sobre los muslos sin comprimirlos en exceso.',
      'Eleva los talones con lentitud y realiza una pausa breve arriba.',
      'Desciende de manera controlada, pausa abajo y repite sin impulso.'
    ],
    commonMistakes: ['Soltar el peso sobre los topes entre repeticiones.', 'Sujetar los agarres tirando del torso hacia atrás.'],
    tips: ['Revisa el bloqueo del aparato antes de colocarte.', 'Utiliza un rango que no moleste al tobillo.']
  },
  {
    id: 'gemelos-prensa-piernas', slug: 'gemelos-prensa-piernas', name: 'Elevación de talones en prensa',
    primaryGroup: 'gemelos', secondaryGroups: ['tibiales'],
    modality: 'gym', equipment: ['Prensa de piernas'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 90,
    steps: [
      'Apoya la espalda en la prensa y coloca la parte delantera de los pies de forma segura en la plataforma.',
      'Con las rodillas suaves, empuja lentamente con los pies y pausa arriba.',
      'Vuelve con control, mantén una pausa abajo y repite sin rebotar.'
    ],
    commonMistakes: ['Bloquear las rodillas o permitir que los pies resbalen.', 'Bajar la plataforma sin controlar el tobillo.'],
    tips: ['Conoce los seguros de la prensa antes de empezar.', 'Mantén la pelvis y la zona lumbar apoyadas en el respaldo.']
  },
  {
    id: 'gemelos-smith-pie', slug: 'gemelos-smith-pie', name: 'Elevación de gemelos en máquina Smith',
    primaryGroup: 'gemelos', secondaryGroups: ['tibiales', 'cuadriceps'],
    modality: 'gym', equipment: ['Máquina Smith', 'Topes de seguridad'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta los topes y coloca la barra sobre la parte alta de la espalda en una posición cómoda.',
      'Eleva los talones despacio y detente un instante al llegar arriba.',
      'Baja lentamente hasta el suelo, pausa sin rebote y asegura la barra al terminar.'
    ],
    commonMistakes: ['Utilizar una carga que obliga a flexionar el tronco.', 'Subir dando pequeños saltos bajo la barra.'],
    tips: ['Ensaya con la máquina sin carga adicional.', 'Mantén los pies firmes y solicita supervisión para ajustar los topes.']
  },
  {
    id: 'gemelos-maquina-inclinado', slug: 'gemelos-maquina-inclinado', name: 'Elevación de gemelos en máquina inclinada',
    primaryGroup: 'gemelos', secondaryGroups: ['tibiales'],
    modality: 'gym', equipment: ['Máquina inclinada de gemelos'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 120,
    steps: [
      'Ajusta la máquina y apoya el tronco y los pies según sus indicaciones.',
      'Eleva los talones de forma gradual y espera brevemente en la parte alta.',
      'Desciende hasta un punto cómodo, pausa abajo y repite sin rebotar.'
    ],
    commonMistakes: ['Forzar una bajada excesiva del talón.', 'Dejar que la carga se mueva por impulso.'],
    tips: ['Practica primero en una máquina sencilla con poca carga.', 'Asegura el mecanismo antes de abandonar la plataforma.']
  }
];
