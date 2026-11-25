import type { Exercise, MuscleGroup } from '../../types.js';

export const antebrazos: MuscleGroup = {
  id: 'antebrazos',
  slug: 'antebrazos',
  name: 'Antebrazos',
  view: 'front',
  shortDescription: 'Ejercicios de agarre, giro del antebrazo y movimiento controlado de muñeca.',
  seoDescription: `El antebrazo contiene numerosos músculos que mueven los dedos, la muñeca y el radio alrededor del cúbito. Algunos flexionan la muñeca o ayudan a cerrar la mano; otros extienden la muñeca o participan en la apertura de los dedos. También hay músculos que giran la palma hacia arriba o hacia abajo y otros, como el braquiorradial, que colaboran al flexionar el codo. No todos reciben el mismo estímulo con un único agarre o ejercicio.

El trabajo de antebrazos puede incluir sostener una carga, flexionar el codo con las palmas hacia abajo, mover la muñeca con poca resistencia o girar lentamente el antebrazo. Sostener unas mancuernas mientras caminas añade un reto al agarre y a la postura; un curl inverso combina la flexión del codo con un agarre en pronación. Para explorar la movilidad de la muñeca conviene emplear cargas pequeñas y una amplitud cómoda, sin convertir el movimiento en un tirón.

En casa sirven unas mancuernas ligeras para practicar el agarre y la rotación controlada del antebrazo. En el gimnasio se pueden usar barras, poleas o mancuernas, comprobando que la barra y los accesorios estén bien sujetos. No hace falta apretar una carga máxima para empezar a conocer estos movimientos.

Calienta las manos abriendo y cerrando los dedos suavemente y ensaya la posición de muñecas y codos sin resistencia. Para sujetar una pesa, procura que la muñeca no se doble bruscamente; en un ejercicio específico de muñeca, desplázala lentamente dentro de un recorrido tolerable. En una caminata con carga, mantén el camino despejado y deposita el material si el agarre empieza a fallar. Cambia de mano cuando corresponda y dedica la misma atención a ambos lados.

Una o dos sesiones semanales separadas pueden servir como referencia inicial, escogiendo unos pocos ejercicios y adaptando el volumen al resto de la actividad. Los antebrazos ya trabajan al sujetar cargas y en muchos ejercicios de bíceps y espalda, de modo que conviene contar también ese esfuerzo. La duración del agarre y la resistencia deben permitir terminar con control, no con las manos entumecidas ni la técnica alterada.

Entre los errores habituales están dejar caer la muñeca, girarla con sacudidas y balancear el tronco cuando falla el agarre. Comprueba que las mancuernas estén bien sujetas antes de comenzar. Si aparece dolor, hormigueo o una molestia que no cede, detén la actividad y consulta con un profesional sanitario o del ejercicio. Combina el trabajo de agarre con los movimientos de codo del bíceps y del tríceps y con ejercicios generales de tirón, respetando la recuperación de manos y brazos.`,
  relatedSlugs: ['biceps', 'triceps', 'hombros', 'dorsales'],
  svgRegionId: 'antebrazos'
};

