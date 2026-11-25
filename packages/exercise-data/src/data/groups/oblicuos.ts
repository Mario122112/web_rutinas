import type { Exercise, MuscleGroup } from '../../types.js';

export const oblicuos: MuscleGroup = {
  id: 'oblicuos',
  slug: 'oblicuos',
  name: 'Oblicuos',
  view: 'front',
  shortDescription: 'Movimientos de rotación, inclinación lateral y control del tronco.',
  seoDescription: `Los oblicuos externos e internos se sitúan a los lados del abdomen y colaboran con el recto abdominal y el transverso. Participan en la rotación y la inclinación lateral del tronco y también ayudan a resistir movimientos que intentan girarlo o desplazarlo. Al caminar, sostener una carga a un lado o mover los brazos, su trabajo se combina con el de la espalda y la pelvis. No es posible aislar completamente un músculo en un gesto cotidiano.

Esta ficha reúne movimientos dinámicos y ejercicios de estabilidad. Una plancha lateral adaptada enseña a sostener el cuerpo de lado; una rotación sentada requiere mover el torso de forma moderada y controlada. En el gimnasio, un leñador con polea permite trabajar una trayectoria diagonal y el press Pallof plantea una tarea diferente: mantener el tronco orientado al frente mientras la resistencia tira hacia un lado. Elige la opción que puedas realizar sin dolor y sin necesidad de forzar la columna.

En casa basta una esterilla para una plancha o una rotación sin carga. Una mancuerna ligera permite explorar la inclinación lateral si puedes mantener el equilibrio. En el gimnasio, ajusta la altura y el peso de la polea antes de empezar y comprueba que el cable y los accesorios estén libres. No necesitas girar al límite de tu movilidad ni añadir una carga elevada para que el movimiento requiera atención.

Practica primero cada posición con poca resistencia. En la plancha lateral con rodillas apoyadas, coloca el codo bajo el hombro y eleva la pelvis hasta alinear el tronco sin dejar que ruede hacia delante. En una rotación sentada, mantén los pies apoyados y gira solo hasta donde controles la postura. En el Pallof, coloca los pies estables y evita que las manos o las costillas se desplacen al extender los brazos. Respira con naturalidad en todas las variantes.

Una o dos sesiones semanales separadas pueden ser un punto de partida orientativo. Selecciona unos pocos ejercicios y considera que el abdomen y los oblicuos también colaboran en planchas frontales, caminatas con carga y otros movimientos de pie. Distribuir el trabajo entre lados y dejar tiempo para recuperarte es más útil que acumular todas las series de esta lista en un solo día.

Entre los errores habituales están girar con sacudidas, inclinar el cuello para alcanzar más amplitud y dejar caer la pelvis durante una posición lateral. Con poleas, también conviene evitar que la resistencia arrastre el tronco al volver. Reduce el peso o acorta el recorrido si no puedes controlar la técnica; si aparece dolor, detén la actividad y consulta con un profesional sanitario o del ejercicio. Combina el trabajo lateral con ejercicios abdominales y de espalda para desarrollar distintas tareas de control del tronco.`,
  relatedSlugs: ['abdominales', 'lumbares', 'hombros', 'gluteos'],
  svgRegionId: 'oblicuos'
};

