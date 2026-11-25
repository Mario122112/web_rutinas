export interface GuideSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly subheading?: string;
  readonly list?: readonly string[];
  readonly questions?: readonly { readonly question: string; readonly answer: string }[];
}
export interface Guide {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly published: string;
  readonly modified?: string;
  readonly summary: string;
  readonly sections: readonly GuideSection[];
  readonly links: readonly { readonly label: string; readonly path: string }[];
}

export const GUIDES: readonly Guide[] = [{
  slug: 'como-empezar-a-entrenar-en-casa',
  title: 'Cómo empezar a entrenar en casa',
  description: 'Una guía práctica para organizar tus primeras sesiones en casa, elegir movimientos sencillos y adaptar el esfuerzo a tu experiencia.',
  published: '2026-11-25',
  summary: 'Prepara un espacio sencillo, elige movimientos que puedas controlar y construye una rutina flexible que respete tus circunstancias.',
  sections: [
    {
      heading: 'Antes de preparar tu primera sesión',
      paragraphs: [
        'Entrenar en casa puede ser una manera práctica de reservar tiempo para moverte sin depender de un desplazamiento. No necesitas copiar una rutina completa de otra persona ni comprar material para comenzar. La primera decisión útil es reconocer tu punto de partida: cuánto tiempo tienes, qué movimientos conoces y qué condiciones pueden influir en tu práctica. Una sesión breve y controlada puede servir para familiarizarte con los ejercicios.',
        'Si tienes dolor, una lesión previa, una enfermedad o dudas sobre qué actividad es adecuada para ti, consulta antes con un profesional sanitario o del ejercicio. Si aparece dolor, mareo u otro síntoma preocupante durante la sesión, detén la actividad y busca orientación apropiada. Esta guía no sustituye una valoración individual ni establece un programa de tratamiento.'
      ]
    },
    {
      heading: 'Organiza un espacio seguro',
      paragraphs: [
        'Busca una superficie estable y despeja alrededor el espacio suficiente para extender los brazos y dar un paso sin golpear muebles. Comprueba que el suelo no resbale y que la iluminación te permita ver los obstáculos. Si usas una silla como apoyo, colócala de manera que no se deslice ni pueda volcar; no uses muebles inestables para sostener tu peso.',
        'Ten agua disponible y usa ropa que permita moverte con comodidad. No hace falta convertir una habitación en gimnasio: un rincón despejado puede bastar. Antes de usar una banda o cualquier otro accesorio, revisa su estado y sigue las indicaciones del fabricante. Evita improvisar cargas difíciles de sujetar o puntos de anclaje cuya resistencia no conozcas.'
      ]
    },
    {
      heading: 'Elige una frecuencia que encaje contigo',
      paragraphs: [
        'Al empezar, el objetivo práctico es encontrar huecos que puedas mantener sin desplazar otras necesidades importantes. Puedes probar con dos momentos semanales separados y ajustar después según tu disponibilidad y cómo te encuentres. No existe una cifra única que funcione para todo el mundo: tu actividad habitual, tu descanso y tu experiencia importan más que seguir un calendario ajeno al pie de la letra.',
        'Reserva tiempo también para preparar el espacio, moverte con calma y recoger. Si una semana cambia de planes, una sesión más corta o retomar la siguiente ocasión puede ser más útil que intentar compensar todo de golpe. Anota qué días te resultan cómodos y revisa el plan después de unas semanas, sin convertir una falta puntual en una razón para abandonar.'
      ]
    },
    {
      heading: 'Prepara el cuerpo sin convertirlo en una prueba',
      paragraphs: [
        'Antes de los ejercicios principales, dedica unos minutos a moverte suavemente. Caminar por la habitación, mover los hombros y practicar versiones fáciles de los gestos que vayas a utilizar son opciones sencillas. Empieza despacio y aumenta la amplitud solo hasta donde resulte cómoda. La preparación debe ayudarte a reconocer cómo te sientes ese día, no dejarte sin energía.',
        'Por ejemplo, antes de practicar una sentadilla hacia una silla puedes ensayar el gesto con poca profundidad y sin resistencia. Antes de empujar contra una pared, acerca y aleja el cuerpo con suavidad. Si un movimiento no resulta cómodo, no lo fuerces para completar una lista: reduce su dificultad, sustitúyelo o pide ayuda para adaptarlo.'
      ]
    },
    {
      heading: 'Escoge pocos movimientos fáciles de entender',
      paragraphs: [
        'Una primera sesión puede reunir movimientos de varias zonas del cuerpo en lugar de acumular muchas variantes del mismo ejercicio. Elige opciones que puedas realizar con control y para las que tengas espacio. Lee los pasos completos antes de empezar y comprueba los requisitos de material de cada ficha. La selección siguiente es una idea para explorar, no una obligación ni una secuencia válida para todas las personas.',
        'Puedes comenzar con una sola serie cómoda de cada movimiento y descansar entre ellos. El número de repeticiones debe permitir mantener la técnica y conversar sin contener la respiración. Si necesitas modificar la amplitud o hacer menos repeticiones, hazlo. Las fichas muestran opciones por nivel; no conviertas sus cifras en un objetivo que debas alcanzar el primer día.'
      ],
      subheading: 'Ideas para una sesión inicial',
      list: [
        'Un movimiento de piernas, como sentarse y levantarse de una silla estable, si resulta cómodo.',
        'Un empuje suave contra la pared para explorar el trabajo de pecho y brazos.',
        'Un ejercicio de espalda compatible con el material que tengas y sepas utilizar.',
        'Una opción sencilla para la zona abdominal, sin forzar la respiración.'
      ]
    },
    {
      heading: 'Practica el movimiento antes de aumentar la dificultad',
      paragraphs: [
        'Realiza cada repetición de forma deliberada. Piensa en una o dos indicaciones de la ficha, como mantener una base estable o controlar la bajada, en lugar de intentar recordar demasiadas instrucciones a la vez. Respira con naturalidad y evita movimientos bruscos. Un espejo, si está disponible y no te obliga a girar el cuello, puede ayudarte a observar la posición general.',
        'Termina la serie cuando notes que ya no puedes repetir el gesto con el mismo control. Descansa el tiempo que necesites antes de continuar; el temporizador de la rutina es una referencia ajustable, no una prueba. La sensación de esfuerzo puede variar entre días, así que adapta la sesión a tu descanso y a tus circunstancias en lugar de comparar cada repetición con la anterior.'
      ]
    },
    {
      heading: 'Ajusta el plan de manera gradual',
      paragraphs: [
        'Cuando una sesión te resulte familiar y puedas realizar los movimientos con comodidad, revisa una variable cada vez. Por ejemplo, puedes añadir algunas repeticiones dentro de un margen cómodo o una serie adicional, siempre que dispongas de tiempo para recuperarte. No es necesario cambiar todos los ejercicios ni buscar el máximo esfuerzo para considerar que una sesión ha sido útil.',
        'Si la técnica se deteriora o la actividad deja de encajar con tu semana, vuelve a una versión más sencilla. Una libreta puede ayudarte a registrar qué ejercicios probaste, qué adaptación elegiste y cómo te sentiste después. Esas notas son una herramienta personal de organización, no un diagnóstico; evita interpretar una variación puntual como una conclusión sobre tu salud.'
      ]
    },
    {
      heading: 'Incluye descanso y adapta las sesiones',
      paragraphs: [
        'El descanso forma parte de una planificación razonable. Deja tiempo entre sesiones exigentes para observar cómo respondes y prioriza un sueño suficiente según tus necesidades. En los días sin rutina puedes escoger actividades cotidianas que disfrutes, sin asumir que debas entrenar de manera intensa todos los días. Un plan que puedas modificar tiene más posibilidades de ajustarse a cambios de trabajo, familia o energía.',
        'Si aparece dolor o tienes una lesión previa, no intentes resolverla aumentando la intensidad. Detén el ejercicio que lo provoca y consulta con un profesional para decidir cómo continuar. Ante síntomas persistentes o preocupantes, busca atención sanitaria. La ausencia de dolor no garantiza que una rutina sea adecuada para cualquier persona, por lo que también conviene pedir orientación cuando existan dudas.'
      ]
    },
    {
      heading: 'Usa las herramientas como referencias, no como metas',
      paragraphs: [
        'Las calculadoras de esta web muestran estimaciones construidas con fórmulas generales. Pueden ayudarte a entender una relación o a preparar preguntas para un profesional, pero no conocen tu historia clínica ni sustituyen una evaluación. Introducir medidas no crea una cuenta y los cálculos se realizan en tu navegador. Lee siempre las limitaciones que acompañan al resultado.',
        'No uses un número aislado para decidir que debes entrenar pese al cansancio, restringir la comida o cambiar de forma brusca tus hábitos. La calculadora de fuerza estimada, por ejemplo, no exige intentar un peso máximo; una persona que comienza puede centrarse primero en conocer los movimientos. Las decisiones relacionadas con salud, alimentación o lesiones deben adaptarse a cada situación.'
      ]
    },
    {
      heading: 'Una revisión sencilla al terminar',
      paragraphs: [
        'Antes de guardar el material, piensa si el espacio fue cómodo, si entendiste cada movimiento y si el tiempo previsto resultó realista. Puedes marcar los ejercicios completados en la rutina para recordar lo que hiciste en este navegador. Ese registro no se envía al servidor y puede borrarse desde los ajustes del navegador o desde las opciones de la página.',
        'Para la siguiente ocasión conserva lo que te haya resultado claro y cambia solo lo que necesites. Si no entendiste una ficha, vuelve a leer sus pasos o consulta a un profesional del ejercicio; no tienes que adivinar una técnica. El objetivo inicial es construir una práctica informada, flexible y compatible con tu vida, sin prometer plazos ni resultados concretos.'
      ]
    }
  ],
  links: [
    { label: 'Rutina de pecho en casa', path: '/musculo/pecho' },
    { label: 'Rutina de dorsales en casa', path: '/musculo/dorsales' },
    { label: 'Rutina de cuádriceps en casa', path: '/musculo/cuadriceps' },
    { label: 'Rutina de abdominales en casa', path: '/musculo/abdominales' },
    { label: 'Calculadora de fuerza estimada', path: '/herramientas/1rm' },
    { label: 'Herramienta orientativa de agua diaria', path: '/herramientas/agua' }
  ]
}, HYPERTROPHY_GUIDE, SQUAT_GUIDE, WARMUP_GUIDE, FREQUENCY_GUIDE, PROGRESSION_GUIDE];
import { HYPERTROPHY_GUIDE } from './hypertrophy-guide.ts';
import { SQUAT_GUIDE } from './squat-guide.ts';
import { WARMUP_GUIDE } from './warmup-guide.ts';
import { FREQUENCY_GUIDE } from './frequency-guide.ts';
import { PROGRESSION_GUIDE } from './progression-guide.ts';

