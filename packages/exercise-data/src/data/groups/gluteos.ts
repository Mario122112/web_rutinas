import type { Exercise, MuscleGroup } from '../../types.js';

export const gluteos: MuscleGroup = {
  id: 'gluteos',
  slug: 'gluteos',
  name: 'Glúteos',
  view: 'back',
  shortDescription: 'Ejercicios de extensión y separación de cadera con apoyo estable.',
  seoDescription: `Los glúteos mayor, medio y menor se sitúan en la parte posterior y lateral de la pelvis. El glúteo mayor participa en la extensión de la cadera, mientras que los otros contribuyen a separar la pierna y a controlar la pelvis cuando apoyamos el peso en un lado. Sus funciones se combinan con el trabajo de los músculos de las piernas y del tronco al caminar, subir un escalón o levantarse de una silla.

Esta ficha presenta movimientos de extensión de cadera, pasos y separación de piernas. Un hip thrust eleva la pelvis con la parte alta de la espalda apoyada; una patada en cuadrupedia mueve una pierna hacia atrás manteniendo la pelvis estable. Una zancada, una sentadilla búlgara o un step-up requieren coordinar cadera, rodilla y pie. Ninguna variante actúa de forma aislada y no es necesario completar toda la lista en una sesión.

El puente de cadera en el suelo y el peso muerto rumano con barra ligera ya figuran en la ficha de lumbares y señalan glúteos como grupo secundario. Para evitar duplicarlos, aquí aparece una variante de puente a una pierna y otros patrones diferentes. En casa puedes utilizar una esterilla, una banda ligera o un escalón firme. En el gimnasio hay bancos, poleas y máquinas; comprueba que los apoyos estén estables y que el equipo esté ajustado antes de empezar.

En un hip thrust o un puente, empuja suavemente con los pies y detén la subida cuando la cadera alcance una posición cómoda: no necesitas hiperextender la zona lumbar al final. Para una zancada o una búlgara, mantén la rodilla orientada hacia la punta del pie, usa un rango controlado y colócate cerca de un apoyo firme si necesitas equilibrio. En el step-up, elige una altura que permita colocar todo el pie sobre la superficie.

Si comienzas, practica sin carga y selecciona unas pocas variantes que puedas repetir con técnica estable. Una o dos sesiones semanales separadas pueden orientar un comienzo, según tu experiencia y las otras actividades de piernas que realices. Los ejercicios de lumbares e isquiotibiales también pueden implicar la cadera; ten en cuenta ese trabajo y deja tiempo de recuperación. Cuando alternes piernas, realiza una cantidad equivalente en ambos lados.

Entre los errores habituales están levantar la pelvis arqueando la espalda, dejar caer la rodilla hacia dentro y utilizar un banco que se desplaza. También conviene evitar impulsarse de golpe o elegir una resistencia que impida controlar la bajada. Reduce la carga, la altura o la amplitud cuando pierdas estabilidad; si aparece dolor, detén la actividad y consulta con un profesional sanitario o del ejercicio. Estos ejemplos son orientativos y deben adaptarse a cada persona.`,
  relatedSlugs: ['lumbares', 'abdominales', 'isquiotibiales', 'cuadriceps'],
  svgRegionId: 'gluteos'
};

