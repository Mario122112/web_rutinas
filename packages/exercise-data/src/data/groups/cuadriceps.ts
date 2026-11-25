import type { Exercise, MuscleGroup } from '../../types.js';

export const cuadriceps: MuscleGroup = {
  id: 'cuadriceps',
  slug: 'cuadriceps',
  name: 'Cuádriceps',
  view: 'front',
  shortDescription: 'Ejercicios controlados de rodilla y cadera para la parte anterior del muslo.',
  seoDescription: `El cuádriceps se encuentra en la parte anterior del muslo y reúne cuatro músculos que colaboran principalmente para extender la rodilla. Uno de ellos, el recto femoral, también cruza la cadera. Este grupo participa al levantarte de una silla, subir un escalón o enderezar la pierna, junto con glúteos, isquiotibiales y otros músculos que ayudan a controlar las articulaciones.

La selección incluye movimientos con el cuerpo apoyado, sentadillas, una prensa y extensiones de rodilla. En una sentadilla se flexionan cadera y rodillas; en una extensión sentada la atención se centra en mover la rodilla. Ambas tareas pueden adaptarse a la movilidad disponible. La sentadilla de copa ya está registrada en glúteos con cuádriceps como secundario, igual que la zancada, la búlgara y la subida al escalón; no hace falta duplicarlas para considerarlas en la planificación.

En casa, una silla firme o una pared permiten practicar el apoyo y la posición antes de añadir resistencia. Una banda ligera puede aportar dificultad a una extensión, siempre que esté intacta y fijada con seguridad. En el gimnasio puedes regular una prensa, una máquina de extensión o una máquina guiada. Revisa los ajustes y ensaya con poca carga: la profundidad no tiene que ser igual para todas las personas.

En las sentadillas, apoya el pie completo y mantén la rodilla orientada hacia la punta del pie durante el descenso y la subida. Baja solo hasta donde puedas controlar el tronco y los apoyos, sin rebotar en la posición baja. En la prensa, ajusta el asiento para mantener la zona lumbar apoyada y no bloquees las rodillas al extenderlas. Si un recorrido obliga a despegar la espalda o perder la alineación, redúcelo.

Una o dos sesiones semanales separadas pueden orientar un comienzo, seleccionando pocas variantes y teniendo en cuenta otras actividades de piernas. Las zancadas y el trabajo de glúteos ya implican al cuádriceps, de modo que conviene contar también esas series. Practica primero con una resistencia manejable, respira con naturalidad y deja tiempo suficiente de recuperación entre sesiones exigentes.

Entre los errores habituales están dejar que las rodillas se desplacen hacia dentro, levantar los talones sin control y utilizar una carga que obliga a cambiar la postura. En una extensión de máquina, evita lanzar el peso o golpear los topes al volver. Si aparece dolor, detén la actividad y consulta con un profesional sanitario o del ejercicio. Estas opciones son orientativas y deben adaptarse a tu experiencia, movilidad y circunstancias.`,
  relatedSlugs: ['gluteos', 'isquiotibiales', 'aductores', 'abdominales'],
  svgRegionId: 'cuadriceps'
};

