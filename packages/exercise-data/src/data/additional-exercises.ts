import type { Exercise } from '../types.js';

export const ADDITIONAL_EXERCISES: readonly Exercise[] = [
  {
    id: 'press-pecho-mancuernas-suelo', slug: 'press-pecho-mancuernas-suelo', name: 'Press de pecho con mancuernas en el suelo',
    primaryGroup: 'pecho', secondaryGroups: ['triceps', 'hombros'], modality: 'home', equipment: ['Mancuernas ligeras', 'Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: ['Túmbate boca arriba con los pies apoyados y una mancuerna a cada lado del pecho.', 'Empuja las mancuernas hacia arriba sin bloquear los codos.', 'Baja con control hasta que la parte posterior de los brazos toque suavemente el suelo.'],
    commonMistakes: ['Rebotar los brazos contra el suelo.', 'Arquear la espalda para levantar más peso.'],
    tips: ['Utiliza una carga que puedas colocar y bajar sin ayuda.', 'Mantén las muñecas alineadas con los antebrazos.']
  },
  {
    id: 'aperturas-pectoral-maquina', slug: 'aperturas-pectoral-maquina', name: 'Aperturas de pecho en máquina',
    primaryGroup: 'pecho', secondaryGroups: ['hombros'], modality: 'gym', equipment: ['Máquina de aperturas'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: ['Ajusta el asiento y apoya la espalda con los agarres a una altura cómoda.', 'Acerca los agarres delante del pecho sin elevar los hombros.', 'Regresa lentamente sin forzar los brazos hacia atrás.'],
    commonMistakes: ['Separar la espalda del respaldo para empujar.', 'Dejar que el peso abra los brazos bruscamente.'],
    tips: ['Practica primero con poca resistencia.', 'Limita la apertura si el hombro se siente incómodo.']
  },
  {
    id: 'elevacion-lateral-mancuernas-casa', slug: 'elevacion-lateral-mancuernas-casa', name: 'Elevación lateral de pie en casa',
    primaryGroup: 'hombros', secondaryGroups: ['trapecio'], modality: 'home', equipment: ['Mancuernas ligeras'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: ['Ponte de pie con una mancuerna ligera a cada lado.', 'Separa los brazos ligeramente hacia delante hasta una altura cómoda.', 'Desciende despacio sin balancear el cuerpo.'],
    commonMistakes: ['Impulsar las pesas con la cadera.', 'Encoger los hombros para ganar altura.'],
    tips: ['Empieza con menos peso del que usarías para un press.', 'Mantén los codos suavemente flexionados.']
  },
  {
    id: 'press-arnold-mancuernas', slug: 'press-arnold-mancuernas', name: 'Press Arnold sentado con mancuernas',
    primaryGroup: 'hombros', secondaryGroups: ['triceps'], modality: 'gym', equipment: ['Banco con respaldo', 'Mancuernas ligeras'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: ['Siéntate con los pies apoyados y sostén las mancuernas delante de los hombros.', 'Empuja hacia arriba girando los brazos de forma cómoda y controlada.', 'Invierte el giro mientras bajas las pesas hasta la posición inicial.'],
    commonMistakes: ['Forzar el giro cuando el hombro no lo tolera.', 'Arquear la zona lumbar durante el empuje.'],
    tips: ['Ensaya el giro con mancuernas muy ligeras.', 'Elige un press convencional si la rotación molesta.']
  },
  {
    id: 'curl-alterno-mancuernas-casa', slug: 'curl-alterno-mancuernas-casa', name: 'Curl alterno de bíceps en casa',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'], modality: 'home', equipment: ['Mancuernas ligeras'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: ['De pie, toma las dos mancuernas y deja los brazos relajados junto al torso.', 'Flexiona un codo llevando la pesa hacia el hombro sin mover el tronco.', 'Baja de forma controlada y repite con el otro brazo.'],
    commonMistakes: ['Balancear el cuerpo para iniciar cada repetición.', 'Levantar el hombro al acercar la pesa.'],
    tips: ['Cuenta las repeticiones de cada brazo por separado.', 'Selecciona un peso que permita controlar ambos lados.']
  },
  {
    id: 'curl-spider-mancuernas', slug: 'curl-spider-mancuernas', name: 'Curl spider con mancuernas',
    primaryGroup: 'biceps', secondaryGroups: ['antebrazos'], modality: 'gym', equipment: ['Banco inclinado', 'Mancuernas ligeras'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: ['Apoya el pecho en un banco inclinado y deja colgar los brazos con las pesas.', 'Flexiona los codos sin despegar el pecho del respaldo.', 'Extiende los brazos lentamente hasta una posición cómoda.'],
    commonMistakes: ['Despegar el torso para ayudar a subir las pesas.', 'Dejar caer los brazos al terminar el recorrido.'],
    tips: ['Ajusta el banco para que los pies queden estables.', 'Reduce la carga si los hombros se desplazan.']
  },
  {
    id: 'extension-triceps-mancuerna-cabeza-casa', slug: 'extension-triceps-mancuerna-cabeza-casa', name: 'Extensión de tríceps con mancuerna sobre la cabeza',
    primaryGroup: 'triceps', secondaryGroups: ['hombros'], modality: 'home', equipment: ['Mancuerna ligera'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: ['Sujeta una mancuerna ligera con ambas manos y llévala sobre la cabeza.', 'Flexiona los codos para bajar la pesa detrás de la cabeza dentro de un rango cómodo.', 'Extiende los codos con suavidad sin arquear el tronco.'],
    commonMistakes: ['Usar una mancuerna difícil de sujetar con ambas manos.', 'Forzar el hombro al bajar la carga.'],
    tips: ['Practica sin peso antes de colocar la mancuerna.', 'Detén la serie si no puedes controlar la posición superior.']
  },
  {
    id: 'extension-triceps-mancuernas-banco', slug: 'extension-triceps-mancuernas-banco', name: 'Extensión de tríceps con mancuernas en banco',
    primaryGroup: 'triceps', secondaryGroups: ['hombros'], modality: 'gym', equipment: ['Banco plano', 'Mancuernas ligeras'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: ['Túmbate en un banco y sostén las mancuernas sobre los hombros.', 'Flexiona los codos para acercar las pesas a los lados de la cabeza sin golpearte.', 'Extiende los codos despacio manteniendo los brazos estables.'],
    commonMistakes: ['Abrir los codos de golpe al bajar.', 'Bajar las mancuernas sin controlar su trayectoria.'],
    tips: ['Mantén espacio suficiente a ambos lados de la cabeza.', 'Escoge pesas que puedas levantar y dejar con seguridad.']
  },
  {
    id: 'flexion-muneca-mancuerna-casa', slug: 'flexion-muneca-mancuerna-casa', name: 'Flexión de muñeca con mancuerna sentado',
    primaryGroup: 'antebrazos', secondaryGroups: ['biceps'], modality: 'home', equipment: ['Mancuerna ligera', 'Silla estable'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: ['Siéntate y apoya el antebrazo sobre el muslo con la palma hacia arriba.', 'Sujeta la mancuerna y flexiona la muñeca en un recorrido corto y cómodo.', 'Baja lentamente la mano y cambia de lado al finalizar.'],
    commonMistakes: ['Mover todo el brazo para subir la pesa.', 'Forzar la muñeca al final del recorrido.'],
    tips: ['Usa una carga pequeña para aprender el movimiento.', 'Deja que la muñeca sobresalga del muslo sin perder el apoyo.']
  },
  {
    id: 'extension-muneca-barra-banco', slug: 'extension-muneca-barra-banco', name: 'Extensión de muñecas con barra en banco',
    primaryGroup: 'antebrazos', secondaryGroups: ['biceps'], modality: 'gym', equipment: ['Barra ligera', 'Banco plano'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: ['Apoya los antebrazos en un banco y sujeta una barra ligera con las palmas hacia abajo.', 'Eleva el dorso de las manos moviendo solo las muñecas.', 'Regresa suavemente sin perder el apoyo de los antebrazos.'],
    commonMistakes: ['Levantar los codos para desplazar la barra.', 'Usar una amplitud que resulte dolorosa.'],
    tips: ['Comprueba que la barra esté equilibrada antes de empezar.', 'Mantén una resistencia moderada durante toda la serie.']
  },
  {
    id: 'abdominal-bicicleta-controlado', slug: 'abdominal-bicicleta-controlado', name: 'Abdominal bicicleta controlado',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos'], modality: 'home', equipment: ['Esterilla'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: ['Túmbate boca arriba con las rodillas flexionadas y las manos junto a la cabeza.', 'Acerca una rodilla mientras giras suavemente el tronco hacia ella.', 'Vuelve al centro y alterna sin tirar del cuello.'],
    commonMistakes: ['Tirar de la cabeza con las manos.', 'Mover las piernas deprisa sin controlar la espalda.'],
    tips: ['Haz el recorrido más corto si pierdes estabilidad.', 'Cuenta ambos lados de manera equilibrada.']
  },
  {
    id: 'crunch-disco-gimnasio', slug: 'crunch-disco-gimnasio', name: 'Crunch con disco ligero',
    primaryGroup: 'abdominales', secondaryGroups: ['oblicuos'], modality: 'gym', equipment: ['Disco ligero', 'Esterilla'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: ['Túmbate boca arriba con las rodillas flexionadas y sujeta el disco contra el pecho.', 'Eleva ligeramente los hombros contrayendo el abdomen sin tirar del cuello.', 'Baja despacio hasta apoyar de nuevo la parte superior de la espalda.'],
    commonMistakes: ['Impulsar el disco para subir el torso.', 'Despegar bruscamente la zona lumbar del suelo.'],
    tips: ['Comienza sin disco para dominar el gesto.', 'Mantén la carga cerca del pecho durante la serie.']
  },
  {
    id: 'plancha-lateral-descenso-cadera', slug: 'plancha-lateral-descenso-cadera', name: 'Plancha lateral con descenso de cadera',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales', 'gluteos'], modality: 'home', equipment: ['Esterilla'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 90,
    steps: ['Colócate de lado sobre el antebrazo con las piernas extendidas.', 'Baja la cadera ligeramente sin apoyar todo el peso en el suelo.', 'Vuelve a alinear el cuerpo y repite también del otro lado.'],
    commonMistakes: ['Girar el torso hacia el suelo al descender.', 'Dejar que el hombro se hunda sobre el apoyo.'],
    tips: ['Apoya las rodillas si no puedes controlar la variante extendida.', 'Mantén el codo debajo del hombro.']
  },
  {
    id: 'pallof-polea-media-rodilla', slug: 'pallof-polea-media-rodilla', name: 'Press Pallof en polea con una rodilla apoyada',
    primaryGroup: 'oblicuos', secondaryGroups: ['abdominales'], modality: 'gym', equipment: ['Polea ajustable', 'Asa individual', 'Esterilla'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: ['Arrodíllate de lado a la polea con una rodilla en el suelo y el asa frente al pecho.', 'Extiende los brazos hacia delante sin dejar que el tronco gire.', 'Recoge el asa lentamente y repite mirando hacia el otro lado.'],
    commonMistakes: ['Dejar que la resistencia gire la pelvis.', 'Inclinar el cuerpo para contrarrestar el cable.'],
    tips: ['Coloca la polea a la altura del pecho en esa postura.', 'Reduce la carga si no puedes mantener la posición.']
  },
  {
    id: 'peso-muerto-unilateral-mancuerna-casa', slug: 'peso-muerto-unilateral-mancuerna-casa', name: 'Bisagra unilateral con mancuerna en casa',
    primaryGroup: 'lumbares', secondaryGroups: ['isquiotibiales', 'gluteos'], modality: 'home', equipment: ['Mancuerna ligera', 'Apoyo firme'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: ['Sujeta una mancuerna en una mano y apoya la otra en una superficie estable.', 'Inclínate desde la cadera llevando la pierna libre hacia atrás sin redondear la espalda.', 'Vuelve despacio a la posición vertical y cambia de lado.'],
    commonMistakes: ['Girar la pelvis para elevar más la pierna.', 'Bajar la pesa perdiendo la alineación del tronco.'],
    tips: ['Mantén una flexión suave en la rodilla de apoyo.', 'Practica el equilibrio sin carga antes de tomar la mancuerna.']
  },
  {
    id: 'buenos-dias-barra-ligera', slug: 'buenos-dias-barra-ligera', name: 'Buenos días con barra ligera',
    primaryGroup: 'lumbares', secondaryGroups: ['isquiotibiales', 'gluteos'], modality: 'gym', equipment: ['Barra ligera', 'Soporte para barra'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 120,
    steps: ['Coloca una barra ligera sobre la parte alta de la espalda desde un soporte apropiado.', 'Lleva la cadera hacia atrás con las rodillas suaves y el tronco alineado.', 'Vuelve a subir extendiendo la cadera sin exagerar el arco lumbar.'],
    commonMistakes: ['Redondear la espalda al inclinarse.', 'Usar más carga de la que permite mantener el equilibrio.'],
    tips: ['Aprende primero la bisagra sin peso.', 'Mantén la bajada dentro de un rango cómodo.']
  },
  {
    id: 'elevacion-y-suelo', slug: 'elevacion-y-suelo', name: 'Elevación en Y tumbado',
    primaryGroup: 'trapecio', secondaryGroups: ['hombros-posteriores', 'hombros'], modality: 'home', equipment: ['Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: ['Túmbate boca abajo con la frente apoyada y los brazos extendidos en forma de Y.', 'Eleva ligeramente las manos manteniendo el cuello relajado.', 'Vuelve a apoyar los brazos despacio antes de repetir.'],
    commonMistakes: ['Elevar la cabeza para aumentar la amplitud.', 'Arquear la espalda al elevar las manos.'],
    tips: ['Practica sin carga y prioriza un movimiento pequeño.', 'Respira con normalidad durante las repeticiones.']
  },
  {
    id: 'encogimiento-trapecio-barra', slug: 'encogimiento-trapecio-barra', name: 'Encogimiento de hombros con barra',
    primaryGroup: 'trapecio', secondaryGroups: ['antebrazos', 'hombros'], modality: 'gym', equipment: ['Barra ligera'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: ['Sujeta la barra delante de los muslos con los pies estables.', 'Eleva los hombros hacia las orejas sin mover la cabeza.', 'Baja la barra controlando el descenso de los hombros.'],
    commonMistakes: ['Girar los hombros en círculos durante la subida.', 'Balancear el torso para elevar la barra.'],
    tips: ['Deja los brazos extendidos sin bloquear los codos.', 'Escoge una carga que no comprometa el agarre.']
  },
  {
    id: 'pullover-mancuerna-suelo-casa', slug: 'pullover-mancuerna-suelo-casa', name: 'Pullover con mancuerna en el suelo',
    primaryGroup: 'dorsales', secondaryGroups: ['pecho', 'triceps'], modality: 'home', equipment: ['Mancuerna ligera', 'Esterilla'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: ['Túmbate boca arriba y sujeta una mancuerna con ambas manos sobre el pecho.', 'Lleva la pesa hacia atrás con los codos suaves hasta una posición cómoda.', 'Regresa sobre el pecho sin arquear la espalda.'],
    commonMistakes: ['Bajar la pesa más allá de la movilidad disponible.', 'Separar las costillas para ganar recorrido.'],
    tips: ['Asegura el agarre antes de mover la pesa.', 'El suelo limita el recorrido y ayuda a mantener el control.']
  },
  {
    id: 'remo-polea-unilateral', slug: 'remo-polea-unilateral', name: 'Remo unilateral en polea',
    primaryGroup: 'dorsales', secondaryGroups: ['biceps', 'trapecio'], modality: 'gym', equipment: ['Polea ajustable', 'Asa individual'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: ['Sujeta el asa de la polea y adopta una postura estable frente a ella.', 'Lleva el codo hacia el costado sin girar el tronco.', 'Extiende el brazo lentamente y cambia de lado al terminar.'],
    commonMistakes: ['Girar el cuerpo para mover la carga.', 'Dejar que el cable tire bruscamente del hombro.'],
    tips: ['Ajusta la polea a una altura cómoda.', 'Usa la misma resistencia y atención en ambos lados.']
  },
  {
    id: 'pajaro-sentado-mancuernas-casa', slug: 'pajaro-sentado-mancuernas-casa', name: 'Pájaro sentado con mancuernas',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['trapecio'], modality: 'home', equipment: ['Silla estable', 'Mancuernas ligeras'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 75,
    steps: ['Siéntate e inclina el torso desde la cadera con una mancuerna en cada mano.', 'Separa los brazos hacia los lados con los codos ligeramente flexionados.', 'Baja las mancuernas sin balancear el torso.'],
    commonMistakes: ['Elevar la cabeza para impulsar las pesas.', 'Encorvar el tronco durante la inclinación.'],
    tips: ['Usa una silla que permanezca inmóvil.', 'Empieza con una carga pequeña y un recorrido cómodo.']
  },
  {
    id: 'face-pull-banda-gimnasio', slug: 'face-pull-banda-gimnasio', name: 'Face pull con banda elástica',
    primaryGroup: 'hombros-posteriores', secondaryGroups: ['trapecio'], modality: 'gym', equipment: ['Banda elástica', 'Anclaje estable'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 12 }, restSeconds: 75,
    steps: ['Fija una banda a la altura de la cara y comprueba que el anclaje esté estable.', 'Tira de los extremos hacia la frente separando las manos con el cuello relajado.', 'Extiende los brazos poco a poco manteniendo la tensión de la banda.'],
    commonMistakes: ['Inclinar la espalda para vencer la resistencia.', 'Llevar las manos detrás de la cabeza forzando los hombros.'],
    tips: ['Acércate al anclaje si pierdes la posición del tronco.', 'Escoge una trayectoria que resulte cómoda para ambos hombros.']
  },
  {
    id: 'frog-pump-suelo', slug: 'frog-pump-suelo', name: 'Puente de glúteos con plantas juntas',
    primaryGroup: 'gluteos', secondaryGroups: ['isquiotibiales', 'abdominales'], modality: 'home', equipment: ['Esterilla'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: ['Túmbate boca arriba, junta las plantas de los pies y deja abrir las rodillas sin forzarlas.', 'Eleva la pelvis apretando suavemente los glúteos.', 'Desciende con control sin impulsar la espalda.'],
    commonMistakes: ['Forzar las rodillas hacia el suelo.', 'Hiperextender la espalda al subir la pelvis.'],
    tips: ['Acerca o aleja los pies para encontrar una postura cómoda.', 'Acorta el recorrido si notas tensión en las caderas.']
  },
  {
    id: 'hip-thrust-mancuerna-banco', slug: 'hip-thrust-mancuerna-banco', name: 'Hip thrust con mancuerna y banco',
    primaryGroup: 'gluteos', secondaryGroups: ['isquiotibiales', 'abdominales'], modality: 'gym', equipment: ['Banco estable', 'Mancuerna'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: ['Apoya la parte superior de la espalda en el banco y sujeta una mancuerna sobre la pelvis.', 'Empuja el suelo con los pies para elevar la cadera hasta una alineación cómoda.', 'Desciende despacio manteniendo la mancuerna sujeta.'],
    commonMistakes: ['Dejar que la mancuerna se desplace sobre la pelvis.', 'Arquear la espalda para elevar más la cadera.'],
    tips: ['Comprueba que el banco no pueda deslizarse.', 'Practica el movimiento sin carga antes de añadir la mancuerna.']
  },
  {
    id: 'sentadilla-peso-corporal-casa', slug: 'sentadilla-peso-corporal-casa', name: 'Sentadilla libre con peso corporal',
    primaryGroup: 'cuadriceps', secondaryGroups: ['gluteos', 'aductores'], modality: 'home', equipment: ['Peso corporal'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: ['Coloca los pies aproximadamente a la anchura de las caderas.', 'Flexiona caderas y rodillas manteniendo los pies apoyados.', 'Empuja el suelo para volver a levantarte con control.'],
    commonMistakes: ['Elevar los talones al bajar sin poder mantener el equilibrio.', 'Dejar caer el tronco bruscamente hacia delante.'],
    tips: ['Baja solo hasta donde puedas mantener una postura cómoda.', 'Utiliza un apoyo fijo si necesitas ayuda con el equilibrio.']
  },
  {
    id: 'zancada-atras-smith', slug: 'zancada-atras-smith', name: 'Zancada hacia atrás en máquina Smith',
    primaryGroup: 'cuadriceps', secondaryGroups: ['gluteos', 'isquiotibiales'], modality: 'gym', equipment: ['Máquina Smith', 'Topes de seguridad'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 10 }, restSeconds: 120,
    steps: ['Ajusta los topes y coloca la barra ligera sobre la espalda.', 'Da un paso atrás y flexiona ambas rodillas dentro de un rango controlado.', 'Empuja con el pie delantero para volver y repite con la otra pierna.'],
    commonMistakes: ['Dar un paso tan corto que pierdas el equilibrio.', 'Dejar caer la rodilla posterior contra el suelo.'],
    tips: ['Practica primero la zancada sin carga.', 'Ajusta la posición respecto a la barra antes de iniciar la serie.']
  },
  {
    id: 'peso-muerto-rumano-mancuernas-casa', slug: 'peso-muerto-rumano-mancuernas-casa', name: 'Peso muerto rumano con mancuernas en casa',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gluteos', 'lumbares'], modality: 'home', equipment: ['Mancuernas ligeras'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 12 }, restSeconds: 90,
    steps: ['Sujeta las mancuernas delante de los muslos con las rodillas suaves.', 'Lleva la cadera hacia atrás bajando las pesas cerca de las piernas.', 'Extiende la cadera para volver a la posición inicial sin redondear la espalda.'],
    commonMistakes: ['Doblar la espalda para bajar más las mancuernas.', 'Separar las pesas del cuerpo durante el descenso.'],
    tips: ['Detén la bajada cuando ya no puedas mantener la espalda neutra.', 'Practica primero la bisagra de cadera sin carga.']
  },
  {
    id: 'peso-muerto-rumano-smith', slug: 'peso-muerto-rumano-smith', name: 'Peso muerto rumano en máquina Smith',
    primaryGroup: 'isquiotibiales', secondaryGroups: ['gluteos', 'lumbares'], modality: 'gym', equipment: ['Máquina Smith', 'Topes de seguridad'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: ['Ajusta los topes y sujeta la barra con los pies estables.', 'Desplaza la cadera hacia atrás y baja la barra manteniéndola cerca de las piernas.', 'Vuelve a subir extendiendo las caderas de manera controlada.'],
    commonMistakes: ['Redondear la espalda en la parte baja.', 'Bloquear las rodillas de forma rígida.'],
    tips: ['Usa poca carga hasta conocer el recorrido de la máquina.', 'Sitúa los pies donde puedas mover la cadera con comodidad.']
  },
  {
    id: 'sentadilla-cossack-casa', slug: 'sentadilla-cossack-casa', name: 'Sentadilla lateral tipo Cossack',
    primaryGroup: 'aductores', secondaryGroups: ['cuadriceps', 'gluteos'], modality: 'home', equipment: ['Peso corporal'], level: 'advanced',
    sets: 2, repsOrDuration: { type: 'reps', min: 6, max: 8 }, restSeconds: 90,
    steps: ['Separa ampliamente los pies y mantén el tronco erguido.', 'Desplaza la cadera hacia un lado flexionando esa rodilla mientras la otra pierna permanece estirada.', 'Regresa al centro y repite hacia el lado contrario.'],
    commonMistakes: ['Forzar una profundidad que no puedes controlar.', 'Despegar bruscamente el pie de la pierna flexionada.'],
    tips: ['Usa un apoyo fijo para practicar si necesitas equilibrio.', 'Reduce la amplitud hasta encontrar una posición cómoda.']
  },
  {
    id: 'zancada-lateral-mancuerna-gimnasio', slug: 'zancada-lateral-mancuerna-gimnasio', name: 'Zancada lateral con mancuernas',
    primaryGroup: 'aductores', secondaryGroups: ['gluteos', 'cuadriceps'], modality: 'gym', equipment: ['Mancuernas ligeras'], level: 'intermediate',
    sets: 2, repsOrDuration: { type: 'reps', min: 8, max: 10 }, restSeconds: 90,
    steps: ['De pie, sujeta las mancuernas a los lados del cuerpo.', 'Da un paso lateral y flexiona la rodilla de ese lado llevando la cadera hacia atrás.', 'Empuja con ese pie para regresar y alterna los lados.'],
    commonMistakes: ['Inclinarse bruscamente para alcanzar más profundidad.', 'Dejar que las pesas tiren del tronco hacia un lado.'],
    tips: ['Comienza con pasos cortos y una carga ligera.', 'Mantén el pie de apoyo completamente en el suelo.']
  },
  {
    id: 'gemelos-mancuernas-casa', slug: 'gemelos-mancuernas-casa', name: 'Elevación de talones con mancuernas en casa',
    primaryGroup: 'gemelos', secondaryGroups: ['tibiales'], modality: 'home', equipment: ['Mancuernas ligeras'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: ['Sujeta las mancuernas a los lados y coloca los pies estables en el suelo.', 'Eleva los talones lentamente manteniendo el peso sobre la parte delantera de los pies.', 'Desciende con control hasta apoyar los talones.'],
    commonMistakes: ['Rebotar en la parte inferior del movimiento.', 'Balancearse para conseguir más altura.'],
    tips: ['Utiliza un apoyo firme si necesitas ayuda para equilibrarte.', 'Trabaja sin mancuernas hasta dominar el recorrido.']
  },
  {
    id: 'gemelos-maquina-donkey', slug: 'gemelos-maquina-donkey', name: 'Elevación de gemelos en máquina donkey',
    primaryGroup: 'gemelos', secondaryGroups: ['tibiales'], modality: 'gym', equipment: ['Máquina de gemelos donkey'], level: 'intermediate',
    sets: 3, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 90,
    steps: ['Ajusta el apoyo de la máquina y coloca la parte delantera de los pies en la plataforma.', 'Eleva los talones sin impulsarte con las rodillas.', 'Baja lentamente hasta una posición de tobillo cómoda.'],
    commonMistakes: ['Dejar caer los talones de golpe.', 'Usar una carga que impida controlar el descenso.'],
    tips: ['Consulta cómo ajustar la máquina antes de utilizarla.', 'Evita forzar el estiramiento en el punto inferior.']
  },
  {
    id: 'dorsiflexion-isometrica-sentado', slug: 'dorsiflexion-isometrica-sentado', name: 'Dorsiflexión isométrica sentado',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos'], modality: 'home', equipment: ['Silla estable'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'time', seconds: 20 }, restSeconds: 75,
    steps: ['Siéntate con ambos pies apoyados delante de la silla.', 'Mantén los talones en el suelo y eleva las puntas hacia las espinillas.', 'Sostén la posición cómodamente y baja los pies de forma gradual.'],
    commonMistakes: ['Levantar los talones mientras sostienes las puntas.', 'Dejar de respirar mientras mantienes los pies elevados.'],
    tips: ['Acorta el tiempo si aparece fatiga que impida mantener la postura.', 'Asegúrate de que la silla permanezca estable.']
  },
  {
    id: 'elevacion-tibial-pared-gimnasio', slug: 'elevacion-tibial-pared-gimnasio', name: 'Elevación de puntas con apoyo en pared en gimnasio',
    primaryGroup: 'tibiales', secondaryGroups: ['gemelos'], modality: 'gym', equipment: ['Pared firme'], level: 'beginner',
    sets: 2, repsOrDuration: { type: 'reps', min: 10, max: 15 }, restSeconds: 75,
    steps: ['Apoya la espalda contra una pared y adelanta ligeramente los pies.', 'Eleva las puntas manteniendo los talones en el suelo.', 'Baja los pies despacio sin perder el apoyo de la espalda.'],
    commonMistakes: ['Deslizar los pies demasiado lejos y perder el equilibrio.', 'Rebotar los pies contra el suelo.'],
    tips: ['Acerca los pies a la pared para reducir la dificultad.', 'Para si notas dolor en el tobillo o la espinilla.']
  }
];
