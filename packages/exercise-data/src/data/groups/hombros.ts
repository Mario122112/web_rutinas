import type { Exercise, MuscleGroup } from '../../types.js';

export const hombros: MuscleGroup = {
  id: 'hombros',
  slug: 'hombros',
  name: 'Hombros anteriores y laterales',
  view: 'front',
  shortDescription: 'Movimientos de empuje y elevación para las porciones anterior y lateral del deltoides.',
  seoDescription: `El deltoides recubre la parte exterior del hombro y se suele describir por sus porciones anterior, lateral y posterior. Esta ficha se centra en las dos primeras: la anterior ayuda a elevar el brazo hacia delante y participa en movimientos de empuje, mientras que la lateral contribuye a separar el brazo del cuerpo. La porción posterior tiene una ficha propia. En cualquier dirección, el hombro trabaja junto con la escápula y otros músculos que ayudan a controlar la articulación.

Para estimular estas zonas se pueden combinar elevaciones y presses. Una elevación frontal lleva el brazo hacia delante; una lateral lo separa a los lados, normalmente con las manos algo por delante del cuerpo. Un press por encima de la cabeza añade trabajo de extensión del codo y requiere coordinar el tronco, los brazos y las escápulas. No hace falta realizar todas las variantes: escoge movimientos que puedas hacer sin dolor y cuya carga te permita controlar tanto la subida como la bajada.

En casa sirven unas mancuernas ligeras o una banda en buen estado. Comprueba que la banda quede firmemente pisada antes de iniciar el movimiento. En el gimnasio puedes regular una máquina de press o probar poleas y mancuernas. Las elevaciones suelen exigir menos carga que los presses; empieza con una resistencia que permita detenerte sin balancear el cuerpo. Si una posición por encima de la cabeza resulta incómoda, utiliza una trayectoria más corta y busca orientación profesional.

Antes de entrenar, mueve los hombros suavemente y practica cada gesto sin resistencia o con muy poca carga. Mantén las muñecas en una posición cómoda y evita elevarlas tirando de ellas hacia atrás. Al levantar los brazos, no fuerces una altura concreta: sube hasta donde controles el recorrido y puedas respirar con naturalidad. En los presses, apoya bien los pies y procura que las costillas no se proyecten hacia delante para compensar el peso.

Una o dos sesiones semanales pueden ser un punto de partida orientativo, separadas por tiempo suficiente para recuperarte. Ten en cuenta que el pecho también implica al deltoides anterior en muchas flexiones y presses; acumular todas esas series en días consecutivos puede resultar demasiado exigente. Ajusta la cantidad de trabajo al resto de tu semana y deja repeticiones en reserva cuando estás aprendiendo.

Entre los errores frecuentes están encoger los hombros para levantar una carga excesiva, balancear el torso y bajar los brazos sin control. También conviene evitar forzar el brazo hacia atrás o insistir si aparece dolor. Detén el ejercicio ante molestias y consulta con un profesional sanitario o del ejercicio. Complementa el trabajo anterior y lateral con ejercicios de espalda y con la ficha del deltoides posterior para organizar un entrenamiento equilibrado, sin considerar ninguna variante imprescindible.`,
  relatedSlugs: ['pecho', 'triceps', 'trapecio', 'hombros-posteriores'],
  svgRegionId: 'hombros'
};

