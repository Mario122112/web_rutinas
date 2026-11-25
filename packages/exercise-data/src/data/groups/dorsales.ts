import type { Exercise, MuscleGroup } from '../../types.js';

export const dorsales: MuscleGroup = {
  id: 'dorsales',
  slug: 'dorsales',
  name: 'Dorsales',
  view: 'back',
  shortDescription: 'Movimientos de tracción para trabajar la espalda con control del tronco.',
  seoDescription: `El dorsal ancho es un músculo amplio de la espalda que conecta el brazo con distintas zonas del tronco y la pelvis. Participa en movimientos que acercan el brazo al cuerpo o lo llevan hacia atrás. Al tirar de una carga no trabaja de forma aislada: los músculos que mueven las escápulas, la parte posterior del hombro, los flexores del codo y el agarre también intervienen. La dirección del tirón y la posición del cuerpo modifican cómo se reparte el esfuerzo.

Esta ficha combina tracciones verticales y horizontales. En una dominada o un jalón al pecho, los brazos se mueven desde una posición elevada hacia el tronco; en un remo, la resistencia se acerca al cuerpo desde delante o desde abajo. El pullover en polea utiliza una trayectoria distinta con los codos poco flexionados. El remo con pecho apoyado y el descenso escapular ya están registrados en la ficha de trapecio e incluyen dorsales como grupo secundario: no es necesario duplicarlos.

En casa se puede practicar un remo con mancuernas o una tracción con banda fijada a un anclaje diseñado para ello. Para el remo unilateral, utiliza un apoyo firme que no pueda desplazarse. Las dominadas requieren una barra instalada para soportar el peso y una zona libre. Una banda de asistencia bien fijada puede facilitar la progresión, pero no sustituye la comprobación de la barra y el material.

En el gimnasio, regula el asiento de la polea y empieza con una resistencia que permita bajar la barra hacia la parte frontal del pecho, nunca detrás de la nuca. En los remos con carga, mantén la columna neutra y evita balancear el torso para completar la repetición. Acerca los codos sin encoger los hombros hacia las orejas y deja que las escápulas se muevan con naturalidad. El agarre debe ser seguro y las muñecas permanecer cómodas.

Si comienzas con dominadas, prepara el gesto mediante jalones ligeros o una progresión asistida y solicita ayuda para ajustar el equipo. No es obligatorio realizar una dominada completa para entrenar la espalda. Una o dos sesiones semanales separadas pueden orientar un comienzo, seleccionando pocas variantes y teniendo en cuenta los remos o ejercicios de trapecio realizados durante la semana. Respeta la recuperación de manos, brazos y hombros.

Los errores habituales incluyen tirar detrás de la nuca, subir una carga con sacudidas y perder el control al extender los brazos. También conviene evitar apoyos inestables o bandas deterioradas. Reduce la resistencia o acorta el recorrido si no puedes mantener la postura; si aparece dolor, detén la actividad y consulta con un profesional sanitario o del ejercicio. Estas opciones son orientativas y deben adaptarse a cada persona.`,
  relatedSlugs: ['trapecio', 'hombros-posteriores', 'biceps', 'lumbares'],
  svgRegionId: 'dorsales'
};

