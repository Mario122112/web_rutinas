import type { Exercise, MuscleGroup } from '../../types.js';

export const biceps: MuscleGroup = {
  id: 'biceps',
  slug: 'biceps',
  name: 'Bíceps',
  view: 'front',
  shortDescription: 'Variantes de flexión del codo con agarres y material diferentes.',
  seoDescription: `El bíceps braquial se encuentra en la parte anterior del brazo y tiene dos porciones que cruzan el hombro y se unen por debajo del codo. Participa en la flexión del codo y ayuda a girar el antebrazo para orientar la palma hacia arriba. No trabaja solo: el braquial contribuye a flexionar el codo y el braquiorradial participa especialmente cuando se utiliza un agarre neutro. Los músculos del antebrazo también ayudan a sujetar el material.

Los curls consisten en acercar la mano al hombro mediante la flexión del codo y volver después con control. Puedes hacerlos con las palmas hacia arriba, con agarre neutro o combinando ambas posiciones según la variante. No es necesario inmovilizar de forma rígida toda la articulación del hombro, pero conviene evitar que el brazo se desplace mucho hacia delante para compensar una carga elevada. La vuelta merece la misma atención que la subida: baja el peso sin dejar que tire bruscamente del codo.

En casa puedes entrenar con mancuernas ligeras o una banda pisada. Antes de empezar, comprueba que la banda esté intacta y que no pueda escapar bajo el pie. En el gimnasio hay mancuernas, barras, poleas y máquinas que ofrecen distintas formas de sujetar y desplazar la resistencia. Una barra curva puede resultar más cómoda para algunas muñecas, aunque la elección depende de cada persona y no garantiza que una variante sea adecuada para todas.

Practica primero el recorrido con una carga ligera. Mantén los pies estables, las muñecas alineadas y los hombros relajados. Flexiona el codo hasta donde puedas hacerlo sin levantar el hombro o inclinar el torso y estíralo después de forma gradual, sin forzar la articulación al final. Cuando trabajes un brazo cada vez, compara la técnica de ambos lados y utiliza una carga que el lado menos cómodo pueda controlar.

La frecuencia debe encajar con el resto de las sesiones. Para empezar, una o dos sesiones semanales separadas pueden servir como referencia, seleccionando pocos ejercicios en vez de hacer toda la lista. Recuerda que los movimientos de tirón para la espalda también implican los flexores del codo. Si ya hay mucho trabajo de remo o jalón en tu semana, tenlo en cuenta al decidir cuántas series adicionales añadir y deja tiempo para recuperarte.

Balancear la espalda, despegar repetidamente los codos del costado o doblar las muñecas para terminar una repetición son errores habituales. Un agarre demasiado fuerte o una resistencia excesiva también pueden hacer que el antebrazo limite el movimiento. Reduce la carga si no puedes controlar la técnica; si aparece dolor, detén el ejercicio y consulta con un profesional sanitario o del ejercicio. Combina el trabajo del bíceps con tríceps, hombros y espalda dentro de un programa general, en lugar de valorar el entrenamiento por un solo músculo.`,
  relatedSlugs: ['antebrazos', 'triceps', 'hombros', 'dorsales'],
  svgRegionId: 'biceps'
};

