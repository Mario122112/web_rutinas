import { type ToolSlug } from '@pagina-fitness/fitness-calculators';

interface Editorial {
  introduction: string;
  sections: { title: string; paragraphs: string[] }[];
  questions: { question: string; answer: string }[];
}

export const EDITORIAL: Record<ToolSlug, Editorial> = {
  imc: {
    introduction: 'El índice de masa corporal relaciona el peso con la altura. Úsalo como una referencia general, no como un diagnóstico.',
    sections: [
      { title: 'Qué mide y cómo se calcula', paragraphs: [
        'El índice de masa corporal, o IMC, relaciona el peso de una persona con su altura. Se obtiene dividiendo los kilogramos entre el cuadrado de la altura expresada en metros. Por ejemplo, la altura introducida en centímetros se divide primero entre cien. El resultado no indica directamente qué parte del peso corresponde a grasa, músculo, hueso o agua.',
        'La herramienta admite personas adultas de 18 a 100 años, un peso entre 30 y 300 kg y una altura entre 120 y 230 cm. Emplea los puntos de corte habituales para adultos: menos de 18,5, de 18,5 a menos de 25, de 25 a menos de 30, y a partir de 30, con tres clases de obesidad. La categoría se decide antes de redondear a una cifra decimal.'
      ] },
      { title: 'Cómo interpretar el resultado', paragraphs: [
        'Una categoría es una manera de describir un intervalo, no una valoración de la persona ni una conclusión sobre su salud. Dos personas con el mismo índice pueden tener una composición corporal y unas circunstancias muy distintas. Un profesional puede interpretar este dato junto con otros antecedentes y medidas pertinentes, sin basarse en un número aislado.',
        'El índice tiene limitaciones importantes para deportistas de fuerza, ya que no distingue la masa muscular de la grasa. Esta calculadora tampoco es adecuada durante el embarazo ni para menores, que necesitan una interpretación diferente. Las variaciones de líquidos o de peso a corto plazo pueden modificar la cifra sin explicar qué ha cambiado en el cuerpo.'
      ] }
    ],
    questions: [
      { question: '¿Es un diagnóstico?', answer: 'No. El resultado es una referencia general y no sustituye una evaluación individual. Consulta con un profesional sanitario si tienes dudas sobre tu situación.' },
      { question: '¿Por qué puede aparecer 25,0 con categoría normal?', answer: 'La clasificación utiliza el valor completo antes de redondearlo. Un valor ligeramente inferior a 25 puede mostrarse como 25,0 sin alcanzar el límite.' },
      { question: '¿Sirve para comparar dos deportistas?', answer: 'No permite comparar directamente su composición corporal. El peso muscular y otros tejidos afectan al resultado, por lo que conviene evitar conclusiones a partir del índice únicamente.' },
      { question: '¿Se guardan mis medidas?', answer: 'No. El cálculo se realiza en la página y los valores no se guardan ni se envían a ningún servidor mediante esta herramienta.' }
    ]
  },
  'calorias-macros': {
    introduction: 'Estima el gasto energético y un reparto orientativo de proteína, grasa e hidratos a partir de tus datos y objetivo.',
    sections: [
      { title: 'Qué estima esta herramienta', paragraphs: [
        'La calculadora parte de la ecuación de Mifflin-St Jeor para estimar el metabolismo basal, es decir, una aproximación al gasto en reposo. Utiliza peso en kilogramos, altura en centímetros, edad y la opción hombre o mujer de la fórmula. El resultado no es una medición directa y puede diferir del gasto real de cada persona.',
        'Después se multiplica esa estimación por un factor de actividad: 1,2 para sedentaria, 1,375 para ligera, 1,55 para moderada, 1,725 para intensa y 1,9 para muy intensa. Mantener conserva el resultado, perder aplica una reducción del 15 % y ganar añade un 10 %. Estas elecciones representan escenarios de cálculo, no una garantía de cambios de peso.'
      ] },
      { title: 'Reparto y limitaciones', paragraphs: [
        'El cálculo asigna 1,6 g de proteína por kilogramo para mantener, 2 para perder y 1,8 para ganar. Reserva un 25 % de las calorías para grasa y destina el resto a hidratos. Usa 4, 9 y 4 kcal por gramo respectivamente y redondea cada cantidad a intervalos de 5 g. Por ese redondeo, la suma expresada en calorías puede diferir ligeramente del objetivo mostrado.',
        'Se aplica un mínimo de 1.200 kcal para la opción mujer y de 1.500 para hombre, con un aviso cuando interviene. Es una regla de esta herramienta, no una cifra adecuada para todo el mundo. Si la proteína y la grasa superan las calorías disponibles se muestra un error en lugar de asignar hidratos negativos. El cálculo no es apto para embarazo, lactancia, menores o enfermedades metabólicas sin consultar a un profesional.'
      ] }
    ],
    questions: [
      { question: '¿Es una prescripción de dieta?', answer: 'No. La estimación no conoce tus antecedentes, preferencias, situación clínica ni necesidades individuales. Un profesional puede ayudarte a interpretarla y adaptar la alimentación.' },
      { question: '¿Qué actividad debo seleccionar?', answer: 'Elige la descripción que más se aproxime a tu actividad habitual, no solo a un entrenamiento aislado. Si tu rutina cambia, el resultado también cambia.' },
      { question: '¿Por qué no suman exactamente las calorías?', answer: 'Los gramos se presentan en múltiplos de cinco para facilitar su lectura. Ese redondeo puede desplazar ligeramente la energía calculada a partir de los macros.' },
      { question: '¿Qué significa el aviso de mínimo?', answer: 'Indica que el cálculo inicial quedó por debajo del suelo elegido para la herramienta. El mínimo no sustituye una valoración profesional ni garantiza que sea apropiado.' }
    ]
  },
  '1rm': {
    introduction: 'Estima una repetición máxima a partir de una serie ya realizada, sin necesidad de probar una carga máxima.',
    sections: [
      { title: 'Qué significa una repetición máxima', paragraphs: [
        'Una repetición máxima, o 1RM, es la carga que una persona podría mover una vez en un ejercicio concreto. Esta calculadora proporciona una estimación a partir del peso levantado y las repeticiones realizadas, no una medición de ese máximo. El resultado depende del movimiento, la técnica y las condiciones de la serie usada como referencia.',
        'Se calculan dos aproximaciones: Epley multiplica el peso por uno más las repeticiones divididas entre treinta; Brzycki multiplica el peso por 36 y lo divide entre 37 menos las repeticiones. La herramienta muestra ambas cifras y su media. Los porcentajes se calculan sobre la media sin redondear y se presentan en incrementos de medio kilogramo.'
      ] },
      { title: 'Cómo utilizar los porcentajes', paragraphs: [
        'La tabla permite comparar cargas relativas entre el 60 % y el 95 % de la estimación. No establece por sí misma cuántas series deberías hacer ni garantiza que puedas mover un peso determinado. El material disponible también influye: si no puedes montar el valor exacto, elige una carga que permita mantener el control en vez de forzar el número.',
        'Introduce una carga entre 1 y 500 kg y de 1 a 12 repeticiones completas. Con más de 10 repeticiones se muestra un aviso porque la estimación puede ser menos precisa. El cansancio, la amplitud del movimiento y el ejercicio elegido pueden cambiar la relación entre repeticiones y carga. Evita interpretar estas cifras como una invitación a realizar pruebas máximas.'
      ] }
    ],
    questions: [
      { question: '¿Necesito levantar el máximo para usarla?', answer: 'No. Puedes introducir una serie que ya hayas realizado con control. La herramienta estima el máximo a partir de esa información y no exige otra prueba.' },
      { question: '¿Por qué difieren las dos fórmulas?', answer: 'Epley y Brzycki usan relaciones matemáticas diferentes entre peso y repeticiones. Su media es otra referencia aproximada, no necesariamente el valor real.' },
      { question: '¿Puedo usar la cifra en otro ejercicio?', answer: 'Es mejor interpretar la estimación para el mismo movimiento y condiciones de la serie. Una cifra obtenida en un ejercicio no describe automáticamente otro.' },
      { question: '¿Qué hago si un porcentaje parece demasiado alto?', answer: 'Prioriza la técnica y reduce la carga si no puedes controlar el recorrido. Un profesional puede ayudarte a elegir una progresión adecuada a tu experiencia.' }
    ]
  },
  agua: {
    introduction: 'Calcula un intervalo orientativo de agua diaria según peso, tiempo de ejercicio y una opción de calor.',
    sections: [
      { title: 'Cómo se obtiene el rango', paragraphs: [
        'La herramienta utiliza como punto de partida entre 30 y 35 mililitros por kilogramo de peso. Añade 500 mililitros por cada hora de ejercicio introducida y, si seleccionas la opción de calor, otros 500 mililitros. Ambos extremos se convierten a litros y se muestran con una cifra decimal. El tiempo puede incluir fracciones de hora.',
        'El cálculo admite pesos de 30 a 300 kg y entre cero y 24 horas de ejercicio. Estos límites permiten validar la entrada; no implican que cualquier combinación sea adecuada ni que se recomienden sesiones de esa duración. El ajuste por calor es fijo y simplificado, sin datos de temperatura, humedad, intensidad o sudoración.'
      ] },
      { title: 'Interpretación y precauciones', paragraphs: [
        'El intervalo es una orientación general, no una pauta individual ni una cantidad que debas forzarte a beber. Las necesidades pueden variar según el entorno, la alimentación, la actividad y las circunstancias personales. No todos los líquidos o situaciones se describen con precisión mediante una única fórmula basada en el peso.',
        'Algunas condiciones médicas y tratamientos requieren indicaciones de hidratación diferentes, incluida la posibilidad de tener que limitar líquidos. Si tienes una pauta específica, síguela y consulta con un profesional antes de utilizar esta estimación. La página no mide pérdidas de líquidos ni diagnostica deshidratación. Tampoco sustituye indicaciones adaptadas para ejercicio prolongado o condiciones exigentes.'
      ] }
    ],
    questions: [
      { question: '¿Cómo introduzco media hora?', answer: 'Escribe 0,5 horas, o el separador decimal que admita tu navegador. La calculadora añade la parte proporcional del ajuste de ejercicio.' },
      { question: '¿El extremo superior es obligatorio?', answer: 'No. Los dos valores delimitan el rango de la fórmula simplificada. No son una prescripción ni indican que debas beber hasta alcanzar una cifra concreta.' },
      { question: '¿Qué cambia al marcar calor?', answer: 'Se añaden 500 ml a ambos extremos. Es un ajuste opcional fijo que no tiene en cuenta la temperatura o la humedad reales.' },
      { question: '¿Puedo usarla si tengo una restricción de líquidos?', answer: 'Una restricción o recomendación médica individual tiene prioridad sobre esta herramienta. Consulta con tu profesional sanitario antes de cambiar tu ingesta.' }
    ]
  }
};