export const ejerciciosDorsales: readonly Exercise[] = [
  {
    id: 'remo-mochila-bilateral', slug: 'remo-mochila-bilateral', name: 'Remo bilateral con mancuernas',
    primaryGroup: 'dorsales', secondaryGroups: ['trapecio', 'biceps', 'lumbares'],
    modality: 'home', equipment: ['Mancuernas ligeras'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Sujeta una mancuerna ligera en cada mano con las palmas orientadas hacia el cuerpo.',
      'Inclina el torso desde la cadera con las rodillas suaves y conserva la columna neutra.',
      'Acerca las mancuernas al torso sin balancearte y baja lentamente la carga.'
    ],
    commonMistakes: ['Redondear la columna o balancear el torso para subir las mancuernas.', 'Encoger los hombros hacia las orejas al tirar.'],
    tips: ['Usa mancuernas del mismo peso.', 'Acorta la serie si no puedes mantener la posición de la espalda.']
  },
  {
    id: 'jalon-banda-arrodillado', slug: 'jalon-banda-arrodillado', name: 'Jalón con banda arrodillado',
    primaryGroup: 'dorsales', secondaryGroups: ['biceps', 'trapecio'],
    modality: 'home', equipment: ['Banda elástica', 'Anclaje alto fijo y seguro', 'Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Fija una banda intacta a un anclaje alto diseñado para soportar la tracción.',
      'Arrodíllate mirando al anclaje y sujeta los extremos con los brazos elevados.',
      'Lleva los codos hacia los costados y devuelve las manos lentamente por delante de la cabeza.'
    ],
    commonMistakes: ['Usar un anclaje que pueda abrirse o soltarse.', 'Tirar de la banda detrás de la nuca.'],
    tips: ['Comprueba el cierre del anclaje antes de cada serie.', 'Mantén el tronco estable sin inclinarte hacia atrás para tirar.']
  },
  {
    id: 'remo-banda-de-pie', slug: 'remo-banda-de-pie', name: 'Remo de pie con banda anclada',
    primaryGroup: 'dorsales', secondaryGroups: ['trapecio', 'biceps', 'hombros-posteriores'],
    modality: 'home', equipment: ['Banda elástica', 'Anclaje fijo y seguro'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Fija la banda a un anclaje adecuado a la altura del torso y toma sus extremos.',
      'Da un paso atrás, flexiona suavemente las rodillas y mantén la columna neutra.',
      'Lleva los codos hacia atrás sin balancear el torso y regresa con control.'
    ],
    commonMistakes: ['Inclinar la espalda hacia atrás para aumentar la tensión.', 'Dejar que la banda tire bruscamente de los brazos en la vuelta.'],
    tips: ['Verifica que el anclaje esté bloqueado y la banda no tenga daños.', 'Ajusta la distancia para poder frenar toda la trayectoria.']
  },
  {
    id: 'remo-invertido-mesa-estable', slug: 'remo-invertido-mesa-estable', name: 'Remo unilateral con mancuerna en casa',
    primaryGroup: 'dorsales', secondaryGroups: ['trapecio', 'biceps', 'hombros-posteriores'],
    modality: 'home', equipment: ['Mancuerna ligera', 'Apoyo firme y estable'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Apoya una mano en una superficie firme e inclina el torso desde la cadera con la espalda neutra.',
      'Sujeta la mancuerna con la otra mano y lleva el codo hacia la cadera sin girar el tronco.',
      'Baja la mancuerna con control y cambia de brazo al terminar.'
    ],
    commonMistakes: ['Girar el torso para subir la mancuerna.', 'Encoger el hombro o redondear la espalda al tirar.'],
    tips: ['Utiliza una carga que puedas controlar sin balancearte.', 'Comprueba que el apoyo no se mueva antes de empezar.']
  },
  {
    id: 'dominada-asistida-banda', slug: 'dominada-asistida-banda', name: 'Dominada asistida con banda',
    primaryGroup: 'dorsales', secondaryGroups: ['biceps', 'trapecio', 'antebrazos'],
    modality: 'home', equipment: ['Barra de dominadas instalada de forma segura', 'Banda de asistencia'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 5, max: 8 }, restSeconds: 120,
    steps: [
      'Comprueba la instalación de la barra y fija una banda de asistencia sin daños siguiendo sus instrucciones.',
      'Coloca con cuidado una rodilla en la banda, sujeta la barra y estabiliza el cuerpo.',
      'Sube el pecho hacia la barra y desciende despacio sin balancearte.'
    ],
    commonMistakes: ['Utilizar una barra o banda mal fijada.', 'Balancear el cuerpo para superar el tramo final.'],
    tips: ['Los principiantes pueden empezar por el jalón con banda y progresar con ayuda profesional.', 'Usa una altura segura para entrar y salir de la banda sin saltos.']
  },
  {
    id: 'jalon-pecho-polea-alta', slug: 'jalon-pecho-polea-alta', name: 'Jalón al pecho en polea alta',
    primaryGroup: 'dorsales', secondaryGroups: ['biceps', 'trapecio'],
    modality: 'gym', equipment: ['Polea alta', 'Barra de jalón'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta el asiento y los apoyos y sujeta la barra con un agarre cómodo.',
      'Lleva los codos hacia los costados y baja la barra hacia la parte frontal del pecho.',
      'Extiende los brazos lentamente sin permitir que el peso te levante del asiento.'
    ],
    commonMistakes: ['Llevar la barra detrás de la nuca.', 'Inclinar el torso hacia atrás para mover más peso.'],
    tips: ['Escoge una carga que te permita controlar la subida.', 'Si aún no dominas dominadas, usa este jalón como progresión.']
  },
  {
    id: 'remo-polea-baja-sentado', slug: 'remo-polea-baja-sentado', name: 'Remo sentado en polea baja',
    primaryGroup: 'dorsales', secondaryGroups: ['trapecio', 'biceps', 'hombros-posteriores'],
    modality: 'gym', equipment: ['Polea baja', 'Agarre de remo'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Siéntate con los pies apoyados y sujeta el agarre manteniendo la columna neutra.',
      'Acerca el agarre al torso llevando los codos hacia atrás sin balancearte.',
      'Extiende los brazos de forma controlada sin redondear la espalda bajo la carga.'
    ],
    commonMistakes: ['Balancear el torso o redondear la columna al volver.', 'Encoger los hombros para completar el tirón.'],
    tips: ['Ajusta la carga para conservar la misma postura en cada repetición.', 'Mantén las rodillas ligeramente flexionadas si la máquina lo permite.']
  },
  {
    id: 'remo-unilateral-mancuerna-apoyo', slug: 'remo-unilateral-mancuerna-apoyo', name: 'Remo unilateral con mancuerna y apoyo',
    primaryGroup: 'dorsales', secondaryGroups: ['trapecio', 'biceps', 'lumbares'],
    modality: 'gym', equipment: ['Mancuerna', 'Banco estable'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Apoya una mano en un banco estable y sujeta una mancuerna con la otra.',
      'Inclina el tronco desde la cadera manteniendo la columna neutra.',
      'Acerca la mancuerna al costado sin girar ni balancear el torso y bájala despacio.'
    ],
    commonMistakes: ['Redondear la espalda o girar el tronco para levantar la pesa.', 'Tirar de la mancuerna con un golpe del hombro.'],
    tips: ['Repite el mismo número de veces con cada brazo.', 'Elige una carga que puedas depositar sin perder el equilibrio.']
  },
  {
    id: 'pullover-polea-brazos-extendidos', slug: 'pullover-polea-brazos-extendidos', name: 'Pullover en polea con brazos extendidos',
    primaryGroup: 'dorsales', secondaryGroups: ['hombros', 'triceps'],
    modality: 'gym', equipment: ['Polea alta', 'Barra corta'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Sujeta la barra de una polea alta y aléjate lo suficiente para extender los brazos.',
      'Con los codos suavemente flexionados, lleva la barra hacia los muslos.',
      'Regresa despacio hasta una altura cómoda sin arquear el tronco.'
    ],
    commonMistakes: ['Doblar mucho los codos y convertir el gesto en una extensión de tríceps.', 'Dejar que el cable levante los brazos más allá de un rango cómodo.'],
    tips: ['Usa poca resistencia para controlar la trayectoria completa.', 'Mantén los pies separados y evita que las costillas se proyecten hacia delante.']
  },
  {
    id: 'remo-landmine-bilateral', slug: 'remo-landmine-bilateral', name: 'Remo bilateral con landmine',
    primaryGroup: 'dorsales', secondaryGroups: ['trapecio', 'biceps', 'lumbares'],
    modality: 'gym', equipment: ['Barra ligera', 'Soporte landmine fijo', 'Agarre de remo'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 120,
    steps: [
      'Comprueba que la barra esté fijada en el soporte y sujeta el agarre con ambos pies estables.',
      'Inclina el tronco desde la cadera con rodillas suaves y columna neutra.',
      'Acerca la barra al torso sin balancearte y baja la carga con control.'
    ],
    commonMistakes: ['Redondear la columna o balancear el torso para levantar la barra.', 'Cargar el extremo de la barra más de lo que permite mantener la postura.'],
    tips: ['Practica primero con una barra ligera y supervisión.', 'Deja espacio para depositar el material de forma segura al acabar.']
  }
];
