import type { Exercise, MuscleGroup } from '../../types.js';

export const trapecio: MuscleGroup = {
  id: 'trapecio',
  slug: 'trapecio',
  name: 'Trapecio',
  view: 'back',
  shortDescription: 'Ejercicios para controlar y mover las escápulas sin cargar el cuello.',
  seoDescription: `El trapecio es un músculo amplio de la parte superior de la espalda que se extiende desde la zona posterior del cuello hasta la región media de la columna y se conecta con las escápulas y las clavículas. Sus fibras superiores, medias e inferiores colaboran en movimientos diferentes de las escápulas, como elevarlas, aproximarlas y contribuir a su rotación. No son músculos independientes que deban entrenarse sin el resto de la espalda: trabajan junto con otros estabilizadores y con los hombros.

Esta ficha combina encogimientos suaves, movimientos de aproximación de escápulas y ejercicios que elevan los brazos de forma controlada. Un encogimiento mueve los hombros hacia arriba y abajo sin necesidad de girar el cuello. Un remo con apoyo del pecho permite acercar los codos y las escápulas manteniendo el torso estable. En un face pull o en las posiciones Y, T y W, importa la coordinación del hombro y la escápula más que mover una carga grande.

En casa se pueden usar mancuernas ligeras, una banda fijada de manera segura o simplemente el peso de los brazos. Revisa la banda y el anclaje antes de tirar; no utilices una puerta u objeto que pueda abrirse o desplazarse. En el gimnasio hay poleas, mancuernas y bancos ajustables que permiten modificar la resistencia y el apoyo. Comprueba los accesorios y escoge una carga que puedas frenar tanto al tirar como al volver.

Para prepararte, mueve suavemente los hombros y practica cada recorrido sin peso. En un encogimiento deja que las escápulas suban y bajen sin llevar la cabeza hacia delante. En un remo, mantén el pecho apoyado y acerca los brazos sin exagerar el desplazamiento de los codos. En el face pull, ajusta la polea y tira hacia la parte frontal del rostro con una trayectoria cómoda, sin llevar las manos detrás de la nuca. Mantén el cuello relajado y respira con normalidad.

Una o dos sesiones semanales separadas pueden orientar un comienzo, según la experiencia y el resto de ejercicios de espalda y hombros. Selecciona unas pocas variantes en lugar de sumar todas las series de la lista. Los remos y tirones ya implican varios músculos de la espalda; la ficha de hombros posteriores describe otras opciones relacionadas. Dejar tiempo de recuperación y ajustar la resistencia ayuda a conservar una técnica controlada.

Evita rodar los hombros con impulso durante los encogimientos, tirar del cable con todo el cuerpo o extender el cuello para completar una repetición. No se incluyen movimientos detrás de la nuca ni ejercicios de cuello con carga; tampoco es necesario un remo al mentón con agarre estrecho. Si un gesto provoca dolor, detente y consulta con un profesional sanitario o del ejercicio, especialmente si tienes una lesión previa. El objetivo es explorar movimientos cómodos, no forzar una postura ni buscar un resultado garantizado.`,
  relatedSlugs: ['hombros', 'lumbares', 'dorsales', 'hombros-posteriores'],
  svgRegionId: 'trapecio'
};

