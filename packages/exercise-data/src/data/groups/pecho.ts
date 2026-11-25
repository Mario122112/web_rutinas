import type { Exercise, MuscleGroup } from '../../types.js';

export const pecho: MuscleGroup = {
  id: 'pecho',
  slug: 'pecho',
  name: 'Pecho',
  view: 'front',
  shortDescription: 'Ejercicios de empuje para trabajar los músculos pectorales.',
  seoDescription: `El pecho incluye principalmente el pectoral mayor, un músculo amplio situado en la parte anterior del tórax, y el pectoral menor, que se encuentra por debajo. El pectoral mayor participa en movimientos del brazo hacia delante y hacia el centro del cuerpo; sus distintas fibras colaboran de forma diferente según la dirección del movimiento. El pectoral menor interviene en la posición y el movimiento de la escápula. No es necesario memorizar cada fibra para entrenar: comprender que los brazos, los hombros y las escápulas se mueven juntos ayuda a elegir un recorrido cómodo.

Los ejercicios de empuje, como las flexiones y los presses, permiten trabajar el pecho junto con los tríceps y la parte anterior de los hombros. Los movimientos de apertura o aproximación de los brazos también solicitan los pectorales, aunque suelen utilizar cargas menores. En casa se puede empezar con flexiones apoyando las manos en una superficie estable y, si se dispone de una banda, probar un press con resistencia ligera. En el gimnasio se pueden utilizar máquinas, poleas o pesos libres. Ninguna variante es imprescindible: escoge las que puedas controlar y para las que tengas material adecuado.

Antes de comenzar, dedica unos minutos a mover los hombros y ensaya el gesto sin carga o con una resistencia ligera. Ajusta la altura de las manos, el banco o la máquina a tu anatomía; el recorrido no debe forzar las articulaciones. En una flexión, mantén el cuerpo alineado y baja solo hasta donde puedas conservar el control. En un press, apoya bien los pies y procura que las muñecas no se doblen excesivamente. Respira con naturalidad, evitando aguantar el aire de forma prolongada.

La frecuencia depende de la experiencia, el resto del entrenamiento y la recuperación. Para empezar, puedes repartir el trabajo en una o dos sesiones semanales no consecutivas, observar cómo respondes y dejar tiempo suficiente entre esfuerzos exigentes. No es obligatorio realizar todos los ejercicios de la lista en una sesión: selecciona unos pocos y prioriza una técnica cuidada. Si estás retomando la actividad, utiliza menos series y una resistencia que permita detenerte antes de perder el control.

Entre los errores habituales están abrir los codos de forma exagerada, rebotar al final del recorrido, levantar una carga que impide controlar la bajada y entrenar siempre con molestias. También conviene evitar una superficie inestable o una silla que pueda desplazarse. Si aparece dolor, detén el ejercicio y consulta con un profesional sanitario o del ejercicio antes de continuar.

Los hombros anteriores y los tríceps participan en muchos empujes, mientras que los músculos de la espalda ayudan a controlar la posición de las escápulas. Por eso tiene sentido combinar el trabajo de pecho con ejercicios de tirón y con un programa general equilibrado. El abdomen contribuye a mantener la posición en las flexiones, pero no sustituye al movimiento de los brazos. Las recomendaciones de esta página son orientativas y deben adaptarse a cada persona; consulta con un profesional antes de empezar una rutina.`,
  relatedSlugs: ['hombros', 'triceps', 'dorsales', 'abdominales'],
  svgRegionId: 'pecho'
};

