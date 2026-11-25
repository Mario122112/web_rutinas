export const LEGAL_PAGES = [
  {
    slug: 'sobre-nosotros', title: 'Sobre nosotros',
    description: 'Conoce el propósito de esta web de entrenamiento, cómo se elaboran sus contenidos y sus límites como información orientativa.'
  },
  {
    slug: 'contacto', title: 'Contacto',
    description: 'Encuentra la dirección de contacto de la web y consulta qué tipo de cuestiones puedes plantear sobre sus contenidos y funcionamiento.'
  },
  {
    slug: 'aviso-legal', title: 'Aviso legal',
    description: 'Consulta los datos del titular de esta web, las condiciones de uso de los contenidos y los límites de responsabilidad aplicables.'
  },
  {
    slug: 'politica-privacidad', title: 'Política de privacidad',
    description: 'Consulta qué datos se tratan al contactar con la web, sus finalidades, conservación, posibles destinatarios y derechos de privacidad.'
  },
  {
    slug: 'politica-cookies', title: 'Política de cookies',
    description: 'Conoce el almacenamiento local de rutinas, las posibles tecnologías publicitarias y cómo gestionar las preferencias y borrar los datos.'
  }
] as const;

export type LegalSlug = typeof LEGAL_PAGES[number]['slug'];
