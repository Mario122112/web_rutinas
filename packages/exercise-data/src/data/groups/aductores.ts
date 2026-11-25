import type { Exercise, MuscleGroup } from '../../types.js';

export const aductores: MuscleGroup = {
  id: 'aductores',
  slug: 'aductores',
  name: 'Aductores',
  view: 'front',
  shortDescription: 'Movimientos suaves de aproximación de piernas y control lateral de cadera.',
  seoDescription: `Los aductores forman un grupo de músculos situado principalmente en la cara interna del muslo. Colaboran para aproximar la pierna hacia la línea media y participan en el control de la cadera durante muchos movimientos. Según la postura, también ayudan a estabilizar la pelvis o contribuyen a otras tareas de la cadera. Trabajan junto con glúteos, cuádriceps y músculos del tronco, por lo que un paso lateral no depende de una sola zona.

Esta ficha combina aproximaciones de pierna, presiones suaves y variantes de apoyo lateral. Una presión contra una almohada permite practicar sin desplazar las piernas; una zancada lateral añade coordinación de rodilla, pie y pelvis. En el gimnasio se pueden usar una máquina de aductores, una polea o una sentadilla de postura amplia. La plancha de Copenhague se presenta con la rodilla apoyada y un recorrido adaptado, no como una prueba máxima de fuerza.

En casa basta una almohada firme, una esterilla y espacio despejado para empezar. Si se emplea una banda, utiliza un anclaje diseñado para ello y comprueba que no pueda soltarse. En una zancada lateral, desplaza la cadera hacia el lado del paso con una amplitud pequeña, manteniendo el pie apoyado y la rodilla orientada hacia sus dedos. Vuelve sin impulsarte bruscamente y repite en ambos lados.

En una máquina o polea, selecciona inicialmente poco peso y un rango reducido. Junta las piernas de manera gradual y controla la separación posterior; no permitas que la resistencia abra las piernas más allá de una posición cómoda. En una sentadilla amplia, ajusta la separación de pies a tu movilidad, desciende lentamente y evita un rebote al subir. La posición debe permitir mantener el equilibrio y la dirección de las rodillas.

Una o dos sesiones semanales separadas pueden orientar un comienzo, escogiendo pocas variantes y teniendo en cuenta las sentadillas y zancadas de otros grupos. La sentadilla de copa y la sentadilla búlgara ya están registradas en glúteos y requieren coordinación de cadera y piernas. No hace falta acumular todos los ejercicios en una sesión ni aumentar el rango con rapidez; deja tiempo para recuperarte y progresar de forma gradual.

Entre los errores habituales están abrir las piernas mediante un movimiento balístico, forzar una postura muy amplia y dejar que la rodilla pierda la alineación. Una polea mal fijada o un apoyo inestable también pueden dificultar el control. Reduce la carga o la amplitud cuando no puedas mover el cuerpo suavemente. Si aparece dolor, detén la actividad y consulta con un profesional sanitario o del ejercicio, especialmente ante una lesión previa. Estas pautas son orientativas y deben adaptarse a cada persona.`,
  relatedSlugs: ['cuadriceps', 'gluteos', 'isquiotibiales', 'oblicuos'],
  svgRegionId: 'aductores'
};