export const ejerciciosPecho: readonly Exercise[] = [
  {
    id: 'flexiones-pared', slug: 'flexiones-pared', name: 'Flexiones en pared',
    primaryGroup: 'pecho', secondaryGroups: ['hombros', 'triceps'],
    modality: 'home', equipment: ['Pared firme'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Coloca las manos en una pared firme a la altura del pecho y retrocede un paso.',
      'Mantén el cuerpo alineado y flexiona los codos para acercar el pecho a la pared.',
      'Empuja la pared hasta regresar despacio a la posición inicial.'
    ],
    commonMistakes: ['Hundirse desde la cintura en lugar de mover el cuerpo en bloque.', 'Acercar la cara a la pared adelantando la cabeza.'],
    tips: ['Acerca los pies a la pared si necesitas menos dificultad.', 'Deja que los codos apunten en diagonal, sin forzarlos hacia fuera.']
  },
  {
    id: 'flexiones-inclinadas', slug: 'flexiones-inclinadas', name: 'Flexiones con manos elevadas',
    primaryGroup: 'pecho', secondaryGroups: ['hombros', 'triceps', 'abdominales'],
    modality: 'home', equipment: ['Superficie elevada firme y estable'], level: 'beginner',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Apoya las manos en una encimera o banco que no pueda desplazarse.',
      'Aleja los pies hasta formar una línea desde los hombros hasta los talones.',
      'Baja el pecho hacia el apoyo con los codos en diagonal.',
      'Empuja hasta extender los brazos sin perder la alineación.'
    ],
    commonMistakes: ['Usar un apoyo que resbala o vuelca.', 'Dejar caer la cadera al acercarse a la superficie.'],
    tips: ['Una superficie más alta suele facilitar el movimiento.', 'Detén la bajada si ya no puedes mantener la postura.']
  },
  {
    id: 'flexiones-suelo', slug: 'flexiones-suelo', name: 'Flexiones en el suelo',
    primaryGroup: 'pecho', secondaryGroups: ['hombros', 'triceps', 'abdominales'],
    modality: 'home', equipment: ['Peso corporal'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 12 }, restSeconds: 90,
    steps: [
      'Apoya manos y puntas de los pies en el suelo, con las manos algo separadas de los hombros.',
      'Mantén abdomen y glúteos activos mientras flexionas los codos.',
      'Desciende de forma controlada hasta una profundidad cómoda.',
      'Empuja el suelo y vuelve arriba manteniendo el cuerpo alineado.'
    ],
    commonMistakes: ['Levantar o hundir la cadera durante la repetición.', 'Dejar que la cabeza caiga entre los hombros.'],
    tips: ['Utiliza una superficie elevada si no puedes controlar la bajada.', 'Termina la serie antes de que la técnica se deteriore.']
  },
  {
    id: 'press-pecho-banda', slug: 'press-pecho-banda', name: 'Press de pecho con banda',
    primaryGroup: 'pecho', secondaryGroups: ['hombros', 'triceps'],
    modality: 'home', equipment: ['Banda elástica'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Pasa una banda sin daños por detrás de la parte alta de la espalda y sujeta sus extremos.',
      'De pie, adelanta un pie y coloca las manos a los lados del pecho.',
      'Empuja las manos hacia delante sin elevar los hombros hacia las orejas.',
      'Regresa lentamente hasta notar una tensión cómoda.'
    ],
    commonMistakes: ['Usar una banda deteriorada o sujetarla de forma insegura.', 'Arquear la zona lumbar para completar el empuje.'],
    tips: ['Elige una banda ligera que permita controlar también la vuelta.', 'Mantén ambas manos a una altura similar.']
  },
  {
    id: 'flexiones-pies-elevados', slug: 'flexiones-pies-elevados', name: 'Flexiones con pies elevados',
    primaryGroup: 'pecho', secondaryGroups: ['hombros', 'triceps', 'abdominales'],
    modality: 'home', equipment: ['Escalón bajo firme y estable'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 5, max: 8 }, restSeconds: 120,
    steps: [
      'Apoya las puntas de los pies sobre un escalón bajo que no se desplace y las manos en el suelo.',
      'Alinea tronco y piernas, y flexiona los codos lentamente.',
      'Desciende hasta donde puedas mantener una posición cómoda de hombros.',
      'Empuja el suelo para volver a la posición inicial.'
    ],
    commonMistakes: ['Elegir una altura que obliga a arquear la espalda.', 'Apoyar los pies sobre un objeto que puede volcar.'],
    tips: ['Domina primero las flexiones en el suelo.', 'Reduce la altura o vuelve a la variante básica si pierdes estabilidad.']
  },
  {
    id: 'press-pecho-maquina', slug: 'press-pecho-maquina', name: 'Press de pecho en máquina',
    primaryGroup: 'pecho', secondaryGroups: ['hombros', 'triceps'],
    modality: 'gym', equipment: ['Máquina de press de pecho'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta el asiento para que los agarres queden aproximadamente a la altura del pecho.',
      'Apoya la espalda en el respaldo y coloca los pies estables en el suelo.',
      'Empuja los agarres hacia delante sin bloquear bruscamente los codos.',
      'Vuelve despacio hasta un punto cómodo sin dejar caer la carga.'
    ],
    commonMistakes: ['Ajustar el asiento demasiado alto o bajo para la máquina.', 'Separar la espalda del respaldo al empujar.'],
    tips: ['Prueba primero la trayectoria con poca carga.', 'Solicita ayuda para regular el asiento si no conoces la máquina.']
  },
  {
    id: 'press-mancuernas-banco-plano', slug: 'press-mancuernas-banco-plano', name: 'Press con mancuernas en banco plano',
    primaryGroup: 'pecho', secondaryGroups: ['hombros', 'triceps'],
    modality: 'gym', equipment: ['Banco plano', 'Mancuernas'], level: 'beginner',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Siéntate con las mancuernas sobre los muslos y recuéstate con cuidado en el banco.',
      'Coloca los pies firmes en el suelo y sitúa las mancuernas junto al pecho.',
      'Empuja hacia arriba con una trayectoria controlada y las muñecas alineadas.',
      'Baja lentamente hasta una profundidad cómoda y repite.'
    ],
    commonMistakes: ['Dejar que las mancuernas caigan sin control.', 'Separar mucho los codos y forzar el recorrido inferior.'],
    tips: ['Elige mancuernas que puedas colocar y retirar con seguridad.', 'Pide supervisión si no conoces la técnica.']
  },
  {
    id: 'press-inclinado-mancuernas', slug: 'press-inclinado-mancuernas', name: 'Press inclinado con mancuernas',
    primaryGroup: 'pecho', secondaryGroups: ['hombros', 'triceps'],
    modality: 'gym', equipment: ['Banco ajustable', 'Mancuernas'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Ajusta el respaldo con una inclinación moderada y siéntate con los pies apoyados.',
      'Coloca las mancuernas a los lados del pecho con las muñecas alineadas.',
      'Empuja hacia arriba sin encoger los hombros.',
      'Baja con control hasta una posición cómoda antes de repetir.'
    ],
    commonMistakes: ['Colocar el respaldo casi vertical y perder la posición elegida.', 'Chocar las mancuernas arriba en cada repetición.'],
    tips: ['Comienza con menos carga que en una variante que domines mejor.', 'Ajusta la inclinación si notas molestias en los hombros.']
  },
  {
    id: 'aperturas-poleas-pecho', slug: 'aperturas-poleas-pecho', name: 'Aperturas de pecho en poleas',
    primaryGroup: 'pecho', secondaryGroups: ['hombros'],
    modality: 'gym', equipment: ['Dos poleas ajustables', 'Asas'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: [
      'Ajusta las poleas a una altura cómoda y sujeta un asa en cada mano.',
      'Da un paso al frente y mantén una ligera flexión de codos.',
      'Acerca las manos por delante del torso sin cambiar mucho el ángulo de los codos.',
      'Separa los brazos lentamente hasta un estiramiento cómodo.'
    ],
    commonMistakes: ['Llevar los brazos demasiado atrás buscando un estiramiento forzado.', 'Balancear el tronco para mover más carga.'],
    tips: ['Usa poca resistencia hasta dominar la trayectoria.', 'Mantén los pies separados para ganar estabilidad.']
  },
  {
    id: 'press-banca-barra', slug: 'press-banca-barra', name: 'Press de banca con barra',
    primaryGroup: 'pecho', secondaryGroups: ['hombros', 'triceps'],
    modality: 'gym', equipment: ['Banco de press', 'Barra', 'Soportes de seguridad'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 5, max: 8 }, restSeconds: 150,
    steps: [
      'Ajusta los soportes de seguridad y túmbate con los ojos aproximadamente bajo la barra.',
      'Apoya los pies, sujeta la barra con un agarre cómodo y retírala de los soportes.',
      'Baja la barra controladamente hacia la zona media del pecho.',
      'Empuja hacia arriba y devuelve la barra a los soportes al acabar la serie.'
    ],
    commonMistakes: ['Rebotar la barra sobre el pecho.', 'Entrenar sin topes ni una persona que supervise cuando la carga lo requiere.'],
    tips: ['Practica primero con una carga ligera y pide supervisión.', 'Comprueba que los soportes estén a una altura que permita depositar la barra.']
  }
];