export const ejerciciosHombros: readonly Exercise[] = [
  {
    id: 'elevacion-frontal-botellas', slug: 'elevacion-frontal-botellas', name: 'Elevación frontal con mancuernas',
    primaryGroup: 'hombros', secondaryGroups: ['trapecio'],
    modality: 'home', equipment: ['Mancuernas ligeras'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Sujeta una mancuerna en cada mano con los brazos junto a los muslos.',
      'Eleva las manos hacia delante hasta una altura cómoda, sin impulsarte.',
      'Baja despacio las mancuernas y repite manteniendo el torso estable.'
    ],
    commonMistakes: ['Lanzar las mancuernas hacia arriba con un impulso de la cadera.', 'Doblar las muñecas mientras suben los brazos.'],
    tips: ['Usa poco peso para practicar el gesto.', 'Puedes alternar los brazos si así controlas mejor el movimiento.']
  },
  {
    id: 'elevacion-lateral-sentado', slug: 'elevacion-lateral-sentado', name: 'Elevación lateral sentado',
    primaryGroup: 'hombros', secondaryGroups: ['trapecio'],
    modality: 'home', equipment: ['Silla estable', 'Mancuernas ligeras'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Siéntate en una silla estable con los pies apoyados y una mancuerna a cada lado.',
      'Eleva los brazos lateralmente y ligeramente hacia delante con los codos suaves.',
      'Detén la subida a una altura cómoda y vuelve lentamente a la posición inicial.'
    ],
    commonMistakes: ['Inclinarse hacia atrás para mover las pesas.', 'Subir los hombros hacia las orejas al elevar los brazos.'],
    tips: ['Prueba primero sin peso para encontrar una trayectoria cómoda.', 'Mantén las manos relajadas sin apretar en exceso las mancuernas.']
  },
  {
    id: 'press-hombros-sentado-casa', slug: 'press-hombros-sentado-casa', name: 'Press de hombros sentado en casa',
    primaryGroup: 'hombros', secondaryGroups: ['triceps', 'trapecio'],
    modality: 'home', equipment: ['Silla estable', 'Mancuernas ligeras'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Siéntate con los pies firmes y lleva las mancuernas a los lados de los hombros.',
      'Empuja las pesas hacia arriba en un recorrido cómodo sin arquear el tronco.',
      'Baja las mancuernas lentamente hasta la altura inicial sin dejar que caigan.'
    ],
    commonMistakes: ['Extender demasiado la zona lumbar al final del empuje.', 'Utilizar una silla que se mueve al aplicar fuerza.'],
    tips: ['Elige cargas que puedas colocar y bajar sin ayuda.', 'Si el recorrido superior molesta, detente y consulta antes de continuar.']
  },
  {
    id: 'press-hombros-banda-pisada', slug: 'press-hombros-banda-pisada', name: 'Press de hombros con banda pisada',
    primaryGroup: 'hombros', secondaryGroups: ['triceps', 'trapecio'],
    modality: 'home', equipment: ['Banda elástica'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Pisa el centro de una banda sin daños y sujeta sus extremos junto a los hombros.',
      'Separa los pies para mantener el equilibrio y comprueba que la banda no se deslice.',
      'Extiende los brazos hacia arriba sin forzar la espalda.',
      'Vuelve despacio hasta que las manos queden otra vez cerca de los hombros.'
    ],
    commonMistakes: ['Pisar solo un borde de la banda y permitir que se escape.', 'Dejar que la tensión tire de las manos al bajar.'],
    tips: ['Reduce la resistencia usando una banda más ligera.', 'Entrena con calzado estable para sujetar la banda con seguridad.']
  },
  {
    id: 'flexiones-pica-manos-elevadas', slug: 'flexiones-pica-manos-elevadas', name: 'Flexiones en pica con manos elevadas',
    primaryGroup: 'hombros', secondaryGroups: ['triceps', 'trapecio'],
    modality: 'home', equipment: ['Superficie baja firme y estable'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 5, max: 8 }, restSeconds: 120,
    steps: [
      'Apoya las manos en un soporte bajo que no se desplace y los pies en el suelo.',
      'Eleva la cadera y forma una posición de pica, con la cabeza entre los brazos.',
      'Flexiona los codos para acercar la cabeza al soporte sin perder el equilibrio.',
      'Empuja con control hasta recuperar la posición inicial.'
    ],
    commonMistakes: ['Usar un apoyo que pueda resbalar bajo las manos.', 'Dejar caer la cabeza hacia la superficie sin controlar la bajada.'],
    tips: ['Practica antes el press sentado y otras variantes más sencillas.', 'Interrumpe la serie si no mantienes la estabilidad de hombros y manos.']
  },
  {
    id: 'press-hombros-maquina', slug: 'press-hombros-maquina', name: 'Press de hombros en máquina',
    primaryGroup: 'hombros', secondaryGroups: ['triceps', 'trapecio'],
    modality: 'gym', equipment: ['Máquina de press de hombros'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Regula el asiento de modo que puedas alcanzar los agarres sin forzar los hombros.',
      'Apoya la espalda y coloca ambos pies en el suelo.',
      'Empuja los agarres hacia arriba y regresa con lentitud hasta una posición cómoda.'
    ],
    commonMistakes: ['Despegar la espalda del respaldo al iniciar la subida.', 'Soltar la carga sobre el tope entre repeticiones.'],
    tips: ['Solicita ayuda para ajustar la máquina a tu altura.', 'Realiza una primera serie ligera para conocer su trayectoria.']
  },
  {
    id: 'elevacion-lateral-mancuernas-gym', slug: 'elevacion-lateral-mancuernas-gym', name: 'Elevación lateral con mancuernas de pie',
    primaryGroup: 'hombros', secondaryGroups: ['trapecio'],
    modality: 'gym', equipment: ['Mancuernas'], level: 'beginner',
    sets: 3, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: [
      'De pie, sujeta las mancuernas junto a los muslos y flexiona ligeramente las rodillas.',
      'Separa los brazos a los lados y algo hacia delante hasta una altura cómoda.',
      'Desciende de forma gradual sin golpear las pesas contra las piernas.'
    ],
    commonMistakes: ['Oscilar sobre los talones para levantar la carga.', 'Girar las muñecas bruscamente al llegar arriba.'],
    tips: ['Un par de mancuernas ligeras facilita un descenso controlado.', 'Deja un pequeño margen antes de perder la postura.']
  },
  {
    id: 'elevacion-frontal-polea', slug: 'elevacion-frontal-polea', name: 'Elevación frontal en polea baja',
    primaryGroup: 'hombros', secondaryGroups: ['trapecio'],
    modality: 'gym', equipment: ['Polea baja', 'Asa individual'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Coloca una polea abajo, toma el asa y sitúate de espaldas a la máquina.',
      'Con el brazo junto al cuerpo, eleva el asa por delante hasta una altura cómoda.',
      'Devuelve el asa lentamente sin permitir que el peso tire del brazo hacia atrás.',
      'Repite con el otro brazo manteniendo una postura estable.'
    ],
    commonMistakes: ['Dar pasos hacia delante para ayudar al brazo.', 'Usar una carga que obliga a subir el asa de golpe.'],
    tips: ['Comprueba que el cable no roce con tu cuerpo.', 'Ajusta la distancia a la polea para que la posición inicial sea cómoda.']
  },
  {
    id: 'elevacion-lateral-polea', slug: 'elevacion-lateral-polea', name: 'Elevación lateral unilateral en polea',
    primaryGroup: 'hombros', secondaryGroups: ['trapecio'],
    modality: 'gym', equipment: ['Polea baja', 'Asa individual'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: [
      'Sitúate de lado junto a una polea baja y toma el asa con la mano más alejada.',
      'Con el codo ligeramente flexionado, eleva el brazo hacia fuera y algo hacia delante.',
      'Regresa despacio sin apoyar el peso en la torre entre repeticiones.',
      'Cambia de lado y repite con una resistencia equivalente.'
    ],
    commonMistakes: ['Inclinar el torso para subir el asa más alto.', 'Mantener el cable rozando con fuerza contra la pierna.'],
    tips: ['Empieza con un peso pequeño que puedas frenar en la bajada.', 'Ajusta tu posición para que el cable tenga espacio libre.']
  },
  {
    id: 'press-hombros-barra-soporte', slug: 'press-hombros-barra-soporte', name: 'Press de hombros con barra desde soporte',
    primaryGroup: 'hombros', secondaryGroups: ['triceps', 'trapecio'],
    modality: 'gym', equipment: ['Barra', 'Soporte para barra'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 5, max: 8 }, restSeconds: 120,
    steps: [
      'Ajusta la barra en el soporte a una altura que puedas alcanzar con seguridad.',
      'Sujétala cerca de los hombros, retírala del soporte y estabiliza los pies.',
      'Empuja hacia arriba por una trayectoria cómoda sin exagerar el arco lumbar.',
      'Baja la barra con control y vuelve a colocarla en el soporte al terminar.'
    ],
    commonMistakes: ['Compensar el peso inclinando demasiado el tronco hacia atrás.', 'Alejarse tanto del soporte que resulte difícil devolver la barra.'],
    tips: ['Aprende el recorrido con poca carga y supervisión.', 'Mantén libre el espacio alrededor antes de retirar la barra.']
  }
];
