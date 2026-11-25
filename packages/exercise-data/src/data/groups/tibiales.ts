import type { Exercise, MuscleGroup } from '../../types.js';

export const tibiales: MuscleGroup = {
  id: 'tibiales',
  slug: 'tibiales',
  name: 'Tibiales',
  view: 'front',
  shortDescription: 'Dorsiflexiones y ejercicios de control para la parte anterior de la pierna.',
  seoDescription: `El tibial anterior se sitúa en la parte frontal de la pierna, junto a la tibia. Participa en la dorsiflexión, el movimiento que acerca la punta del pie hacia la espinilla, y colabora en el control del pie durante la marcha. Otros músculos también intervienen al levantar los dedos o ajustar la posición del tobillo. Este grupo complementa el trabajo de la pantorrilla, que ayuda a empujar el pie en la dirección contraria.

Esta ficha utiliza elevaciones de puntas sentado y de pie, una caminata sobre los talones y dorsiflexiones con resistencias ligeras. En todas, busca un movimiento lento y una pausa breve arriba y abajo. No es necesario levantar los dedos hasta un punto forzado ni acelerar para completar más repeticiones. Al caminar sobre talones, deja espacio libre y apóyate si no mantienes el equilibrio.

En casa se puede empezar con una silla estable, una pared y el propio peso del pie. Una banda permite añadir resistencia si está intacta y su anclaje es seguro. En el gimnasio se pueden usar una polea baja, una máquina específica o un dispositivo diseñado para sujetar discos. No coloques un disco suelto sobre el pie: comprueba que la resistencia esté fijada y que puedas soltarla de forma segura.

En una elevación de puntas, mantén los talones apoyados, eleva el antepié lentamente y detente un instante antes de bajarlo. Haz otra pausa al regresar y evita rebotar con el tobillo o sobre el tendón de Aquiles. En una dorsiflexión con banda o polea, sitúa la resistencia delante del pie para que tire de la punta hacia fuera y acerca después el pie hacia la espinilla sin mover toda la pierna.

Una o dos sesiones semanales separadas pueden orientar un comienzo, seleccionando pocas variantes y teniendo en cuenta la caminata y el resto de trabajo de piernas. Empieza con resistencia pequeña y un recorrido cómodo; si pierdes el control del pie, reduce la carga o el número de repeticiones. Aumentar el ritmo no sustituye a controlar la subida, la bajada y las pausas.

Entre los errores habituales están levantar el talón, girar la rodilla para mover el pie y dejar que la banda devuelva el tobillo mediante un tirón. También conviene evitar una máquina mal ajustada o una superficie donde puedas resbalar. Si aparece dolor, detén la actividad y consulta con un profesional sanitario o del ejercicio, especialmente si hay una lesión previa. Estas pautas son orientativas y deben adaptarse a cada persona; alternar el trabajo anterior con el de gemelos permite explorar movimientos opuestos del tobillo.`,
  relatedSlugs: ['gemelos', 'cuadriceps', 'isquiotibiales', 'gluteos'],
  svgRegionId: 'tibiales'
};