export const ejerciciosTrapecio: readonly Exercise[] = [
  {
    id: 'encogimiento-hombros-botellas', slug: 'encogimiento-hombros-botellas', name: 'Encogimiento de hombros con mancuernas',
    primaryGroup: 'trapecio', secondaryGroups: ['antebrazos', 'hombros'],
    modality: 'home', equipment: ['Mancuernas ligeras'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Sujeta una mancuerna en cada mano con los brazos a los lados.',
      'Eleva suavemente los hombros sin adelantar la cabeza.',
      'Baja los hombros lentamente hasta una posición relajada.'
    ],
    commonMistakes: ['Girar los hombros en círculos con impulso.', 'Flexionar el cuello para acercar la cabeza a las manos.'],
    tips: ['Usa mancuernas de igual peso que puedas sujetar con seguridad.', 'Mantén las rodillas suaves y respira durante la serie.']
  },
  {
    id: 'deslizamiento-antebrazos-pared', slug: 'deslizamiento-antebrazos-pared', name: 'Deslizamiento de antebrazos en pared',
    primaryGroup: 'trapecio', secondaryGroups: ['hombros'],
    modality: 'home', equipment: ['Pared firme', 'Toalla pequeña'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Coloca los antebrazos sobre una toalla contra una pared firme.',
      'Deslízalos hacia arriba hasta una altura cómoda permitiendo que las escápulas se muevan.',
      'Vuelve despacio sin arquear la espalda ni presionar el cuello.'
    ],
    commonMistakes: ['Elevar las costillas para alcanzar más altura.', 'Forzar los brazos hacia arriba pese a notar molestias.'],
    tips: ['Mantén los pies separados para encontrar una postura estable.', 'Acorta el recorrido si no puedes conservar el control.']
  },
  {
    id: 'retraccion-escapular-banda-anclada', slug: 'retraccion-escapular-banda-anclada', name: 'Retracción escapular con banda anclada',
    primaryGroup: 'trapecio', secondaryGroups: ['hombros-posteriores', 'dorsales'],
    modality: 'home', equipment: ['Banda elástica', 'Anclaje fijo y seguro'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Fija una banda intacta a un anclaje diseñado para ello a la altura del pecho.',
      'Sujeta los extremos y da un paso atrás hasta notar una tensión ligera.',
      'Acerca suavemente las escápulas sin tirar con el cuello y regresa bajo control.'
    ],
    commonMistakes: ['Usar un anclaje que puede soltarse al tirar.', 'Inclinar el cuerpo hacia atrás para vencer la banda.'],
    tips: ['Comprueba el cierre y la resistencia del anclaje antes de cada serie.', 'Haz el movimiento pequeño y evita apretar las escápulas con fuerza excesiva.']
  },
  {
    id: 'ytw-suelo-controlado', slug: 'ytw-suelo-controlado', name: 'Elevaciones Y, T y W en el suelo',
    primaryGroup: 'trapecio', secondaryGroups: ['hombros-posteriores', 'hombros'],
    modality: 'home', equipment: ['Esterilla'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Túmbate boca abajo con la frente apoyada de forma cómoda y los brazos extendidos en forma de Y.',
      'Eleva ligeramente las manos y vuelve a apoyarlas sin arquear la espalda.',
      'Repite el gesto con los brazos en T y después con los codos flexionados en W.'
    ],
    commonMistakes: ['Levantar la cabeza para conseguir más altura.', 'Balancear los brazos y arquear la zona lumbar.'],
    tips: ['Realiza cada posición sin peso y dentro de un rango cómodo.', 'Cuenta una repetición tras completar las tres posiciones.']
  },
  {
    id: 'encogimiento-sobre-cabeza-botellas', slug: 'encogimiento-sobre-cabeza-botellas', name: 'Elevación escapular con brazos elevados',
    primaryGroup: 'trapecio', secondaryGroups: ['hombros'],
    modality: 'home', equipment: ['Mancuernas ligeras'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Sujeta dos mancuernas ligeras y eleva los brazos hacia arriba en una posición cómoda.',
      'Desplaza suavemente los hombros hacia arriba sin arquear el tronco.',
      'Relaja los hombros lentamente manteniendo los brazos controlados.'
    ],
    commonMistakes: ['Extender la zona lumbar para mantener las mancuernas arriba.', 'Forzar los hombros en una posición elevada que causa molestias.'],
    tips: ['Practica primero el gesto sin mancuernas.', 'Si elevar los brazos resulta incómodo, elige el deslizamiento en pared.']
  },
  {
    id: 'encogimiento-trapecio-maquina', slug: 'encogimiento-trapecio-maquina', name: 'Encogimiento de hombros en máquina',
    primaryGroup: 'trapecio', secondaryGroups: ['antebrazos', 'hombros'],
    modality: 'gym', equipment: ['Máquina de encogimientos'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta los agarres de la máquina y coloca los pies de forma estable.',
      'Eleva los hombros suavemente sin girar el cuello.',
      'Desciende de forma gradual sin dejar caer el peso sobre los topes.'
    ],
    commonMistakes: ['Escoger tanta resistencia que el cuerpo se balancea.', 'Llevar la barbilla hacia delante al levantar los hombros.'],
    tips: ['Pide ayuda para ajustar el equipo si es la primera vez que lo usas.', 'Evita convertir la repetición en un giro circular de hombros.']
  },
  {
    id: 'remo-pecho-apoyado-mancuernas', slug: 'remo-pecho-apoyado-mancuernas', name: 'Remo con pecho apoyado en banco inclinado',
    primaryGroup: 'trapecio', secondaryGroups: ['dorsales', 'hombros-posteriores', 'biceps'],
    modality: 'gym', equipment: ['Banco ajustable', 'Mancuernas'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta un banco inclinado y apoya el pecho con los pies estables en el suelo.',
      'Sujeta las mancuernas y lleva los codos hacia atrás mientras aproximas las escápulas.',
      'Baja las pesas despacio sin despegar el pecho del respaldo.'
    ],
    commonMistakes: ['Despegar el torso para dar impulso a las mancuernas.', 'Elevar la cabeza y tensar el cuello durante el tirón.'],
    tips: ['Utiliza una carga que te permita controlar la bajada.', 'Ajusta el banco para que los brazos puedan moverse sin chocar con el suelo.']
  },
  {
    id: 'face-pull-polea-frontal', slug: 'face-pull-polea-frontal', name: 'Face pull frontal con cuerda',
    primaryGroup: 'trapecio', secondaryGroups: ['hombros-posteriores'],
    modality: 'gym', equipment: ['Polea ajustable', 'Cuerda'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta la polea cerca de la altura del rostro y sujeta los extremos de la cuerda.',
      'Da un paso atrás y tira hacia la parte frontal de la cara separando las manos con suavidad.',
      'Permite que las escápulas se aproximen y vuelve despacio sin que el cable te desequilibre.'
    ],
    commonMistakes: ['Llevar la cuerda detrás de la nuca.', 'Arquear la espalda para desplazar una resistencia excesiva.'],
    tips: ['Empieza con una carga ligera y controla la posición de las escápulas.', 'Ajusta la altura y detén el tirón antes de cualquier molestia.']
  },
  {
    id: 'elevacion-y-banco-inclinado', slug: 'elevacion-y-banco-inclinado', name: 'Elevación en Y con pecho apoyado',
    primaryGroup: 'trapecio', secondaryGroups: ['hombros', 'hombros-posteriores'],
    modality: 'gym', equipment: ['Banco ajustable', 'Mancuernas ligeras'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Apoya el pecho en un banco inclinado y sujeta unas mancuernas ligeras.',
      'Eleva los brazos hacia delante y afuera formando una Y cómoda.',
      'Baja lentamente sin despegar el pecho ni levantar la cabeza.'
    ],
    commonMistakes: ['Elevar las pesas con un impulso de la espalda.', 'Alcanzar una altura que obliga a tensar el cuello.'],
    tips: ['Ensaya primero la trayectoria con las manos vacías.', 'Usa pesas pequeñas y detén la subida si el hombro molesta.']
  },
  {
    id: 'descenso-escapular-polea-alta', slug: 'descenso-escapular-polea-alta', name: 'Descenso escapular en polea alta',
    primaryGroup: 'trapecio', secondaryGroups: ['dorsales', 'antebrazos'],
    modality: 'gym', equipment: ['Polea alta', 'Barra de jalón'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Siéntate ante la polea alta y toma la barra con un agarre cómodo por delante de la cabeza.',
      'Con los codos casi extendidos, baja ligeramente las escápulas sin tirar de la barra hacia la nuca.',
      'Vuelve a la posición inicial lentamente y mantén el tronco estable.'
    ],
    commonMistakes: ['Doblar los codos y convertir el gesto en un jalón completo.', 'Inclinar el tronco hacia atrás para mover la carga.'],
    tips: ['Practica con la resistencia mínima para percibir un recorrido pequeño.', 'Deja que los hombros se muevan sin forzarlos hacia abajo.']
  }
];
