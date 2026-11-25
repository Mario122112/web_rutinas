import type { Exercise, MuscleGroup } from '../../types.js';

export const abdominales: MuscleGroup = {
  id: 'abdominales',
  slug: 'abdominales',
  name: 'Abdominales',
  view: 'front',
  shortDescription: 'Ejercicios de flexión y estabilidad para la parte anterior del abdomen.',
  seoDescription: `La pared abdominal anterior incluye el recto abdominal y el transverso, entre otros músculos. El recto participa en la flexión del tronco, mientras que el transverso contribuye a la estabilidad y al control de la presión dentro del abdomen. Ninguno actúa de manera aislada: los oblicuos, la musculatura de la espalda y la respiración también intervienen cuando sostienes o mueves el cuerpo. Por eso una postura controlada importa más que tratar de contraer una zona de forma exagerada.

Los ejercicios de esta ficha combinan movimientos lentos con posiciones sostenidas. Un crunch controlado aproxima suavemente el tórax a la pelvis; una plancha frontal busca mantener una posición estable sin hundir la cintura. En las elevaciones de piernas también participan músculos de la cadera, por lo que la amplitud debe permitir controlar la pelvis. La rueda abdominal y la polea ofrecen otras resistencias, pero requieren ajustar el recorrido a la capacidad de cada persona.

En casa basta una esterilla para practicar una plancha con apoyo adaptado o un ejercicio tumbado. En el gimnasio puedes utilizar una polea, un banco estable o una rueda; revisa que el material no se deslice antes de comenzar. Elige unas pocas variantes que controles y no intentes completar toda la lista en una sesión. Si estás aprendiendo, acorta el tiempo o el recorrido y deja margen antes de que la postura se deteriore.

Para empezar, busca una posición cómoda de cabeza y cuello y respira con naturalidad. En los crunches, las manos pueden descansar junto al cuerpo o tocar suavemente la cabeza, pero no deben tirar del cuello. En una elevación de piernas, baja solo hasta donde puedas evitar que la zona lumbar se arquee. En una plancha, mantén el apoyo estable y ajusta la duración si pierdes la alineación. No es necesario inmovilizar la espalda con rigidez ni aguantar la respiración.

Una o dos sesiones semanales separadas pueden servir como referencia inicial, teniendo en cuenta que el abdomen también ayuda a estabilizar muchos ejercicios de pie y de empuje. El volumen adecuado depende del resto del entrenamiento y de la recuperación. Alternar trabajo de control anterior con movimientos para la espalda y los oblicuos ayuda a organizar una rutina variada; aumentar de forma brusca las repeticiones no es imprescindible.

Son errores frecuentes tirar de la cabeza, mover las piernas con impulso y prolongar una plancha cuando la cadera cae. También conviene evitar cargar una polea por encima de lo que permite coordinar la respiración y el movimiento. Si aparece dolor, detén el ejercicio y consulta con un profesional sanitario o del ejercicio. Estas variantes son orientativas y deben adaptarse a tu situación, especialmente si estás retomando la actividad.`,
  relatedSlugs: ['oblicuos', 'lumbares', 'pecho', 'gluteos'],
  svgRegionId: 'abdominales'
};