export const ejerciciosTibiales: readonly Exercise[] = [
  {
    id: 'elevacion-puntas-sentado', slug: 'elevacion-puntas-sentado', name: 'Elevación de puntas sentado',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos'],
    modality: 'home', equipment: ['Silla estable'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: [
      'Siéntate con los talones apoyados y los pies paralelos.',
      'Levanta las puntas lentamente hacia las espinillas y pausa arriba.',
      'Baja sin golpear el suelo, pausa abajo y repite sin rebotar.'
    ],
    commonMistakes: ['Elevar los talones junto con las puntas.', 'Mover la rodilla para acelerar la repetición.'],
    tips: ['Usa una silla que no pueda desplazarse.', 'Detén la subida antes de forzar el tobillo.']
  },
  {
    id: 'elevacion-puntas-pared', slug: 'elevacion-puntas-pared', name: 'Elevación de puntas con apoyo en pared',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos'],
    modality: 'home', equipment: ['Pared firme'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Apoya la espalda en una pared y coloca los pies ligeramente por delante.',
      'Sin levantar los talones, eleva despacio las puntas y detente un instante.',
      'Devuelve el antepié al suelo con control, pausa abajo y evita el rebote.'
    ],
    commonMistakes: ['Inclinar la cabeza hacia delante para ayudar al movimiento.', 'Golpear las puntas contra el suelo al descender.'],
    tips: ['Ajusta la distancia de los pies para mantener el equilibrio.', 'Mantén las rodillas cómodas y sin rigidez.']
  },
  {
    id: 'caminar-talones-apoyo', slug: 'caminar-talones-apoyo', name: 'Caminata sobre talones con apoyo',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos', 'cuadriceps'],
    modality: 'home', equipment: ['Apoyo fijo y resistente'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'time', seconds: 20 }, restSeconds: 90,
    steps: [
      'Colócate junto a un apoyo firme con el recorrido despejado.',
      'Eleva las puntas lentamente, pausa arriba y avanza con pasos cortos sobre los talones.',
      'Detente antes de perder el equilibrio, baja las puntas sin rebote y pausa abajo.'
    ],
    commonMistakes: ['Avanzar con prisas y dejar caer las puntas de golpe.', 'Caminar sin espacio para sujetarse ante una pérdida de equilibrio.'],
    tips: ['Empieza con unos pocos pasos controlados.', 'Usa calzado estable y una superficie que no resbale.']
  },
  {
    id: 'dorsiflexion-banda-sentado', slug: 'dorsiflexion-banda-sentado', name: 'Dorsiflexión con banda sentado',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos'],
    modality: 'home', equipment: ['Banda ligera', 'Anclaje bajo seguro', 'Esterilla'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Siéntate con una pierna extendida y fija la banda delante del pie a un anclaje seguro.',
      'Coloca la banda sobre el antepié y lleva la punta hacia la espinilla despacio, pausando arriba.',
      'Regresa lentamente, pausa abajo sin rebote y repite con el otro pie.'
    ],
    commonMistakes: ['Usar un anclaje que permita escapar la banda.', 'Dejar que la resistencia tire de la punta de golpe.'],
    tips: ['Comprueba que la banda no esté dañada antes de usarla.', 'Mantén el talón apoyado y una tensión pequeña.']
  },
  {
    id: 'elevacion-punta-unilateral-pared', slug: 'elevacion-punta-unilateral-pared', name: 'Elevación unilateral de punta con apoyo',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos'],
    modality: 'home', equipment: ['Pared firme'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Apóyate en una pared y mantén estable el talón de la pierna que trabaja.',
      'Eleva la punta de ese pie lentamente y haz una breve pausa en la posición alta.',
      'Baja con control, pausa abajo sin rebotar y repite con la otra pierna.'
    ],
    commonMistakes: ['Levantar el talón para aumentar el recorrido.', 'Balancear el tronco cuando el tobillo se fatiga.'],
    tips: ['Practica primero con ambos pies a la vez.', 'Conserva una amplitud que puedas repetir sin molestias.']
  },
  {
    id: 'dorsiflexion-maquina-sentado', slug: 'dorsiflexion-maquina-sentado', name: 'Dorsiflexión sentado en máquina',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos'],
    modality: 'gym', equipment: ['Máquina de dorsiflexión'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Ajusta el asiento y apoya los pies en el dispositivo según las indicaciones del equipo.',
      'Eleva las puntas despacio contra la resistencia y pausa brevemente arriba.',
      'Devuélvelas con control, pausa abajo y evita que las placas reboten.'
    ],
    commonMistakes: ['Mover las rodillas en lugar de los tobillos.', 'Soltar el peso sobre los topes al terminar la bajada.'],
    tips: ['Solicita ayuda para regular el aparato si es necesario.', 'Comienza con una resistencia que permita frenar en ambos extremos.']
  },
  {
    id: 'dorsiflexion-polea-sentado', slug: 'dorsiflexion-polea-sentado', name: 'Dorsiflexión unilateral en polea sentado',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos'],
    modality: 'gym', equipment: ['Polea baja', 'Correa para antepié', 'Banco estable'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Siéntate frente a la polea y fija al antepié una correa diseñada para ese uso.',
      'Con el talón apoyado, acerca lentamente la punta a la espinilla y pausa arriba.',
      'Vuelve de forma gradual, pausa abajo sin impulso y cambia de pie.'
    ],
    commonMistakes: ['Colocar la polea de forma que el cable tire lateralmente del tobillo.', 'Dejar que la carga arrastre el pie durante la vuelta.'],
    tips: ['Revisa el cierre de la correa antes de tensar el cable.', 'Usa el peso mínimo y mantén el recorrido cómodo.']
  },
  {
    id: 'dorsiflexion-barra-tibial', slug: 'dorsiflexion-barra-tibial', name: 'Dorsiflexión con barra tibial y disco fijado',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos'],
    modality: 'gym', equipment: ['Barra tibial para pies', 'Disco ligero', 'Cierre de seguridad', 'Banco estable'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Sujeta un disco ligero al dispositivo con su cierre y siéntate en un banco estable.',
      'Coloca los pies en los apoyos y eleva las puntas lentamente hasta una pausa cómoda.',
      'Desciende despacio, pausa abajo y repite sin rebotar.'
    ],
    commonMistakes: ['Usar un disco sin fijar o colocar peso suelto sobre los pies.', 'Dejar caer el dispositivo al extender los tobillos.'],
    tips: ['Verifica que los apoyos y el cierre estén bien ajustados.', 'Empieza sin disco para conocer el peso del dispositivo.']
  },
  {
    id: 'elevacion-puntas-plataforma-inclinada', slug: 'elevacion-puntas-plataforma-inclinada', name: 'Elevación de puntas en plataforma inclinada',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos'],
    modality: 'gym', equipment: ['Plataforma inclinada fija', 'Apoyo resistente'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Coloca los talones sobre una plataforma inclinada fija y sujeta un apoyo resistente.',
      'Eleva los antepiés lentamente y mantén una pausa corta arriba.',
      'Baja con suavidad, pausa en la posición inferior y evita los rebotes.'
    ],
    commonMistakes: ['Usar una plataforma que puede deslizarse.', 'Inclinar el cuerpo de golpe para ayudar a elevar las puntas.'],
    tips: ['Selecciona una inclinación pequeña que puedas controlar.', 'Mantén los talones apoyados durante toda la serie.']
  },
  {
    id: 'dorsiflexion-polea-de-pie', slug: 'dorsiflexion-polea-de-pie', name: 'Dorsiflexión en polea de pie con apoyo',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos', 'cuadriceps'],
    modality: 'gym', equipment: ['Polea baja', 'Correa para antepié', 'Apoyo fijo'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Ajusta una correa al antepié, colócate frente a la polea y sujétate a un apoyo seguro.',
      'Mantén estable la pierna y acerca despacio la punta a la espinilla, pausando arriba.',
      'Devuelve el pie con control, pausa abajo sin rebote y cambia de lado.'
    ],
    commonMistakes: ['Balancear la pierna para mover la carga.', 'Dejar que la polea tire del pie de forma brusca.'],
    tips: ['Aprende primero la variante sentada con poca resistencia.', 'Comprueba que la correa no presione los dedos.']
  }
];
