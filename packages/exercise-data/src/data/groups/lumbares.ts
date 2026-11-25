import type { Exercise, MuscleGroup } from '../../types.js';

export const lumbares: MuscleGroup = {
  id: 'lumbares',
  slug: 'lumbares',
  name: 'Lumbares',
  view: 'back',
  shortDescription: 'Trabajo de control del tronco, bisagra de cadera y estabilidad de la espalda.',
  seoDescription: `La región lumbar es la parte inferior de la espalda. Los erectores espinales recorren la columna y ayudan a mantener o extender el tronco; en esa tarea colaboran músculos profundos de la espalda, abdomen y cadera. Su función no consiste en permanecer rígidos todo el tiempo: participan en movimientos cotidianos y se coordinan con otras zonas cuando caminamos, levantamos un objeto o mantenemos el equilibrio.

Esta selección prioriza el control. El bird-dog propone extender un brazo y la pierna contraria sin girar la pelvis; el puente en el suelo reparte el trabajo con los glúteos y permite practicar una extensión de cadera suave. Una bisagra enseña a llevar la cadera hacia atrás manteniendo una posición cómoda de la espalda. En el gimnasio se pueden usar un banco romano, una máquina o una resistencia ligera para explorar el mismo tipo de coordinación, sin buscar cargas máximas.

Empieza por reconocer la diferencia entre mover la cadera y arquear la espalda. En una bisagra, flexiona ligeramente las rodillas, desplaza la cadera hacia atrás y deja que el tronco se incline en conjunto. En el puente, eleva la pelvis hasta donde puedas hacerlo sin exagerar el arco lumbar. En el bird-dog, alcanza lejos con brazo y pierna sin intentar levantarlos al máximo. Una respiración tranquila y un ritmo lento permiten detectar cuándo la postura empieza a cambiar.

En casa necesitas una esterilla y espacio libre; una pared puede servir como referencia para aprender la bisagra. Para añadir una banda o un peso, comprueba que el material esté en buen estado y que puedas mantener el control durante toda la serie. En un banco romano, regula el apoyo para que la cadera pueda moverse sin quedar atrapada. En un peso muerto rumano ligero, mantén la carga cerca del cuerpo y limita el descenso a la movilidad que te permita conservar la columna neutra.

La frecuencia depende de la experiencia y del resto de las actividades. Una o dos sesiones semanales separadas pueden orientar un comienzo, con pocas variantes y tiempo suficiente para recuperarte. Estos ejercicios también implican glúteos, isquiotibiales y abdominales; cuenta ese trabajo al organizar la semana. No hace falta completar toda la lista ni aumentar la carga si todavía estás aprendiendo el gesto.

Los errores comunes incluyen levantar las extremidades demasiado alto en el suelo, compensar con un arco lumbar excesivo y bajar una carga redondeando la espalda. Evita las sacudidas y termina la serie cuando no puedas mantener un movimiento cómodo. Si tienes dolor o una lesión previa, consulta con un profesional sanitario o del ejercicio antes de empezar; si aparece dolor durante la práctica, detente y consulta. Esta guía no sustituye una valoración individual ni prescribe ejercicios para tratar una lesión.`,
  relatedSlugs: ['abdominales', 'oblicuos', 'gluteos', 'isquiotibiales'],
  svgRegionId: 'lumbares'
};