export const ejerciciosAbdominales: readonly Exercise[] = [
  {
    id: 'plancha-frontal-rodillas', slug: 'plancha-frontal-rodillas', name: 'Plancha frontal con rodillas apoyadas',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos', 'hombros'],
    modality: 'home', equipment: ['Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'time', seconds: 20 }, restSeconds: 75,
    steps: [
      'Apoya los antebrazos y las rodillas sobre una esterilla, con los codos bajo los hombros.',
      'Separa ligeramente las rodillas y alinea hombros, cadera y muslos.',
      'Mantén la posición respirando con normalidad y descansa antes de perder la alineación.'
    ],
    commonMistakes: ['Dejar que la cadera se hunda entre los apoyos.', 'Contener la respiración durante la posición.'],
    tips: ['Acorta la duración si no puedes sostener el tronco.', 'Usa una esterilla que no resbale bajo los codos.']
  },
  {
    id: 'crunch-controlado-suelo', slug: 'crunch-controlado-suelo', name: 'Crunch controlado en el suelo',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos'],
    modality: 'home', equipment: ['Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Túmbate boca arriba con las rodillas flexionadas y los pies apoyados.',
      'Desliza las manos hacia las rodillas mientras elevas suavemente los hombros.',
      'Vuelve despacio al suelo sin desplazar bruscamente la cabeza.'
    ],
    commonMistakes: ['Tirar del cuello con las manos para elevar el tronco.', 'Levantar todo el cuerpo mediante un impulso de la cadera.'],
    tips: ['Mira hacia un punto delante de ti sin pegar la barbilla al pecho.', 'Mantén el movimiento corto y acompáñalo con la respiración.']
  },
  {
    id: 'dead-bug-alternado', slug: 'dead-bug-alternado', name: 'Extensión alterna de brazos y piernas tumbado',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos', 'lumbares'],
    modality: 'home', equipment: ['Esterilla'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 75,
    steps: [
      'Túmbate boca arriba y levanta los brazos y las piernas con las rodillas flexionadas.',
      'Extiende lentamente un brazo y la pierna contraria sin perder el control de la pelvis.',
      'Vuelve al centro y cambia de lado, respirando durante cada movimiento.'
    ],
    commonMistakes: ['Arquear la zona lumbar al alejar la pierna del cuerpo.', 'Mover ambas extremidades tan deprisa que la pelvis oscila.'],
    tips: ['Aleja menos la pierna si la espalda cambia de posición.', 'Cuenta una repetición al completar ambos lados.']
  },
  {
    id: 'elevacion-rodillas-tumbado', slug: 'elevacion-rodillas-tumbado', name: 'Elevación de rodillas tumbado',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos', 'cuadriceps'],
    modality: 'home', equipment: ['Esterilla'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Túmbate boca arriba con las rodillas flexionadas y las manos apoyadas a los lados.',
      'Acerca las rodillas hacia el torso mediante un movimiento suave de la pelvis.',
      'Devuelve las piernas lentamente hasta una posición que puedas controlar.'
    ],
    commonMistakes: ['Arquear la zona lumbar al bajar las piernas.', 'Balancear las rodillas para levantar la pelvis de golpe.'],
    tips: ['Mantén las rodillas flexionadas para reducir la palanca.', 'Limita la bajada cuando ya no puedas estabilizar el tronco.']
  },
  {
    id: 'plancha-frontal-brazos-extendidos-toque', slug: 'plancha-frontal-brazos-extendidos-toque', name: 'Plancha frontal con toque de hombro',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos', 'hombros'],
    modality: 'home', equipment: ['Esterilla'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Coloca las manos bajo los hombros y los pies separados en posición de plancha.',
      'Toca un hombro con la mano contraria sin girar ampliamente la pelvis.',
      'Devuelve la mano al suelo y repite en el otro lado con control.'
    ],
    commonMistakes: ['Balancear la cadera para despegar la mano.', 'Arquear la espalda al prolongar la serie.'],
    tips: ['Amplía la separación de los pies para mejorar la estabilidad.', 'Cuenta una repetición tras tocar ambos hombros.']
  },
  {
    id: 'crunch-abdominal-maquina', slug: 'crunch-abdominal-maquina', name: 'Crunch en máquina abdominal',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos'],
    modality: 'gym', equipment: ['Máquina abdominal'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Ajusta el asiento y los apoyos para alcanzar los agarres sin forzar el cuello.',
      'Flexiona el tronco suavemente siguiendo el recorrido de la máquina.',
      'Regresa despacio sin dejar caer las placas de peso.'
    ],
    commonMistakes: ['Tirar del cuello con las manos o los apoyos.', 'Usar una carga que exige balancear todo el cuerpo.'],
    tips: ['Pide ayuda para regular el equipo si no lo conoces.', 'Escoge una resistencia que permita respirar durante el movimiento.']
  },
  {
    id: 'crunch-polea-arrodillado', slug: 'crunch-polea-arrodillado', name: 'Crunch arrodillado en polea',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos'],
    modality: 'gym', equipment: ['Polea alta', 'Cuerda', 'Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Arrodíllate ante la polea y sujeta la cuerda junto a la cabeza sin presionar el cuello.',
      'Flexiona el tronco de manera suave manteniendo la cadera relativamente estable.',
      'Vuelve de forma gradual sin que el cable tire de tu cuerpo hacia arriba.'
    ],
    commonMistakes: ['Tirar de la cabeza con las manos en lugar de mover el tronco.', 'Sentarse sobre los talones para mover más carga.'],
    tips: ['Comienza con una resistencia baja y ajusta la distancia a la polea.', 'Coloca una esterilla bajo las rodillas si resulta más cómodo.']
  },
  {
    id: 'elevacion-rodillas-silla-romana', slug: 'elevacion-rodillas-silla-romana', name: 'Elevación de rodillas en silla romana',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos', 'cuadriceps'],
    modality: 'gym', equipment: ['Silla romana con apoyos para antebrazos'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: [
      'Apoya los antebrazos en la silla romana y estabiliza el tronco contra el respaldo.',
      'Eleva las rodillas flexionadas sin balancear el cuerpo.',
      'Baja lentamente hasta el punto en que puedas seguir controlando la pelvis.'
    ],
    commonMistakes: ['Dejar que la zona lumbar se arquee durante el descenso de las piernas.', 'Balancearse para impulsar las rodillas hacia arriba.'],
    tips: ['Mantén los hombros activos sin dejarlos caer.', 'Reduce la altura si pierdes el apoyo del tronco.']
  },
  {
    id: 'crunch-inverso-banco', slug: 'crunch-inverso-banco', name: 'Crunch inverso en banco plano',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos'],
    modality: 'gym', equipment: ['Banco plano estable'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Túmbate en un banco plano estable y sujétalo suavemente con las manos.',
      'Flexiona las rodillas y acerca la pelvis hacia las costillas con un movimiento pequeño.',
      'Regresa despacio sin dejar que las piernas tiren de la espalda.'
    ],
    commonMistakes: ['Arquear la zona lumbar al alejar las piernas.', 'Agarrar el banco y tirar del cuello o elevar la cabeza.'],
    tips: ['Comprueba que el banco no se deslice antes de tumbarte.', 'Mantén la amplitud corta si notas tensión en la espalda.']
  },
  {
    id: 'rueda-abdominal-rodillas', slug: 'rueda-abdominal-rodillas', name: 'Rueda abdominal desde rodillas',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos', 'hombros'],
    modality: 'gym', equipment: ['Rueda abdominal', 'Esterilla'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 5, max: 8 }, restSeconds: 120,
    steps: [
      'Arrodíllate sobre una esterilla y coloca la rueda delante de las rodillas.',
      'Desplaza la rueda lentamente hacia delante sin dejar que la zona lumbar se arquee.',
      'Detén el avance antes de perder el control y vuelve a la posición inicial.'
    ],
    commonMistakes: ['Alargar el recorrido hasta hundir la cintura.', 'Dejar que la rueda se deslice sin poder frenarla.'],
    tips: ['Practica previamente las planchas y empieza con un recorrido corto.', 'Usa un suelo uniforme y deja espacio libre delante de ti.']
  }
];