export const ejerciciosBiceps: readonly Exercise[] = [
  {
    id: 'curl-biceps-botellas', slug: 'curl-biceps-botellas', name: 'Curl de bíceps con mancuernas',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'],
    modality: 'home', equipment: ['Mancuernas ligeras'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Sujeta las mancuernas con las palmas hacia delante y los brazos junto al cuerpo.',
      'Flexiona los codos para acercar las manos a los hombros sin balancearte.',
      'Baja las mancuernas despacio hasta recuperar una posición cómoda.'
    ],
    commonMistakes: ['Inclinar la espalda hacia atrás para iniciar la subida.', 'Dejar que el peso doble las muñecas hacia atrás.'],
    tips: ['Usa mancuernas ligeras del mismo peso.', 'Mantén un agarre seguro sin apretar innecesariamente.']
  },
  {
    id: 'curl-biceps-banda-pisada', slug: 'curl-biceps-banda-pisada', name: 'Curl con banda pisada',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'],
    modality: 'home', equipment: ['Banda elástica'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Pisa el centro de una banda intacta y toma sus extremos con las palmas hacia arriba.',
      'Flexiona los codos sin adelantar los hombros, comprobando que la banda siga bajo los pies.',
      'Desciende lentamente sin soltar los extremos hasta que termine la serie.'
    ],
    commonMistakes: ['Apoyar la banda bajo una superficie resbaladiza.', 'Dejar que los extremos escapen al extender los brazos.'],
    tips: ['Escoge una resistencia que permita controlar toda la vuelta.', 'Coloca los pies de modo que la banda quede sujeta simétricamente.']
  },
  {
    id: 'curl-martillo-casa', slug: 'curl-martillo-casa', name: 'Curl martillo con mancuernas en casa',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'],
    modality: 'home', equipment: ['Mancuernas ligeras'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Ponte de pie con una mancuerna en cada mano y las palmas mirando hacia el cuerpo.',
      'Flexiona ambos codos manteniendo el agarre neutro.',
      'Baja las pesas de forma uniforme sin girar las muñecas.'
    ],
    commonMistakes: ['Mover los codos hacia delante para acortar la subida.', 'Golpear las mancuernas contra los muslos al descender.'],
    tips: ['Ensaya con un brazo cada vez si te resulta más fácil coordinarte.', 'Mantén las piernas ligeramente flexionadas sin impulsarte con ellas.']
  },
  {
    id: 'curl-concentrado-silla', slug: 'curl-concentrado-silla', name: 'Curl concentrado en silla',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'],
    modality: 'home', equipment: ['Silla estable', 'Mancuerna ligera'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Siéntate con los pies separados y apoya la parte posterior del brazo contra la cara interna del muslo.',
      'Sujeta una mancuerna y flexiona el codo hacia el hombro sin despegar el brazo.',
      'Extiende el codo de manera controlada y cambia de lado al finalizar.'
    ],
    commonMistakes: ['Apoyar el codo directamente sobre el borde de la rodilla.', 'Girar el torso para ayudar a levantar la mancuerna.'],
    tips: ['Escoge una silla que no se desplace durante la serie.', 'Utiliza la otra mano sobre el muslo para estabilizarte.']
  },
  {
    id: 'curl-supino-descenso-lento', slug: 'curl-supino-descenso-lento', name: 'Curl supino con descenso lento',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'],
    modality: 'home', equipment: ['Mancuernas ligeras'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 8 }, restSeconds: 90,
    steps: [
      'De pie, toma las mancuernas con las palmas orientadas hacia delante.',
      'Flexiona los codos sin mover la espalda y lleva las pesas hacia los hombros.',
      'Desciende durante unos segundos sin bloquear bruscamente los codos.'
    ],
    commonMistakes: ['Elegir tanto peso que sea imposible frenar la bajada.', 'Inclinar la cabeza hacia delante al final de la serie.'],
    tips: ['Practica primero un curl convencional con movimiento continuo.', 'Finaliza cuando ya no puedas mantener un descenso controlado.']
  },
  {
    id: 'curl-biceps-maquina', slug: 'curl-biceps-maquina', name: 'Curl de bíceps en máquina',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'],
    modality: 'gym', equipment: ['Máquina de curl de bíceps'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Ajusta el asiento para que los brazos descansen cómodamente sobre el soporte.',
      'Sujeta los agarres y flexiona los codos sin elevar los hombros.',
      'Regresa despacio evitando que las placas choquen al terminar la repetición.'
    ],
    commonMistakes: ['Colocar las axilas lejos del soporte y tirar con la espalda.', 'Dejar caer los agarres al extender los codos.'],
    tips: ['Pide ayuda si no sabes ajustar el asiento de esa máquina.', 'Empieza con una carga que permita una trayectoria suave.']
  },
  {
    id: 'curl-polea-baja-barra', slug: 'curl-polea-baja-barra', name: 'Curl de bíceps en polea baja',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'],
    modality: 'gym', equipment: ['Polea baja', 'Barra corta'], level: 'beginner',
    sets: 3, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Conecta una barra corta a la polea baja y sujétala con las palmas hacia arriba.',
      'Coloca los pies firmes y flexiona los codos sin balancear el cuerpo.',
      'Baja la barra con control hasta que los brazos vuelvan a estar casi extendidos.'
    ],
    commonMistakes: ['Acercarse tanto a la torre que el cable roce con el cuerpo.', 'Inclinarse hacia atrás para vencer la resistencia.'],
    tips: ['Ajusta la distancia a la polea antes de empezar.', 'Mantén los codos cerca del torso sin apretarlos rígidamente.']
  },
  {
    id: 'curl-mancuernas-banco-inclinado', slug: 'curl-mancuernas-banco-inclinado', name: 'Curl con mancuernas en banco inclinado',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'],
    modality: 'gym', equipment: ['Banco ajustable', 'Mancuernas'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Recuéstate en un banco con inclinación moderada y apoya los pies en el suelo.',
      'Deja los brazos a los lados con las mancuernas y flexiona los codos sin despegar la espalda.',
      'Desciende lentamente hasta un estiramiento cómodo sin llevar los brazos más atrás.'
    ],
    commonMistakes: ['Usar un respaldo demasiado reclinado para la movilidad disponible.', 'Impulsar las pesas despegando la espalda del banco.'],
    tips: ['Comienza con menos peso que en el curl de pie.', 'Acorta el recorrido o ajusta el respaldo si notas molestias en el hombro.']
  },
  {
    id: 'curl-predicador-mancuerna', slug: 'curl-predicador-mancuerna', name: 'Curl predicador con mancuerna',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'],
    modality: 'gym', equipment: ['Banco predicador', 'Mancuerna'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta el banco para apoyar cómodamente la parte posterior del brazo sobre la almohadilla.',
      'Sujeta la mancuerna con la palma hacia arriba y flexiona el codo.',
      'Baja lentamente sin bloquear ni forzar la extensión completa.',
      'Cambia de brazo manteniendo la misma posición del asiento.'
    ],
    commonMistakes: ['Dejar que el hombro se levante del apoyo al subir.', 'Estirar el codo de golpe cuando la mancuerna llega abajo.'],
    tips: ['Utiliza una carga ligera para aprender a controlar el tramo inferior.', 'Apoya ambos pies antes de tomar la mancuerna.']
  },
  {
    id: 'curl-barra-ez', slug: 'curl-barra-ez', name: 'Curl de bíceps con barra EZ',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'],
    modality: 'gym', equipment: ['Barra EZ'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Sujeta la barra EZ en una posición simétrica que resulte cómoda para las muñecas.',
      'Con los pies estables, flexiona los codos y acerca la barra al torso superior.',
      'Baja la barra progresivamente sin mover el tronco hacia delante.'
    ],
    commonMistakes: ['Cargar la barra por encima de lo que permite mantener los codos controlados.', 'Usar un impulso de piernas para completar todas las repeticiones.'],
    tips: ['Comprueba que los discos estén sujetos antes de empezar.', 'Deja la barra en un soporte adecuado al terminar la serie.']
  }
];