export const ejerciciosCuadriceps: readonly Exercise[] = [
  {
    id: 'sentadilla-asistida-apoyo', slug: 'sentadilla-asistida-apoyo', name: 'Sentadilla asistida con apoyo',
    primaryGroup: 'cuadriceps', secondaryGroups: ['gluteos', 'aductores'],
    modality: 'home', equipment: ['Apoyo fijo y resistente'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: [
      'Sujeta un apoyo fijo y coloca los pies separados a una distancia cómoda.',
      'Flexiona caderas y rodillas en un rango controlado con las rodillas orientadas hacia las puntas de los pies.',
      'Sube despacio sin rebotar en el punto inferior.'
    ],
    commonMistakes: ['Usar un apoyo que pueda desplazarse.', 'Dejar que las rodillas caigan hacia dentro.'],
    tips: ['Apóyate solo lo necesario para mantener el equilibrio.', 'Reduce la profundidad si no controlas la bajada.']
  },
  {
    id: 'extension-rodilla-sentado-sin-carga', slug: 'extension-rodilla-sentado-sin-carga', name: 'Extensión de rodilla sentado sin carga',
    primaryGroup: 'cuadriceps', secondaryGroups: ['tibiales'],
    modality: 'home', equipment: ['Silla estable'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: [
      'Siéntate en una silla estable con la espalda cómoda y los pies apoyados.',
      'Extiende una rodilla lentamente manteniendo el muslo sobre el asiento.',
      'Baja el pie con control y completa la serie antes de cambiar de pierna.'
    ],
    commonMistakes: ['Lanzar el pie con una sacudida.', 'Levantar la cadera del asiento para conseguir más altura.'],
    tips: ['Mueve el tobillo hacia una posición cómoda mientras extiendes la pierna.', 'Evita forzar la articulación al final del recorrido.']
  },
  {
    id: 'sillon-pared-controlado', slug: 'sillon-pared-controlado', name: 'Sillón de pared controlado',
    primaryGroup: 'cuadriceps', secondaryGroups: ['gluteos', 'aductores'],
    modality: 'home', equipment: ['Pared firme'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'time', seconds: 20 }, restSeconds: 90,
    steps: [
      'Apoya la espalda en una pared y coloca los pies delante del cuerpo.',
      'Deslízate lentamente hasta una flexión de rodillas cómoda, sin rebotar.',
      'Mantén las rodillas alineadas con los pies y sube con control al terminar.'
    ],
    commonMistakes: ['Dejar que las rodillas se desvíen hacia dentro.', 'Descender más de lo que permite mantener los pies estables.'],
    tips: ['Comienza con una postura poco profunda.', 'Reduce el tiempo si la posición se vuelve inestable.']
  },
  {
    id: 'sentadilla-caja-peso-corporal', slug: 'sentadilla-caja-peso-corporal', name: 'Sentadilla a caja con peso corporal',
    primaryGroup: 'cuadriceps', secondaryGroups: ['gluteos', 'aductores'],
    modality: 'home', equipment: ['Caja o silla firme'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Coloca una caja o silla firme detrás y separa los pies de forma cómoda.',
      'Lleva la cadera hacia el asiento mientras las rodillas siguen la dirección de los pies.',
      'Toca suavemente la superficie y vuelve arriba sin dejarte caer ni rebotar.'
    ],
    commonMistakes: ['Dejarse caer sobre el asiento para iniciar la subida.', 'Girar las rodillas hacia dentro al levantarse.'],
    tips: ['Comprueba que el asiento no se deslice.', 'Elige una altura que permita controlar todo el movimiento.']
  },
  {
    id: 'sentadilla-unilateral-caja-apoyo', slug: 'sentadilla-unilateral-caja-apoyo', name: 'Sentadilla unilateral a caja con apoyo',
    primaryGroup: 'cuadriceps', secondaryGroups: ['gluteos', 'aductores'],
    modality: 'home', equipment: ['Caja firme', 'Apoyo fijo'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 120,
    steps: [
      'Sitúate delante de una caja firme y sujeta un apoyo fijo con una mano.',
      'Desciende sobre una pierna hasta tocar la caja manteniendo la rodilla alineada con el pie.',
      'Sube sin rebote y repite con la otra pierna.'
    ],
    commonMistakes: ['Dejar que la rodilla de apoyo se hunda hacia dentro.', 'Caer bruscamente sobre la caja para completar el descenso.'],
    tips: ['Practica primero la sentadilla bilateral a caja.', 'Usa una caja alta y apoyo suficiente para controlar el equilibrio.']
  },
  {
    id: 'prensa-piernas-sentado', slug: 'prensa-piernas-sentado', name: 'Prensa de piernas sentada',
    primaryGroup: 'cuadriceps', secondaryGroups: ['gluteos', 'aductores'],
    modality: 'gym', equipment: ['Prensa de piernas'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: [
      'Ajusta el asiento y apoya la espalda y la zona lumbar en el respaldo.',
      'Coloca los pies en la plataforma y extiende las piernas sin bloquear las rodillas.',
      'Regresa despacio en un rango que mantenga la zona lumbar apoyada.'
    ],
    commonMistakes: ['Despegar la zona lumbar del respaldo al acercar la plataforma.', 'Bloquear las rodillas o rebotar en el punto inferior.'],
    tips: ['Empieza con una carga ligera y comprueba los seguros de la máquina.', 'Mantén las rodillas orientadas hacia las puntas de los pies.']
  },
  {
    id: 'extension-cuadriceps-maquina', slug: 'extension-cuadriceps-maquina', name: 'Extensión de cuádriceps en máquina',
    primaryGroup: 'cuadriceps', secondaryGroups: ['tibiales'],
    modality: 'gym', equipment: ['Máquina de extensión de piernas'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: [
      'Ajusta asiento y rodillo para que la rodilla se mueva cómodamente con el eje de la máquina.',
      'Extiende ambas rodillas de forma gradual sin lanzar el peso.',
      'Desciende lentamente sin golpear las placas.'
    ],
    commonMistakes: ['Impulsar el rodillo mediante un movimiento brusco.', 'Despegar la pelvis del asiento para completar la repetición.'],
    tips: ['Pide ayuda para ajustar el aparato si no lo conoces.', 'Escoge una carga que permita mantener el tronco apoyado.']
  },
  {
    id: 'sentadilla-smith-controlada', slug: 'sentadilla-smith-controlada', name: 'Sentadilla controlada en máquina Smith',
    primaryGroup: 'cuadriceps', secondaryGroups: ['gluteos', 'aductores'],
    modality: 'gym', equipment: ['Máquina Smith', 'Topes de seguridad'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Ajusta los topes y coloca la barra sobre una zona cómoda de la parte alta de la espalda.',
      'Flexiona rodillas y caderas manteniendo las rodillas alineadas con las puntas de los pies.',
      'Sube con control sin rebotar abajo y vuelve a colocar la barra en sus soportes.'
    ],
    commonMistakes: ['Bajar con un rebote en la posición inferior.', 'Colocar los pies de forma que las rodillas pierdan la alineación.'],
    tips: ['Aprende el recorrido con la máquina sin carga adicional.', 'Comprueba que los topes estén bien ajustados antes de comenzar.']
  },
  {
    id: 'sentadilla-hack-maquina', slug: 'sentadilla-hack-maquina', name: 'Sentadilla hack en máquina',
    primaryGroup: 'cuadriceps', secondaryGroups: ['gluteos', 'aductores'],
    modality: 'gym', equipment: ['Máquina de sentadilla hack'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: [
      'Apoya espalda y hombros en la máquina y coloca los pies completos en la plataforma.',
      'Desciende con suavidad manteniendo las rodillas orientadas hacia los pies.',
      'Empuja la plataforma sin rebotar y coloca los seguros al terminar.'
    ],
    commonMistakes: ['Dejar que la pelvis se despegue del respaldo al bajar.', 'Extender las rodillas de golpe al subir.'],
    tips: ['Utiliza un rango que permita mantener la espalda apoyada.', 'Aprende a activar los seguros antes de añadir resistencia.']
  },
  {
    id: 'sentadilla-cinturon-maquina', slug: 'sentadilla-cinturon-maquina', name: 'Sentadilla con cinturón en máquina',
    primaryGroup: 'cuadriceps', secondaryGroups: ['gluteos', 'aductores'],
    modality: 'gym', equipment: ['Máquina de sentadilla con cinturón'], level: 'advanced',
    sets: 3, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 120,
    steps: [
      'Ajusta el cinturón a la máquina y adopta una postura estable en la plataforma.',
      'Desciende de forma controlada con las rodillas alineadas con las puntas de los pies.',
      'Regresa sin rebote y asegura el mecanismo antes de quitarte el cinturón.'
    ],
    commonMistakes: ['Soltar los apoyos antes de asegurar la carga.', 'Rebotar abajo o dejar caer las rodillas hacia dentro.'],
    tips: ['Pide supervisión para aprender el funcionamiento del equipo.', 'No aumentes la carga si pierdes estabilidad en la plataforma.']
  }
];