export const ejerciciosAntebrazos: readonly Exercise[] = [
  {
    id: 'curl-inverso-botellas', slug: 'curl-inverso-botellas', name: 'Curl inverso con mancuernas',
    primaryGroup: 'antebrazos', secondaryGroups: ['biceps'],
    modality: 'home', equipment: ['Mancuernas ligeras'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Sujeta las mancuernas delante de los muslos con las palmas mirando hacia atrás.',
      'Flexiona los codos sin cambiar la orientación de las manos.',
      'Baja las mancuernas despacio sin doblar las muñecas.'
    ],
    commonMistakes: ['Girar las palmas hacia arriba durante la subida.', 'Extender las muñecas para intentar subir más la carga.'],
    tips: ['Empieza con mancuernas ligeras para aprender el agarre.', 'Mantén las manos a una distancia cómoda del cuerpo.']
  },
  {
    id: 'agarre-mochila-estatico', slug: 'agarre-mochila-estatico', name: 'Sujeción estática con mancuerna',
    primaryGroup: 'antebrazos', secondaryGroups: ['trapecio', 'hombros'],
    modality: 'home', equipment: ['Mancuerna ligera'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'time', seconds: 20 }, restSeconds: 75,
    steps: [
      'Sujeta una mancuerna ligera por el mango.',
      'Mantén el brazo junto al cuerpo y permanece de pie sin inclinarte.',
      'Deposita la mancuerna suavemente y repite con la otra mano.'
    ],
    commonMistakes: ['Doblar la muñeca al sujetar la carga.', 'Inclinar el tronco hacia la carga durante toda la sujeción.'],
    tips: ['Practica cerca de una superficie despejada donde puedas dejar la mancuerna.', 'Interrumpe la sujeción antes de que la pesa se deslice de la mano.']
  },
  {
    id: 'curl-martillo-cruzado-casa', slug: 'curl-martillo-cruzado-casa', name: 'Curl martillo cruzado',
    primaryGroup: 'antebrazos', secondaryGroups: ['biceps'],
    modality: 'home', equipment: ['Mancuernas ligeras'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'De pie, toma las mancuernas con las palmas orientadas hacia las piernas.',
      'Flexiona un codo llevando la mancuerna suavemente hacia el lado contrario del pecho.',
      'Baja la pesa y repite con el otro brazo sin girar el tronco.'
    ],
    commonMistakes: ['Girar el hombro para acelerar la subida.', 'Dejar que la muñeca se doble al acercar la mancuerna.'],
    tips: ['Mantén el recorrido corto si cruzar más resulta incómodo.', 'Elige una carga que permita alternar sin movimientos bruscos.']
  },
  {
    id: 'extension-muneca-botella-sin-apoyo', slug: 'extension-muneca-botella-sin-apoyo', name: 'Extensión de muñeca con mancuerna',
    primaryGroup: 'antebrazos', secondaryGroups: ['biceps', 'hombros'],
    modality: 'home', equipment: ['Mancuerna ligera'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: [
      'Sujeta una mancuerna ligera y flexiona el codo para mantener el antebrazo delante del cuerpo con la palma hacia abajo.',
      'Eleva ligeramente el dorso de la mano moviendo solo la muñeca.',
      'Vuelve despacio a la posición inicial y cambia de mano después de la serie.'
    ],
    commonMistakes: ['Mover el codo para hacer subir la mancuerna.', 'Forzar la muñeca más allá de un recorrido cómodo.'],
    tips: ['Usa una mancuerna muy ligera y sujétala por el centro.', 'Descansa el brazo si no puedes mantenerlo estable.']
  },
  {
    id: 'rotacion-antebrazo-mancuerna-casa', slug: 'rotacion-antebrazo-mancuerna-casa', name: 'Giro de antebrazo con mancuerna ligera',
    primaryGroup: 'antebrazos', secondaryGroups: ['biceps'],
    modality: 'home', equipment: ['Mancuerna ligera de una pieza'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Sujeta el mango de una mancuerna ligera de una pieza cerca de uno de sus extremos y flexiona el codo junto al costado.',
      'Gira despacio el antebrazo desde una posición de palma lateral hacia una de palma hacia arriba.',
      'Regresa suavemente y repite con el otro brazo sin mover el hombro.'
    ],
    commonMistakes: ['Girar con sacudidas aprovechando la inercia de la pesa.', 'Mantener una carga demasiado alta para controlar el giro.'],
    tips: ['Ensaya el movimiento con la mano vacía antes de sujetar la mancuerna.', 'Reduce la amplitud si aparece tensión incómoda.']
  },
  {
    id: 'curl-inverso-barra-ez', slug: 'curl-inverso-barra-ez', name: 'Curl inverso con barra EZ',
    primaryGroup: 'antebrazos', secondaryGroups: ['biceps'],
    modality: 'gym', equipment: ['Barra EZ'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Toma la barra EZ con las palmas orientadas hacia abajo y las manos simétricas.',
      'Flexiona los codos sin adelantar los hombros ni inclinar la espalda.',
      'Desciende lentamente hasta recuperar una posición cómoda.'
    ],
    commonMistakes: ['Cargar la barra como si se tratara de un curl supino que ya dominas.', 'Doblar las muñecas para intentar elevar la barra.'],
    tips: ['Comprueba que los discos estén sujetos por ambos lados.', 'Ajusta el agarre a una zona de la barra cómoda para las muñecas.']
  },
  {
    id: 'caminata-mancuernas-agarre', slug: 'caminata-mancuernas-agarre', name: 'Caminata con mancuernas',
    primaryGroup: 'antebrazos', secondaryGroups: ['trapecio', 'hombros'],
    modality: 'gym', equipment: ['Mancuernas'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'time', seconds: 20 }, restSeconds: 90,
    steps: [
      'Sujeta dos mancuernas de peso manejable a los lados del cuerpo.',
      'Camina por un recorrido despejado con pasos cortos y el tronco erguido.',
      'Detente y deposita ambas mancuernas con cuidado antes de perder el agarre.'
    ],
    commonMistakes: ['Caminar entre obstáculos sin espacio para dejar las pesas.', 'Encoger continuamente los hombros hacia las orejas.'],
    tips: ['Verifica que el suelo no resbale antes de empezar.', 'Reduce la carga si no puedes caminar sin inclinarte.']
  },
  {
    id: 'curl-inverso-polea-baja', slug: 'curl-inverso-polea-baja', name: 'Curl inverso en polea baja',
    primaryGroup: 'antebrazos', secondaryGroups: ['biceps'],
    modality: 'gym', equipment: ['Polea baja', 'Barra corta'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Conecta la barra corta y sujétala con las palmas hacia abajo frente a los muslos.',
      'Flexiona los codos manteniendo la barra nivelada y las muñecas alineadas.',
      'Regresa lentamente sin dejar que las placas golpeen la torre.'
    ],
    commonMistakes: ['Agarrar la barra de forma desigual y tirar más con un lado.', 'Dar un tirón con la espalda para empezar cada repetición.'],
    tips: ['Sitúa los pies a una distancia que deje el cable libre.', 'Elige una carga que puedas bajar sin perder el agarre.']
  },
  {
    id: 'curl-martillo-cuerda-polea', slug: 'curl-martillo-cuerda-polea', name: 'Curl martillo con cuerda en polea',
    primaryGroup: 'antebrazos', secondaryGroups: ['biceps'],
    modality: 'gym', equipment: ['Polea baja', 'Cuerda'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Fija la cuerda a la polea baja y toma sus extremos con las palmas enfrentadas.',
      'Flexiona los codos hacia el torso sin separar los pies del suelo.',
      'Baja la cuerda controladamente hasta recuperar la posición de partida.'
    ],
    commonMistakes: ['Tirar con los hombros en lugar de flexionar los codos.', 'Permitir que la cuerda se escape por una mano.'],
    tips: ['Revisa el mosquetón y los extremos de la cuerda antes de usarla.', 'Mantén una postura estable sin bloquear las rodillas.']
  },
  {
    id: 'flexion-muneca-polea-unilateral', slug: 'flexion-muneca-polea-unilateral', name: 'Flexión de muñeca unilateral en polea baja',
    primaryGroup: 'antebrazos', secondaryGroups: ['biceps', 'hombros'],
    modality: 'gym', equipment: ['Polea baja', 'Asa individual'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: [
      'Sujeta el asa de la polea baja con la palma hacia arriba y el codo flexionado junto al costado.',
      'Sin mover el codo, flexiona suavemente la muñeca contra una resistencia ligera.',
      'Vuelve de manera controlada y cambia de brazo cuando termines.'
    ],
    commonMistakes: ['Elevar el codo para compensar el peso de la polea.', 'Doblar la muñeca de golpe o forzar su amplitud.'],
    tips: ['Colócate de forma que el cable tire en una dirección cómoda para la muñeca.', 'Prueba primero la resistencia mínima de la máquina.']
  }
];
