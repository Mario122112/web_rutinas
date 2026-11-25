import type { Exercise, MuscleGroup } from '../../types.js';

export const hombrosPosteriores: MuscleGroup = {
  id: 'hombros-posteriores',
  slug: 'hombros-posteriores',
  name: 'Hombros posteriores',
  view: 'back',
  shortDescription: 'Movimientos controlados para la porción posterior del deltoides.',
  seoDescription: `La porción posterior del deltoides se encuentra en la parte de atrás del hombro. Contribuye a llevar el brazo hacia atrás y a separarlo horizontalmente del cuerpo, en coordinación con músculos que mueven y estabilizan la escápula. Comparte tareas con el trapecio y otros músculos de la espalda, pero no es lo mismo que las porciones anterior y lateral descritas en la ficha frontal de hombros. La posición del brazo y la dirección de la resistencia ayudan a distinguir las variantes.

Esta selección utiliza aperturas inversas y tirones con los codos orientados hacia fuera. En un pájaro con mancuernas, los brazos se separan lateralmente mientras el tronco está inclinado; una banda o una máquina de aperturas inversas ofrecen otra forma de practicar un recorrido parecido. La ficha de trapecio ya contiene el face pull frontal y el remo con pecho apoyado, ambos con hombros posteriores como secundarios. Aquí se proponen ejercicios distintos en lugar de volver a registrar esos movimientos.

En casa sirven una pared firme, una banda elástica intacta y mancuernas muy ligeras. Si utilizas un anclaje, debe estar diseñado para soportar el tirón y permanecer cerrado durante toda la serie. En el gimnasio puedes regular una máquina de aperturas inversas o usar poleas. Ajusta la altura y el asiento antes de empezar; ningún aparato es imprescindible si una opción sencilla permite controlar el gesto sin molestias.

Practica primero con poca resistencia. Inclina el tronco desde la cadera cuando la variante lo requiera y mantén la espalda en una posición cómoda. Separa los brazos sin levantar los hombros hacia las orejas y vuelve lentamente, dejando que las escápulas se muevan sin apretarlas con fuerza. En un remo de codos altos, la amplitud debe resultar cómoda para el hombro: no hace falta elevar los codos por encima de esa posición ni tirar con todo el cuerpo.

El deltoides posterior también participa en remos y otros tirones de espalda. Al organizar el entrenamiento, cuenta ese trabajo junto con las series específicas de esta ficha. Una o dos sesiones semanales separadas pueden orientar un comienzo, escogiendo unas pocas variantes y dejando tiempo suficiente para recuperarte. No es necesario añadir peso hasta que puedas completar la subida y la bajada de forma estable.

Entre los errores habituales están encoger los hombros, balancear el tronco para levantar las manos y dejar caer las pesas en la vuelta. Una resistencia elevada puede convertir una apertura en un tirón brusco y hacer difícil reconocer qué está ocurriendo. Reduce la carga o el recorrido si no puedes controlar el movimiento. Si aparece dolor, detén la actividad y consulta con un profesional sanitario o del ejercicio; adapta siempre la práctica a tus circunstancias.`,
  relatedSlugs: ['hombros', 'trapecio', 'dorsales', 'biceps'],
  svgRegionId: 'hombros-posteriores'
};