export const ejerciciosGluteos: readonly Exercise[] = [
  {
    id: 'patada-gluteo-cuadrupedia', slug: 'patada-gluteo-cuadrupedia', name: 'Patada de glúteo en cuadrupedia',
    primaryGroup: 'gluteos', secondaryGroups: ['lumbares', 'abdominales'],
    modality: 'home', equipment: ['Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Apoya manos y rodillas sobre una esterilla, con el tronco estable.',
      'Eleva una pierna flexionada hacia atrás sin girar la pelvis ni arquear la espalda.',
      'Vuelve despacio y completa las repeticiones antes de cambiar de lado.'
    ],
    commonMistakes: ['Elevar la pierna hasta hiperextender la zona lumbar.', 'Girar la cadera para ganar altura.'],
    tips: ['Mantén el movimiento corto y evita mirar hacia arriba.', 'Usa una esterilla firme para que las manos no resbalen.']
  },
  {
    id: 'abduccion-cadera-banda-lateral', slug: 'abduccion-cadera-banda-lateral', name: 'Apertura lateral de rodilla con banda',
    primaryGroup: 'gluteos', secondaryGroups: ['oblicuos'],
    modality: 'home', equipment: ['Banda circular ligera', 'Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Coloca una banda ligera sobre las rodillas y túmbate de lado con las piernas flexionadas.',
      'Mantén los pies juntos y eleva suavemente la rodilla superior sin girar la pelvis.',
      'Baja la rodilla con control y repite en el otro lado.'
    ],
    commonMistakes: ['Rodar hacia atrás para abrir más la pierna.', 'Permitir que la banda se enrolle y tire de la piel.'],
    tips: ['Empieza sin banda si no puedes controlar la postura.', 'Mantén el mismo número de repeticiones por lado.']
  },
  {
    id: 'puente-cadera-una-pierna', slug: 'puente-cadera-una-pierna', name: 'Puente de cadera a una pierna',
    primaryGroup: 'gluteos', secondaryGroups: ['lumbares', 'isquiotibiales', 'abdominales'],
    modality: 'home', equipment: ['Esterilla'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Túmbate boca arriba con un pie apoyado y la otra pierna ligeramente elevada.',
      'Empuja con el pie de apoyo para elevar la pelvis sin girarla.',
      'Baja despacio y cambia de pierna tras completar la serie.'
    ],
    commonMistakes: ['Hiperextender la zona lumbar al final de la subida.', 'Dejar caer un lado de la pelvis al apoyar un solo pie.'],
    tips: ['Practica primero el puente bilateral registrado en lumbares.', 'Reduce la altura si no puedes mantener la pelvis estable.']
  },
  {
    id: 'step-up-escalon-bajo', slug: 'step-up-escalon-bajo', name: 'Subida a escalón bajo',
    primaryGroup: 'gluteos', secondaryGroups: ['cuadriceps', 'isquiotibiales'],
    modality: 'home', equipment: ['Escalón bajo firme'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Coloca un pie completo sobre un escalón bajo que no se desplace.',
      'Sube apoyándote en esa pierna y mantén la rodilla orientada hacia la punta del pie.',
      'Baja lentamente y repite antes de cambiar de pierna.'
    ],
    commonMistakes: ['Apoyar solo la punta del pie en el borde.', 'Dejar que la rodilla caiga hacia dentro al subir.'],
    tips: ['Utiliza una altura que te permita controlar la bajada.', 'Ten cerca una pared firme si necesitas apoyo para equilibrarte.']
  },
  {
    id: 'zancada-adelante-controlada', slug: 'zancada-adelante-controlada', name: 'Zancada hacia delante controlada',
    primaryGroup: 'gluteos', secondaryGroups: ['cuadriceps', 'isquiotibiales', 'aductores'],
    modality: 'home', equipment: ['Peso corporal'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 120,
    steps: [
      'Desde una posición de pie estable, da un paso hacia delante.',
      'Flexiona ambas piernas con un descenso cómodo, manteniendo la rodilla delantera alineada con la punta del pie.',
      'Empuja el suelo para volver y alterna la pierna de salida.'
    ],
    commonMistakes: ['Permitir que la rodilla delantera se desvíe hacia dentro.', 'Dar un paso inestable y bajar de golpe.'],
    tips: ['Comienza con pasos cortos y amplitud moderada.', 'Cuenta una repetición al completar el movimiento con cada pierna.']
  },
  {
    id: 'abduccion-cadera-maquina', slug: 'abduccion-cadera-maquina', name: 'Abducción de cadera en máquina',
    primaryGroup: 'gluteos', secondaryGroups: ['oblicuos'],
    modality: 'gym', equipment: ['Máquina de abducción de cadera'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: [
      'Ajusta el asiento y los apoyos de piernas para adoptar una posición cómoda.',
      'Separa las rodillas lentamente sin despegar la pelvis del asiento.',
      'Vuelve de forma controlada sin dejar caer la carga sobre los topes.'
    ],
    commonMistakes: ['Impulsar las piernas para separar más peso.', 'Inclinar el torso para compensar una resistencia excesiva.'],
    tips: ['Prueba primero el recorrido con una carga ligera.', 'Solicita ayuda para regular el aparato si no lo conoces.']
  },
  {
    id: 'sentadilla-copa-mancuerna', slug: 'sentadilla-copa-mancuerna', name: 'Sentadilla de copa con mancuerna',
    primaryGroup: 'gluteos', secondaryGroups: ['cuadriceps', 'abdominales', 'aductores'],
    modality: 'gym', equipment: ['Mancuerna ligera'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Sujeta una mancuerna ligera junto al pecho y separa los pies a una distancia cómoda.',
      'Flexiona caderas y rodillas manteniendo el torso estable y las rodillas orientadas hacia los pies.',
      'Empuja el suelo para regresar sin perder el equilibrio.'
    ],
    commonMistakes: ['Dejar que las rodillas se hundan hacia dentro al bajar.', 'Redondear la espalda para alcanzar una profundidad mayor.'],
    tips: ['Limita la profundidad a un rango que controles sin molestias.', 'Practica primero el gesto sin mancuerna.']
  },
  {
    id: 'hip-thrust-banco-barra-ligera', slug: 'hip-thrust-banco-barra-ligera', name: 'Hip thrust con barra ligera',
    primaryGroup: 'gluteos', secondaryGroups: ['isquiotibiales', 'lumbares'],
    modality: 'gym', equipment: ['Banco estable', 'Barra ligera', 'Protector para barra'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Apoya la parte alta de la espalda en un banco estable y coloca una barra ligera protegida sobre la cadera.',
      'Apoya ambos pies y eleva la pelvis de forma controlada hasta una posición cómoda.',
      'Baja lentamente sin que el banco o la barra se desplacen.'
    ],
    commonMistakes: ['Hiperextender la zona lumbar al terminar la subida.', 'Apoyarse en un banco que puede deslizarse.'],
    tips: ['Aprende el movimiento sin barra antes de añadir resistencia.', 'Pide ayuda para colocar y retirar el material si es necesario.']
  },
  {
    id: 'patada-gluteo-polea-baja', slug: 'patada-gluteo-polea-baja', name: 'Patada de glúteo en polea baja',
    primaryGroup: 'gluteos', secondaryGroups: ['isquiotibiales', 'lumbares'],
    modality: 'gym', equipment: ['Polea baja', 'Tobillera'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta la tobillera y colócate frente a la polea con un apoyo firme para las manos.',
      'Lleva la pierna hacia atrás suavemente sin girar la pelvis ni arquear la espalda.',
      'Regresa despacio y repite con la otra pierna.'
    ],
    commonMistakes: ['Balancear el tronco para levantar más peso.', 'Extender demasiado la cadera hasta arquear la zona lumbar.'],
    tips: ['Usa poca resistencia para controlar la vuelta.', 'Comprueba que la tobillera quede sujeta sin apretar en exceso.']
  },
  {
    id: 'sentadilla-bulgara-mancuernas', slug: 'sentadilla-bulgara-mancuernas', name: 'Sentadilla búlgara con mancuernas ligeras',
    primaryGroup: 'gluteos', secondaryGroups: ['cuadriceps', 'isquiotibiales', 'aductores'],
    modality: 'gym', equipment: ['Banco bajo estable', 'Mancuernas ligeras'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 120,
    steps: [
      'Coloca el empeine de una pierna sobre un banco bajo y estable, con el otro pie apoyado delante.',
      'Flexiona la pierna delantera en un rango controlado manteniendo la rodilla alineada con la punta del pie.',
      'Empuja el suelo para subir y cambia de lado cuando completes las repeticiones.'
    ],
    commonMistakes: ['Dejar que la rodilla de apoyo se desplace hacia dentro.', 'Perder el equilibrio por usar un banco demasiado alto o una carga excesiva.'],
    tips: ['Aprende primero la posición sin mancuernas y cerca de un apoyo firme.', 'Ajusta la distancia entre pie y banco para bajar sin molestias.']
  }
];