export const ejerciciosLumbares: readonly Exercise[] = [
  {
    id: 'bird-dog-controlado', slug: 'bird-dog-controlado', name: 'Extensión alterna en cuadrupedia',
    primaryGroup: 'lumbares', secondaryGroups: ['abdominales', 'gluteos'],
    modality: 'home', equipment: ['Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 75,
    steps: [
      'Apoya manos y rodillas sobre una esterilla, con las manos bajo los hombros.',
      'Extiende lentamente un brazo y la pierna contraria manteniendo la pelvis estable.',
      'Vuelve a apoyar ambas extremidades y cambia de lado.'
    ],
    commonMistakes: ['Elevar la pierna hasta arquear la zona lumbar.', 'Girar la pelvis para alcanzar más altura.'],
    tips: ['Empieza moviendo solo la pierna si coordinar ambas extremidades resulta difícil.', 'Una repetición comprende ambos lados.']
  },
  {
    id: 'puente-cadera-suelo', slug: 'puente-cadera-suelo', name: 'Puente de cadera en el suelo',
    primaryGroup: 'lumbares', secondaryGroups: ['gluteos', 'isquiotibiales', 'abdominales'],
    modality: 'home', equipment: ['Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Colócate boca arriba, dobla las rodillas y apoya las plantas de los pies sobre la esterilla.',
      'Empuja el suelo con los pies y eleva la pelvis suavemente.',
      'Baja con control sin dejar caer la cadera sobre la esterilla.'
    ],
    commonMistakes: ['Elevar la pelvis arqueando exageradamente la espalda.', 'Separar los pies del suelo al subir.'],
    tips: ['Busca una altura cómoda, no la máxima posible.', 'Ajusta la distancia de los pies para que las rodillas se sientan estables.']
  },
  {
    id: 'bisagra-cadera-pared', slug: 'bisagra-cadera-pared', name: 'Bisagra de cadera hacia la pared',
    primaryGroup: 'lumbares', secondaryGroups: ['gluteos', 'isquiotibiales'],
    modality: 'home', equipment: ['Pared firme'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Ponte de pie a poca distancia de una pared, dándole la espalda.',
      'Flexiona ligeramente las rodillas y lleva la cadera hacia atrás manteniendo la columna neutra.',
      'Acerca suavemente la cadera a la pared y vuelve a ponerte erguido.'
    ],
    commonMistakes: ['Redondear la espalda en vez de desplazar la cadera.', 'Convertir el gesto en una sentadilla profunda.'],
    tips: ['Empieza cerca de la pared para practicar un recorrido corto.', 'Mantén el peso repartido por ambos pies.']
  },
  {
    id: 'superman-alterno-bajo', slug: 'superman-alterno-bajo', name: 'Superman alterno de amplitud baja',
    primaryGroup: 'lumbares', secondaryGroups: ['gluteos', 'hombros'],
    modality: 'home', equipment: ['Esterilla'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Túmbate boca abajo sobre una esterilla con los brazos hacia delante.',
      'Eleva ligeramente un brazo y la pierna contraria sin levantar la cabeza.',
      'Apoya de nuevo las extremidades y alterna al otro lado con suavidad.'
    ],
    commonMistakes: ['Levantar las extremidades de golpe hasta arquear la espalda.', 'Extender el cuello para mirar hacia delante.'],
    tips: ['Basta un despegue pequeño de la esterilla.', 'Si la posición boca abajo resulta incómoda, utiliza la cuadrupedia.']
  },
  {
    id: 'bisagra-cadera-banda-ligera', slug: 'bisagra-cadera-banda-ligera', name: 'Bisagra de cadera con banda ligera',
    primaryGroup: 'lumbares', secondaryGroups: ['gluteos', 'isquiotibiales'],
    modality: 'home', equipment: ['Banda elástica ligera'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Pisa una banda ligera y sujeta sus extremos delante de los hombros sin presionar el cuello.',
      'Con las rodillas suaves, lleva la cadera hacia atrás y mantén la columna neutra.',
      'Vuelve lentamente a la posición erguida sin dejar que la banda se deslice.'
    ],
    commonMistakes: ['Redondear la columna en vez de mantenerla neutra.', 'Pisar la banda de forma inestable y permitir que se escape.'],
    tips: ['Domina antes la bisagra sin resistencia.', 'Detén el descenso cuando ya no puedas mantener la postura.']
  },
  {
    id: 'extension-espalda-maquina-ligera', slug: 'extension-espalda-maquina-ligera', name: 'Extensión de espalda en máquina con carga ligera',
    primaryGroup: 'lumbares', secondaryGroups: ['gluteos', 'isquiotibiales'],
    modality: 'gym', equipment: ['Máquina de extensión de espalda'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Ajusta el asiento y los apoyos siguiendo las indicaciones de la máquina.',
      'Selecciona una resistencia ligera y lleva el tronco hacia atrás dentro de un rango cómodo.',
      'Regresa lentamente sin dejar caer el peso sobre los topes.'
    ],
    commonMistakes: ['Extender la espalda más allá de una posición cómoda.', 'Impulsar el respaldo con un golpe del tronco.'],
    tips: ['Solicita ayuda para regular el aparato antes de comenzar.', 'Mantén la cabeza alineada con el tronco durante la serie.']
  },
  {
    id: 'bisagra-palo-gimnasio', slug: 'bisagra-palo-gimnasio', name: 'Bisagra de cadera con palo',
    primaryGroup: 'lumbares', secondaryGroups: ['gluteos', 'isquiotibiales'],
    modality: 'gym', equipment: ['Palo ligero de entrenamiento'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Sujeta un palo ligero a lo largo de la espalda como referencia de posición.',
      'Flexiona ligeramente las rodillas y desplaza la cadera hacia atrás sin redondear la columna.',
      'Regresa a la posición de pie manteniendo el movimiento suave.'
    ],
    commonMistakes: ['Separar el palo de la espalda por flexionar el tronco desde la cintura.', 'Mirar hacia arriba extendiendo el cuello.'],
    tips: ['Practica frente a un espejo o con supervisión si estás aprendiendo.', 'Utiliza una amplitud que puedas controlar sin cargar peso.']
  },
  {
    id: 'extension-banco-romano-controlada', slug: 'extension-banco-romano-controlada', name: 'Extensión controlada en banco romano',
    primaryGroup: 'lumbares', secondaryGroups: ['gluteos', 'isquiotibiales'],
    modality: 'gym', equipment: ['Banco romano'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Ajusta el apoyo del banco para que la cadera pueda flexionarse y asegura los pies.',
      'Inclina el tronco desde la cadera manteniendo la espalda en una posición neutra.',
      'Vuelve despacio hasta alinear tronco y piernas sin extender la espalda más allá.'
    ],
    commonMistakes: ['Subir el tronco por encima de la alineación forzando la zona lumbar.', 'Bajar de golpe con la espalda redondeada.'],
    tips: ['Comienza sin carga adicional y usa un recorrido corto.', 'Comprueba que el ajuste del banco esté bloqueado antes de subir.']
  },
  {
    id: 'pull-through-polea-ligero', slug: 'pull-through-polea-ligero', name: 'Bisagra con cuerda en polea baja',
    primaryGroup: 'lumbares', secondaryGroups: ['gluteos', 'isquiotibiales'],
    modality: 'gym', equipment: ['Polea baja', 'Cuerda'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'De espaldas a una polea baja, pasa la cuerda entre las piernas y sujeta sus extremos.',
      'Da un paso estable y lleva la cadera hacia atrás manteniendo la espalda neutra.',
      'Extiende la cadera para volver a ponerte de pie sin arquear la cintura.'
    ],
    commonMistakes: ['Redondear la espalda al acercarse a la torre.', 'Inclinarse hacia atrás de forma excesiva al terminar.'],
    tips: ['Usa poca resistencia y mantén espacio libre entre los pies.', 'Ajusta la distancia para controlar tanto la ida como la vuelta.']
  },
  {
    id: 'peso-muerto-rumano-barra-ligera', slug: 'peso-muerto-rumano-barra-ligera', name: 'Peso muerto rumano con barra ligera',
    primaryGroup: 'lumbares', secondaryGroups: ['gluteos', 'isquiotibiales', 'antebrazos'],
    modality: 'gym', equipment: ['Barra ligera'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 120,
    steps: [
      'Sujeta una barra ligera delante de los muslos y apoya firmemente los pies.',
      'Flexiona un poco las rodillas y lleva la cadera hacia atrás con la barra cerca de las piernas.',
      'Desciende solo mientras puedas mantener la columna neutra y vuelve extendiendo la cadera.'
    ],
    commonMistakes: ['Redondear la espalda en lugar de mantener la columna neutra bajo carga.', 'Alejar la barra de las piernas y forzar un descenso excesivo.'],
    tips: ['Aprende primero la bisagra sin peso y pide supervisión.', 'Utiliza una carga ligera, nunca máxima, que puedas controlar sin dolor.']
  }
];