export const ejerciciosAductores: readonly Exercise[] = [
  {
    id: 'presion-almohada-rodillas', slug: 'presion-almohada-rodillas', name: 'Presión de almohada entre rodillas',
    primaryGroup: 'aductores', secondaryGroups: ['abdominales'],
    modality: 'home', equipment: ['Almohada firme', 'Silla estable'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'time', seconds: 15 }, restSeconds: 75,
    steps: [
      'Siéntate en una silla estable y coloca una almohada firme entre las rodillas.',
      'Presiona suavemente la almohada sin mover el tronco.',
      'Mantén la tensión moderada respirando y relaja las piernas al terminar.'
    ],
    commonMistakes: ['Apretar con un esfuerzo máximo que impide respirar con normalidad.', 'Inclinar el torso para aumentar la presión.'],
    tips: ['Usa una almohada de tamaño cómodo para las caderas.', 'Comienza con una presión ligera y mantenla sin sacudidas.']
  },
  {
    id: 'aduccion-lateral-suelo', slug: 'aduccion-lateral-suelo', name: 'Elevación de pierna inferior de lado',
    primaryGroup: 'aductores', secondaryGroups: ['oblicuos'],
    modality: 'home', equipment: ['Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Túmbate de lado y apoya el pie superior delante de la pierna inferior.',
      'Eleva suavemente la pierna inferior unos centímetros sin girar la pelvis.',
      'Baja con control y cambia de lado cuando completes la serie.'
    ],
    commonMistakes: ['Balancear la pierna para elevarla más.', 'Girar el tronco hacia atrás durante la subida.'],
    tips: ['Coloca la mano libre delante del cuerpo para estabilizarte.', 'Mantén el recorrido corto y cómodo.']
  },
  {
    id: 'zancada-lateral-peso-corporal', slug: 'zancada-lateral-peso-corporal', name: 'Zancada lateral controlada',
    primaryGroup: 'aductores', secondaryGroups: ['gluteos', 'cuadriceps'],
    modality: 'home', equipment: ['Peso corporal'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Desde una postura estable, da un paso lateral corto y apoya el pie completo.',
      'Flexiona la rodilla de ese lado manteniéndola orientada hacia los dedos del pie.',
      'Vuelve al centro sin rebote y repite hacia el otro lado.'
    ],
    commonMistakes: ['Dar un paso demasiado amplio que obliga a forzar la cadera.', 'Dejar que la rodilla se desvíe hacia dentro.'],
    tips: ['Empieza con poco recorrido y aumenta solo si lo controlas.', 'Considera una repetición el paso a cada lado y la vuelta al centro.']
  },
  {
    id: 'aduccion-banda-de-pie', slug: 'aduccion-banda-de-pie', name: 'Aducción de cadera con banda de pie',
    primaryGroup: 'aductores', secondaryGroups: ['gluteos', 'oblicuos'],
    modality: 'home', equipment: ['Banda ligera', 'Anclaje bajo seguro', 'Apoyo fijo'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Fija una banda ligera a un anclaje bajo seguro y sujétala alrededor del tobillo más cercano.',
      'Con apoyo para las manos, acerca esa pierna hacia la línea media sin girar el tronco.',
      'Devuelve lentamente el pie y repite con la otra pierna.'
    ],
    commonMistakes: ['Permitir que la banda tire de la pierna de forma brusca.', 'Inclinar el tronco para ampliar el movimiento.'],
    tips: ['Verifica el anclaje antes de cada serie.', 'Utiliza una resistencia baja y evita cruzar la pierna más allá de lo cómodo.']
  },
  {
    id: 'deslizamiento-lateral-toalla', slug: 'deslizamiento-lateral-toalla', name: 'Deslizamiento lateral con toalla',
    primaryGroup: 'aductores', secondaryGroups: ['gluteos', 'cuadriceps'],
    modality: 'home', equipment: ['Toalla pequeña', 'Suelo liso', 'Apoyo fijo'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 8 }, restSeconds: 120,
    steps: [
      'Sujétate a un apoyo firme y coloca un pie sobre una toalla en un suelo liso.',
      'Desliza ese pie lateralmente una distancia corta mientras flexionas la rodilla de apoyo.',
      'Acerca de nuevo el pie con suavidad y repite del otro lado.'
    ],
    commonMistakes: ['Dejar que la toalla se aleje sin control.', 'Forzar una apertura amplia al perder el equilibrio.'],
    tips: ['Comprueba el deslizamiento antes de apoyar el peso.', 'Mantén la rodilla de apoyo orientada hacia la punta del pie.']
  },
  {
    id: 'aduccion-cadera-maquina', slug: 'aduccion-cadera-maquina', name: 'Aducción de cadera en máquina',
    primaryGroup: 'aductores', secondaryGroups: ['abdominales'],
    modality: 'gym', equipment: ['Máquina de aductores'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Ajusta el asiento y los apoyos para comenzar con una apertura cómoda.',
      'Acerca las piernas lentamente contra una resistencia ligera.',
      'Permite que se separen de nuevo sin dejar que las placas golpeen.'
    ],
    commonMistakes: ['Seleccionar un rango de apertura que fuerza la cadera.', 'Cerrar las piernas con un impulso brusco.'],
    tips: ['Pide ayuda para regular el aparato si es necesario.', 'Empieza con poco peso y una amplitud reducida.']
  },
  {
    id: 'aduccion-polea-baja-de-pie', slug: 'aduccion-polea-baja-de-pie', name: 'Aducción de cadera en polea baja',
    primaryGroup: 'aductores', secondaryGroups: ['gluteos', 'oblicuos'],
    modality: 'gym', equipment: ['Polea baja', 'Tobillera', 'Apoyo fijo'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Sujeta la tobillera al pie próximo a la polea y apóyate en una superficie estable.',
      'Acerca la pierna hacia el centro con la pelvis orientada al frente.',
      'Vuelve de manera gradual y cambia de lado tras completar las repeticiones.'
    ],
    commonMistakes: ['Girar la cadera para desplazar más peso.', 'Dejar que el cable abra la pierna con un tirón.'],
    tips: ['Selecciona la resistencia mínima para aprender la trayectoria.', 'Mantén un rango pequeño sin cruzar forzadamente los pies.']
  },
  {
    id: 'sentadilla-sumo-mancuerna', slug: 'sentadilla-sumo-mancuerna', name: 'Sentadilla sumo con mancuerna ligera',
    primaryGroup: 'aductores', secondaryGroups: ['cuadriceps', 'gluteos'],
    modality: 'gym', equipment: ['Mancuerna ligera'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Sujeta una mancuerna ligera y coloca los pies algo más separados de lo habitual, sin forzar las caderas.',
      'Flexiona rodillas y cadera manteniendo las rodillas orientadas hacia las puntas de los pies.',
      'Vuelve a ponerte de pie lentamente sin rebotar en la posición baja.'
    ],
    commonMistakes: ['Abrir los pies más de lo que permite conservar el equilibrio.', 'Dejar caer las rodillas hacia dentro al subir.'],
    tips: ['Prueba primero la postura sin carga y con un descenso corto.', 'Elige una mancuerna que puedas sujetar sin inclinarte.']
  },
  {
    id: 'aduccion-polea-tumbado', slug: 'aduccion-polea-tumbado', name: 'Aducción tumbado boca arriba con polea',
    primaryGroup: 'aductores', secondaryGroups: ['oblicuos'],
    modality: 'gym', equipment: ['Polea baja', 'Tobillera', 'Esterilla'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Túmbate boca arriba con la polea baja a un lado y conecta la tobillera al tobillo más cercano.',
      'Desde una apertura cómoda, acerca la pierna hacia la línea media sin girar la pelvis.',
      'Deja que la pierna vuelva lentamente hacia la polea y cambia de lado al terminar.'
    ],
    commonMistakes: ['Usar una carga que arrastra la pierna al volver.', 'Rotar el tronco para conseguir un recorrido mayor.'],
    tips: ['Sitúa la esterilla de modo que el cable no roce el cuerpo.', 'Empieza con poca resistencia y un movimiento breve.']
  },
  {
    id: 'copenhague-rodilla-apoyada', slug: 'copenhague-rodilla-apoyada', name: 'Plancha de Copenhague con rodilla apoyada',
    primaryGroup: 'aductores', secondaryGroups: ['oblicuos', 'abdominales'],
    modality: 'gym', equipment: ['Banco bajo estable', 'Esterilla'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'time', seconds: 10 }, restSeconds: 120,
    steps: [
      'Túmbate de lado junto a un banco bajo y apoya la rodilla superior sobre el acolchado.',
      'Con el antebrazo debajo del hombro, eleva ligeramente la pelvis sin forzar la cadera.',
      'Mantén unos segundos con respiración normal y repite del otro lado.'
    ],
    commonMistakes: ['Usar un banco inestable o demasiado alto para mantener la postura.', 'Elevar la pelvis con un tirón que abre la cadera en exceso.'],
    tips: ['Empieza con poco tiempo y una elevación pequeña.', 'Solicita supervisión y detente si aparece dolor en la cara interna del muslo.']
  }
];