export const ejerciciosHombrosPosteriores: readonly Exercise[] = [
  {
    id: 'presion-posterior-codos-pared', slug: 'presion-posterior-codos-pared', name: 'Presión posterior de codos en pared',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['trapecio'],
    modality: 'home', equipment: ['Pared firme'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'time', seconds: 15 }, restSeconds: 75,
    steps: [
      'Ponte de pie de espaldas a una pared firme con los codos flexionados a los lados.',
      'Apoya suavemente la parte posterior de los codos y presiona sin desplazar el cuerpo.',
      'Mantén la tensión moderada respirando con normalidad y relaja los brazos.'
    ],
    commonMistakes: ['Encoger los hombros hacia las orejas al presionar.', 'Impulsar el tronco contra la pared en vez de mantener una presión estable.'],
    tips: ['Usa poca fuerza y deja el cuello relajado.', 'Interrumpe la presión si el hombro no está cómodo.']
  },
  {
    id: 'separacion-banda-frente-pecho', slug: 'separacion-banda-frente-pecho', name: 'Separación de banda frente al pecho',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['trapecio'],
    modality: 'home', equipment: ['Banda elástica ligera'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Sujeta una banda ligera delante del pecho con las manos separadas y los codos suaves.',
      'Separa las manos hacia los lados sin balancear el tronco ni encoger los hombros.',
      'Acerca las manos lentamente manteniendo el control de la banda.'
    ],
    commonMistakes: ['Tirar con un impulso que proyecta las costillas hacia delante.', 'Subir los hombros hacia las orejas durante la separación.'],
    tips: ['Comprueba que la banda no presente grietas.', 'Ajusta el agarre para que la resistencia permita un movimiento suave.']
  },
  {
    id: 'pajaro-mancuernas-inclinado', slug: 'pajaro-mancuernas-inclinado', name: 'Pájaro con mancuernas inclinado',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['trapecio', 'lumbares'],
    modality: 'home', equipment: ['Mancuernas ligeras'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Con una mancuerna ligera en cada mano, inclina el tronco desde la cadera y flexiona las rodillas.',
      'Separa los brazos hacia los lados con los codos suaves y los hombros lejos de las orejas.',
      'Baja lentamente las mancuernas sin mover el torso para generar impulso.'
    ],
    commonMistakes: ['Balancear la espalda para lanzar las mancuernas.', 'Encoger los hombros al elevar los brazos.'],
    tips: ['Empieza con el peso mínimo que puedas sujetar cómodamente.', 'Reduce la inclinación si no puedes conservar la espalda neutra.']
  },
  {
    id: 'apertura-posterior-banda-unilateral', slug: 'apertura-posterior-banda-unilateral', name: 'Apertura posterior unilateral con banda',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['trapecio'],
    modality: 'home', equipment: ['Banda elástica ligera', 'Anclaje fijo y seguro'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Fija la banda a la altura del hombro y colócate de lado, sujetándola con la mano más alejada.',
      'Con el codo suave, desplaza el brazo desde delante del pecho hacia fuera sin girar el tronco.',
      'Regresa despacio y repite con el otro brazo manteniendo los hombros relajados.'
    ],
    commonMistakes: ['Elevar el hombro hacia la oreja al abrir el brazo.', 'Girar el cuerpo para compensar una tensión excesiva.'],
    tips: ['Revisa que el anclaje sea adecuado antes de tirar.', 'Mantén un recorrido corto si no controlas la vuelta.']
  },
  {
    id: 'remo-banda-codos-altos', slug: 'remo-banda-codos-altos', name: 'Remo con banda y codos abiertos',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['trapecio', 'dorsales'],
    modality: 'home', equipment: ['Banda elástica ligera', 'Anclaje fijo y seguro'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Fija una banda ligera delante de ti a la altura del pecho y sujeta sus extremos.',
      'Tira hacia la parte alta del torso separando los codos dentro de un rango cómodo.',
      'Extiende los brazos lentamente sin balancear el cuerpo ni encoger los hombros.'
    ],
    commonMistakes: ['Elevar los hombros hacia las orejas para vencer la banda.', 'Tirar con una sacudida o forzar los codos por encima de un ángulo cómodo.'],
    tips: ['Verifica que el anclaje no pueda abrirse ni desplazarse.', 'Escoge una resistencia baja y conserva el cuello relajado.']
  },
  {
    id: 'apertura-inversa-maquina', slug: 'apertura-inversa-maquina', name: 'Apertura inversa en máquina',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['trapecio'],
    modality: 'gym', equipment: ['Máquina de aperturas inversas'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta el asiento y apoya el pecho en el respaldo mirando hacia la máquina.',
      'Sujeta los agarres y separa los brazos en un arco cómodo.',
      'Vuelve lentamente sin despegar el pecho ni subir los hombros.'
    ],
    commonMistakes: ['Encoger los hombros al abrir los brazos.', 'Usar una carga que exige dar un impulso con el torso.'],
    tips: ['Pide ayuda para ajustar el asiento si no conoces el aparato.', 'Selecciona un peso ligero que puedas frenar en la vuelta.']
  },
  {
    id: 'extension-hombro-polea-unilateral', slug: 'extension-hombro-polea-unilateral', name: 'Extensión posterior unilateral en polea',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['dorsales', 'trapecio'],
    modality: 'gym', equipment: ['Polea ajustable', 'Asa individual'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Coloca una polea a la altura del pecho y sujeta el asa frente al cuerpo.',
      'Lleva el brazo ligeramente hacia atrás con el codo suave y el hombro relajado.',
      'Regresa con control y cambia de brazo al completar las repeticiones.'
    ],
    commonMistakes: ['Subir el hombro hacia la oreja al desplazar el asa.', 'Impulsar el torso hacia delante para mover más peso.'],
    tips: ['Utiliza una resistencia baja y un recorrido sin molestias.', 'Evita convertir el gesto en una extensión brusca del codo.']
  },
  {
    id: 'apertura-inversa-poleas-cruzadas', slug: 'apertura-inversa-poleas-cruzadas', name: 'Apertura inversa en poleas cruzadas',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['trapecio'],
    modality: 'gym', equipment: ['Dos poleas ajustables', 'Asas individuales'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta las poleas a la altura de los hombros y toma cada asa con la mano contraria.',
      'Separa los brazos hacia los lados sin levantar los hombros ni mover el tronco.',
      'Regresa despacio manteniendo las manos bajo control delante del pecho.'
    ],
    commonMistakes: ['Encoger los hombros para abrir más los brazos.', 'Dar un tirón con la espalda para vencer ambas cargas.'],
    tips: ['Revisa que los cables no rocen entre sí durante el movimiento.', 'Empieza con la resistencia mínima de cada lado.']
  },
  {
    id: 'pajaro-banco-inclinado', slug: 'pajaro-banco-inclinado', name: 'Pájaro con pecho apoyado en banco inclinado',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['trapecio'],
    modality: 'gym', equipment: ['Banco ajustable', 'Mancuernas ligeras'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Apoya el pecho en un banco inclinado y deja colgar unas mancuernas ligeras.',
      'Abre los brazos lateralmente con los codos suaves sin levantar el torso.',
      'Desciende despacio sin encoger los hombros hacia las orejas.'
    ],
    commonMistakes: ['Despegar el pecho para impulsar las pesas.', 'Subir los hombros en lugar de controlar la apertura de los brazos.'],
    tips: ['Ajusta la altura para que las mancuernas no toquen el suelo.', 'Mantén el cuello alineado con el respaldo.']
  },
  {
    id: 'remo-polea-codos-abiertos', slug: 'remo-polea-codos-abiertos', name: 'Remo en polea con agarre ancho y codos abiertos',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['trapecio', 'dorsales', 'biceps'],
    modality: 'gym', equipment: ['Polea ajustable', 'Barra de agarre ancho'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Sujeta la barra con un agarre ancho cómodo y adopta una postura estable frente a la polea.',
      'Acerca la barra a la parte alta del torso con los codos abiertos dentro de un rango tolerable.',
      'Devuelve la barra lentamente sin encoger los hombros ni balancear el tronco.'
    ],
    commonMistakes: ['Elevar los hombros hacia las orejas durante el tirón.', 'Impulsar el cuerpo hacia atrás o forzar los codos a una altura incómoda.'],
    tips: ['Mantén la columna neutra y la resistencia ligera.', 'Si el agarre ancho molesta, reduce la amplitud o cambia de ejercicio.']
  }
];
