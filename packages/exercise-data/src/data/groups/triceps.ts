import type { Exercise, MuscleGroup } from '../../types.js';

export const triceps: MuscleGroup = {
  id: 'triceps',
  slug: 'triceps',
  name: 'Tríceps',
  view: 'back',
  shortDescription: 'Ejercicios para entrenar la extensión del codo y los movimientos de empuje.',
  seoDescription: `El tríceps braquial ocupa la parte posterior del brazo y recibe su nombre de sus tres porciones: larga, lateral y medial. Su función principal es extender el codo. La porción larga también cruza el hombro, por lo que la posición del brazo modifica el contexto en el que trabaja. El tríceps participa cuando empujas una superficie o alejas una carga, junto con el pecho y los hombros. Esta ficha se centra en el brazo, no en la parte posterior del hombro.

Los ejercicios pueden organizarse en dos familias. En las extensiones se mueve sobre todo el antebrazo alrededor del codo, como en una extensión con banda o en polea. En los empujes intervienen varias articulaciones a la vez: unas flexiones con manos próximas o un press también solicitan pecho y hombros. Ninguna posición de manos es obligatoria; busca una separación que permita apoyar bien las palmas y mover los codos sin molestias.

En casa se puede comenzar empujando contra una pared o superficie firme y continuar con mancuernas ligeras o bandas. No apoyes el peso corporal sobre una silla que pueda deslizarse o volcar, ni sujetes una banda a un anclaje improvisado. En el gimnasio, la polea permite ajustar la resistencia de extensiones de pie y una máquina puede facilitar un recorrido guiado. Antes de usar cualquier equipo, revisa su ajuste y practica con una carga pequeña.

Para una extensión, mantén la zona superior del brazo relativamente estable y mueve el antebrazo con suavidad, sin bloquear con fuerza el codo. En una variante por encima de la cabeza, utiliza solo la amplitud que puedas controlar sin forzar los hombros o arquear la espalda. Si esa postura no es cómoda, una extensión con los brazos junto al cuerpo puede ser una alternativa. En los empujes, mantén la muñeca en una posición tolerable y detén la bajada cuando ya no puedas conservar el control.

Como referencia inicial, una o dos sesiones semanales separadas pueden ser suficientes para explorar el movimiento. La cantidad apropiada depende de tu experiencia y de lo que ya hagas para pecho y hombros: muchas flexiones y presses también emplean el tríceps. Selecciona unos pocos ejercicios y evita sumar todas las series de esta lista a una sesión que ya contiene mucho trabajo de empuje. Descansar y ajustar la resistencia forman parte del entrenamiento.

Los fallos frecuentes incluyen mover los hombros para compensar el cansancio, dejar que la banda tire del codo al volver y elegir una carga que obliga a cambiar la postura. También puede resultar incómodo colocar las manos excesivamente juntas o insistir en un recorrido forzado. Si aparece dolor, detén la serie y consulta con un profesional sanitario o del ejercicio. Complementa el trabajo del tríceps con bíceps y músculos de tirón para distribuir los movimientos del brazo a lo largo de la semana.`,
  relatedSlugs: ['pecho', 'hombros', 'biceps', 'antebrazos'],
  svgRegionId: 'triceps'
};