export const ejerciciosOblicuos: readonly Exercise[] = [
  {
    id: 'plancha-lateral-rodillas', slug: 'plancha-lateral-rodillas', name: 'Plancha lateral con rodillas apoyadas',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales', 'hombros'],
    modality: 'home', equipment: ['Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'time', seconds: 15 }, restSeconds: 75,
    steps: [
      'Túmbate de lado con las rodillas flexionadas y coloca el codo bajo el hombro.',
      'Eleva la pelvis hasta alinear hombro, cadera y rodillas.',
      'Mantén la posición respirando y repite el tiempo indicado en el otro lado.'
    ],
    commonMistakes: ['Dejar que el hombro se desplome sobre el codo.', 'Rotar el pecho hacia el suelo al levantar la pelvis.'],
    tips: ['Apoya las rodillas sobre una esterilla antideslizante.', 'Reduce el tiempo si la posición deja de ser estable.']
  },
  {
    id: 'inclinacion-lateral-sentado', slug: 'inclinacion-lateral-sentado', name: 'Inclinación lateral sentado sin carga',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales', 'lumbares'],
    modality: 'home', equipment: ['Silla estable'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Siéntate con los pies apoyados y las manos a los lados de los muslos.',
      'Desliza una mano hacia la rodilla inclinando suavemente el tronco hacia ese lado.',
      'Regresa al centro y alterna hacia el otro lado sin girar el cuerpo.'
    ],
    commonMistakes: ['Encoger el hombro para simular una inclinación mayor.', 'Despegar una cadera de la silla al bajar.'],
    tips: ['Usa una silla firme sin ruedas.', 'Cuenta una repetición después de inclinarte hacia ambos lados.']
  },
  {
    id: 'giro-ruso-controlado-sin-carga', slug: 'giro-ruso-controlado-sin-carga', name: 'Giro ruso controlado sin carga',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales'],
    modality: 'home', equipment: ['Esterilla'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Siéntate sobre una esterilla con las rodillas flexionadas y los pies apoyados.',
      'Inclina ligeramente el tronco hacia atrás manteniendo una postura cómoda.',
      'Gira suavemente hombros y manos hacia un lado y después hacia el otro, sin movimientos bruscos.'
    ],
    commonMistakes: ['Redondear en exceso la espalda para alcanzar el suelo.', 'Girar con sacudidas o forzar el final del recorrido.'],
    tips: ['Mantén las manos delante del pecho y limita la amplitud.', 'Una repetición comprende un giro controlado a cada lado.']
  },
  {
    id: 'inclinacion-lateral-mancuerna-casa', slug: 'inclinacion-lateral-mancuerna-casa', name: 'Inclinación lateral con mancuerna ligera',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales', 'lumbares'],
    modality: 'home', equipment: ['Mancuerna ligera'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ponte de pie con una mancuerna ligera en una mano y los pies separados.',
      'Inclina el torso lentamente hacia el lado de la pesa sin girar los hombros.',
      'Vuelve al centro y completa las repeticiones antes de cambiar de mano.'
    ],
    commonMistakes: ['Descender hasta perder el equilibrio o forzar la cintura.', 'Rotar el tronco para bajar más la mancuerna.'],
    tips: ['Utiliza una amplitud corta y una carga fácil de sujetar.', 'Realiza el mismo número de repeticiones en cada lado.']
  },
  {
    id: 'plancha-lateral-piernas-extendidas', slug: 'plancha-lateral-piernas-extendidas', name: 'Plancha lateral con piernas extendidas',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales', 'hombros'],
    modality: 'home', equipment: ['Esterilla'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'time', seconds: 20 }, restSeconds: 90,
    steps: [
      'Apoya un antebrazo y los laterales de los pies sobre una superficie firme.',
      'Eleva la pelvis y mantén una línea cómoda desde hombros hasta pies.',
      'Baja con control y repite el tiempo indicado apoyando el otro antebrazo.'
    ],
    commonMistakes: ['Hundirse desde el hombro de apoyo.', 'Mantener la posición cuando la cadera cae hacia el suelo.'],
    tips: ['Domina antes la variante con rodillas apoyadas.', 'Separa ligeramente los pies si necesitas una base más estable.']
  },
  {
    id: 'pallof-polea', slug: 'pallof-polea', name: 'Press Pallof en polea',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales', 'hombros'],
    modality: 'gym', equipment: ['Polea ajustable', 'Asa individual'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Ajusta la polea a la altura del pecho y colócate de lado, sujetando el asa con ambas manos.',
      'Separa los pies y extiende las manos al frente sin dejar que el tronco gire.',
      'Acerca las manos al pecho con control y repite al cambiar de lado.'
    ],
    commonMistakes: ['Permitir que la polea gire las costillas en cada extensión.', 'Desplazar el peso a una sola pierna para compensar.'],
    tips: ['Selecciona una resistencia que permita mantener el tronco orientado al frente.', 'Realiza la misma cantidad de repeticiones mirando hacia cada lado.']
  },
  {
    id: 'inclinacion-lateral-polea-baja', slug: 'inclinacion-lateral-polea-baja', name: 'Inclinación lateral en polea baja',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales', 'lumbares'],
    modality: 'gym', equipment: ['Polea baja', 'Asa individual'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Sitúate de lado junto a la polea baja y sujeta el asa con la mano más próxima.',
      'Inclina ligeramente el tronco alejándote de la polea sin rotar los hombros.',
      'Vuelve despacio al centro y repite con el otro lado.'
    ],
    commonMistakes: ['Doblar el brazo para desplazar el asa en vez de inclinar el torso.', 'Llevar la cadera hacia un lado para mover más peso.'],
    tips: ['Empieza con el peso mínimo de la máquina.', 'Ajusta la distancia para que el cable no roce con la pierna.']
  },
  {
    id: 'lenador-polea-diagonal', slug: 'lenador-polea-diagonal', name: 'Leñador diagonal en polea',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales', 'hombros'],
    modality: 'gym', equipment: ['Polea alta', 'Asa individual'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Coloca una polea alta a un lado y toma el asa con ambas manos.',
      'Desplaza el asa en diagonal hacia el lado contrario acompañando el gesto con caderas y pies.',
      'Regresa sin que el cable tire bruscamente de los brazos y cambia de lado.'
    ],
    commonMistakes: ['Girar la cintura de golpe manteniendo los pies rígidos.', 'Dejar que la carga arrastre el tronco en la vuelta.'],
    tips: ['Usa una resistencia moderada que permita controlar la trayectoria.', 'Mantén la rotación dentro de una amplitud cómoda.']
  },
  {
    id: 'rotacion-tronco-maquina', slug: 'rotacion-tronco-maquina', name: 'Rotación de tronco en máquina',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales'],
    modality: 'gym', equipment: ['Máquina de rotación de tronco'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta el asiento y los apoyos para mantener una posición cómoda en la máquina.',
      'Selecciona un recorrido corto y gira con suavidad contra una resistencia ligera.',
      'Vuelve lentamente y cambia el sentido según las instrucciones del equipo.'
    ],
    commonMistakes: ['Seleccionar un rango que obliga a girar más allá de lo cómodo.', 'Impulsar la carga con un movimiento rápido del cuerpo.'],
    tips: ['Pide ayuda para regular los topes si no conoces el aparato.', 'Interrumpe el movimiento si no puedes controlar la vuelta.']
  },
  {
    id: 'rotacion-landmine-controlada', slug: 'rotacion-landmine-controlada', name: 'Rotación controlada con landmine',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales', 'hombros'],
    modality: 'gym', equipment: ['Barra ligera', 'Soporte landmine fijo'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 120,
    steps: [
      'Comprueba que la barra esté fijada en el soporte y sujeta el extremo libre con ambas manos.',
      'Desplaza la barra suavemente hacia un lado, dejando que pies y caderas acompañen el giro.',
      'Vuelve al centro y repite hacia el otro lado sin forzar la cintura.'
    ],
    commonMistakes: ['Bloquear los pies y girar bruscamente la zona lumbar.', 'Usar una barra cargada que no permite frenar el movimiento.'],
    tips: ['Aprende el patrón con una barra ligera y supervisión.', 'Cuenta una repetición tras completar ambos lados con control.']
  }
];