export const ejerciciosTriceps: readonly Exercise[] = [
  {
    id: 'empuje-pared-manos-proximas', slug: 'empuje-pared-manos-proximas', name: 'Empuje en pared con manos próximas',
    primaryGroup: 'triceps', secondaryGroups: ['pecho', 'hombros'],
    modality: 'home', equipment: ['Pared firme'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Coloca las palmas en una pared firme algo más juntas que los hombros, sin forzar las muñecas.',
      'Retrocede un paso y flexiona los codos mientras acercas el cuerpo a la pared.',
      'Empuja hasta volver a la posición inicial manteniendo el tronco alineado.'
    ],
    commonMistakes: ['Juntar tanto las manos que las muñecas pierden una posición cómoda.', 'Doblar la cintura en lugar de acercar todo el cuerpo.'],
    tips: ['Acerca los pies a la pared para reducir el esfuerzo.', 'Modifica ligeramente la separación de las manos si lo necesitas.']
  },
  {
    id: 'patada-triceps-botella', slug: 'patada-triceps-botella', name: 'Extensión de tríceps inclinada con mancuerna',
    primaryGroup: 'triceps', secondaryGroups: ['hombros'],
    modality: 'home', equipment: ['Mancuerna ligera', 'Superficie firme'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Apoya una mano en una superficie estable e inclina el tronco con la espalda cómoda.',
      'Sujeta la mancuerna con la otra mano y coloca el codo flexionado junto al costado.',
      'Extiende el codo hacia atrás sin mover el hombro y vuelve despacio.',
      'Cambia de brazo después de completar las repeticiones.'
    ],
    commonMistakes: ['Balancear todo el brazo para elevar la mancuerna.', 'Redondear la espalda al buscar más amplitud.'],
    tips: ['Una mancuerna ligera permite practicar la posición.', 'Mantén la mano de apoyo bien separada del borde de la superficie.']
  },
  {
    id: 'extension-triceps-banda-pisada', slug: 'extension-triceps-banda-pisada', name: 'Extensión de tríceps sobre la cabeza con banda',
    primaryGroup: 'triceps', secondaryGroups: ['hombros'],
    modality: 'home', equipment: ['Banda elástica'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Pisa el centro de una banda intacta y sujeta sus extremos por detrás de la cabeza.',
      'Sitúa los codos en una posición cómoda orientados hacia delante.',
      'Extiende los codos hacia arriba sin arquear el tronco.',
      'Flexiónalos lentamente manteniendo la banda sujeta bajo los pies.'
    ],
    commonMistakes: ['Permitir que la banda se deslice bajo el calzado.', 'Abrir los codos de golpe para superar una resistencia excesiva.'],
    tips: ['Prueba con una banda de poca resistencia antes de aumentar la tensión.', 'Si el brazo elevado causa molestias, elige una extensión junto al cuerpo.']
  },
  {
    id: 'press-cerrado-mancuernas-suelo', slug: 'press-cerrado-mancuernas-suelo', name: 'Press cerrado con mancuernas en el suelo',
    primaryGroup: 'triceps', secondaryGroups: ['pecho', 'hombros'],
    modality: 'home', equipment: ['Mancuernas ligeras', 'Esterilla'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Túmbate en una esterilla con las rodillas flexionadas y las mancuernas junto al pecho.',
      'Mantén los brazos próximos al torso y empuja las pesas hacia arriba.',
      'Baja lentamente hasta apoyar suavemente la parte superior de los brazos en el suelo.',
      'Al terminar, baja las mancuernas con cuidado antes de incorporarte.'
    ],
    commonMistakes: ['Golpear los codos contra el suelo al bajar.', 'Acercar tanto las pesas que las muñecas se doblan.'],
    tips: ['Elige cargas que puedas colocar y retirar sin perder el control.', 'Mantén los pies apoyados durante toda la serie.']
  },
  {
    id: 'flexiones-manos-proximas-suelo', slug: 'flexiones-manos-proximas-suelo', name: 'Flexiones de manos próximas',
    primaryGroup: 'triceps', secondaryGroups: ['pecho', 'hombros', 'abdominales'],
    modality: 'home', equipment: ['Peso corporal'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 5, max: 8 }, restSeconds: 120,
    steps: [
      'Apoya las manos algo más juntas que los hombros y estira las piernas detrás.',
      'Mantén el cuerpo alineado mientras flexionas los codos junto al torso.',
      'Desciende hasta una profundidad cómoda y empuja para regresar.'
    ],
    commonMistakes: ['Forzar las manos en una posición tan cerrada que duelan las muñecas.', 'Hundirse de la cadera al acercarse al suelo.'],
    tips: ['Domina antes los empujes con las manos elevadas.', 'Usa una separación que permita apoyar toda la palma sin molestias.']
  },
  {
    id: 'extension-triceps-polea-cuerda', slug: 'extension-triceps-polea-cuerda', name: 'Extensión de tríceps en polea con cuerda',
    primaryGroup: 'triceps', secondaryGroups: ['antebrazos'],
    modality: 'gym', equipment: ['Polea alta', 'Cuerda'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Conecta la cuerda a una polea alta y sujeta sus extremos frente al torso.',
      'Mantén los codos junto al cuerpo y extiéndelos hacia abajo.',
      'Vuelve lentamente hasta flexionarlos sin dejar que los hombros avancen.'
    ],
    commonMistakes: ['Inclinarse sobre la cuerda para mover más peso.', 'Separar los codos del cuerpo durante toda la bajada.'],
    tips: ['Comprueba que la cuerda esté bien fijada antes de tirar.', 'Deja que las manos se separen solo lo que resulte cómodo.']
  },
  {
    id: 'extension-triceps-maquina', slug: 'extension-triceps-maquina', name: 'Extensión de tríceps en máquina',
    primaryGroup: 'triceps', secondaryGroups: ['antebrazos'],
    modality: 'gym', equipment: ['Máquina de extensión de tríceps'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta el asiento y los apoyos siguiendo la trayectoria de la máquina.',
      'Sujeta los agarres con las muñecas cómodas y extiende los codos.',
      'Regresa despacio sin dejar que el peso golpee al final del recorrido.'
    ],
    commonMistakes: ['Escoger una posición del asiento que obliga a levantar los hombros.', 'Bloquear los codos con un golpe al terminar la extensión.'],
    tips: ['Pide que te enseñen los ajustes del equipo si es la primera vez.', 'Revisa que puedas mantener los pies estables.']
  },
  {
    id: 'extension-triceps-polea-unilateral', slug: 'extension-triceps-polea-unilateral', name: 'Extensión unilateral de tríceps en polea',
    primaryGroup: 'triceps', secondaryGroups: ['antebrazos'],
    modality: 'gym', equipment: ['Polea alta', 'Asa individual'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Sujeta un asa conectada a la polea alta y coloca el codo al lado del cuerpo.',
      'Extiende el codo hacia abajo sin girar el tronco.',
      'Devuelve el asa de forma gradual y repite con el otro brazo.'
    ],
    commonMistakes: ['Rotar el cuerpo para ayudar al brazo que trabaja.', 'Elevar el hombro al acercar el asa de nuevo.'],
    tips: ['Selecciona una carga que ambos lados puedan controlar.', 'Coloca los pies separados para evitar que el cable te desequilibre.']
  },
  {
    id: 'extension-triceps-cuerda-cabeza', slug: 'extension-triceps-cuerda-cabeza', name: 'Extensión sobre la cabeza con cuerda en polea',
    primaryGroup: 'triceps', secondaryGroups: ['hombros'],
    modality: 'gym', equipment: ['Polea ajustable', 'Cuerda'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Sujeta la cuerda y colócate de espaldas a una polea ajustada por encima del torso.',
      'Da un paso estable y sitúa los codos flexionados cerca de la cabeza.',
      'Extiende los brazos hacia delante y arriba sin arquear la espalda.',
      'Regresa con control hasta una flexión cómoda de los codos.'
    ],
    commonMistakes: ['Abrir demasiado los codos para compensar la carga.', 'Llevar el cable contra el cuello durante el recorrido.'],
    tips: ['Sitúa la polea y los pies para que el cable quede libre.', 'Si la posición elevada molesta, utiliza la extensión con los brazos junto al cuerpo.']
  },
  {
    id: 'extension-triceps-barra-ez-banco', slug: 'extension-triceps-barra-ez-banco', name: 'Extensión de tríceps con barra EZ en banco',
    primaryGroup: 'triceps', secondaryGroups: ['antebrazos'],
    modality: 'gym', equipment: ['Banco plano', 'Barra EZ'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 120,
    steps: [
      'Túmbate en un banco con los pies apoyados y sujeta la barra con ayuda si es necesario.',
      'Coloca los brazos sobre el torso y flexiona los codos para bajar la barra de forma controlada.',
      'Detén la barra antes de que se acerque peligrosamente a la cabeza.',
      'Extiende los codos y devuelve la barra al soporte con seguridad al terminar.'
    ],
    commonMistakes: ['Dejar caer la barra hacia la cara al flexionar los codos.', 'Separar la espalda del banco para levantar una carga excesiva.'],
    tips: ['Empieza con una barra ligera y pide supervisión.', 'Mantén espacio libre alrededor del banco y no fuerces la amplitud.']
  }
];
