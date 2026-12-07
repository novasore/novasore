export const mainServices = [
  {
    title: 'Diseño web & experiencia de usuario (UI/UX)',
    summary:
      'Creamos sitios web visualmente cautivadores y centrados en la experiencia del usuario. Cada interacción refleja tu marca y genera conexión con tu audiencia.',
    bullets: [
      'Diseño visual personalizado.',
      'Interfaz moderna y funcional (UI).',
      'Experiencias optimizadas para móviles (UX).',
      'Prototipos y wireframes interactivos.',
    ],
  },
  {
    title: 'Desarrollo web & sistemas digitales',
    summary:
      'Construimos soluciones web sólidas, rápidas y seguras: desde páginas corporativas hasta plataformas personalizadas orientadas al rendimiento.',
    bullets: [
      'Sitios autoadministrables (CMS).',
      'Integración con API, bases de datos y servicios externos.',
      'Seguridad, mantenimiento y soporte continuo.',
      'Optimización para rendimiento y SEO técnico.',
    ],
  },
  {
    title: 'Automatizaciones y chatbots con IA',
    summary:
      'Automatizamos las tareas repetitivas de tu negocio y creamos asistentes que atienden a tus clientes 24/7 en WhatsApp y en tu web.',
    bullets: [
      'Chatbots para WhatsApp.',
      'Asistentes con IA.',
      'Flujos de trabajo automáticos.',
      'Integración entre herramientas.',
    ],
  },
] as const;

export const featuredServices = [
  {
    title: 'Diseño y Desarrollo de Páginas Web',
    description:
      'Creamos sitios rápidos y modernos, listos para escalar tu negocio.',
    icon: 'language',
    link: '/paginas-web-ambato',
  },
  {
    title: 'Diseño y Desarrollo de Tiendas en Línea',
    description:
      'Tiendas completas con sistemas de pago y gestión de inventario.',
    icon: 'storefront',
    link: '/servicios',
  },
  {
    title: 'Automatización & IA',
    description:
      'Soluciones de automatización para optimizar tus ventas 24/7.',
    icon: 'psychology',
    link: '/servicios',
  },
  {
    title: 'Correo Empresarial y SEO',
    description:
      'Correos con el nombre de tu marca y un sitio optimizado para que tus clientes te encuentren en Google.',
    icon: 'trending_up',
    link: '/servicios',
  },
] as const;

/* ------------------------------------------------------------------------ */
/* Servicios del estudio: fuente única para la sección de servicios del     */
/* inicio (ServicesScroll.astro), el dropdown del header y el formulario    */
/* de contacto. `featuredServices` de arriba solo lo usa Services.astro     */
/* (/servicios) y se elimina cuando se rediseñe esa página.                 */
/* ------------------------------------------------------------------------ */

/** Ícono lineal (Lucide) de la tarjeta; ver ServicesScroll.astro. */
export type StudioServiceIcon = 'monitor' | 'dashboard' | 'bot' | 'search' | 'headset';

export interface StudioService {
  /** Ancla de la tarjeta en el inicio (/#id). */
  id: string;
  title: string;
  description: string;
  chips: readonly string[];
  icon: StudioServiceIcon;
  /** Color sólido del cuadrado del ícono (familia de la marca). */
  color: string;
  /** Datos del dropdown "Servicios" del header. */
  menu: {
    description: string;
    /** Nombre del ícono (ver components/ui/icons.ts). */
    icon: string;
  };
}

export const studioServices: readonly StudioService[] = [
  {
    id: 'sitios-web',
    title: 'Sitios web y tiendas en línea',
    description:
      'Sitios corporativos, landing pages y tiendas en línea diseñados a tu medida. Rápidos, adaptables a cualquier pantalla y pensados para convertir visitas en clientes.',
    chips: ['Diseño a medida', 'Landing pages', 'E-commerce', 'Alta velocidad'],
    icon: 'monitor',
    color: '#1B56FD',
    menu: {
      description: 'Sitios, landing pages y tiendas rápidas, hechas a medida.',
      icon: 'language',
    },
  },
  {
    id: 'aplicaciones-web',
    title: 'Aplicaciones web y micro apps',
    description:
      'Sistemas internos, paneles de administración y apps que resuelven un problema concreto de tu negocio, sin pagar por software que no necesitas.',
    chips: ['Micro apps', 'Paneles administrativos', 'Apps web (PWA)', 'Integración con APIs'],
    icon: 'dashboard',
    color: '#24bcfd',
    menu: {
      description: 'Sistemas internos y herramientas hechas para tu negocio.',
      icon: 'widgets',
    },
  },
  {
    id: 'automatizaciones-chatbots',
    title: 'Automatizaciones y chatbots con IA',
    description:
      'Asistentes que atienden a tus clientes 24/7 en WhatsApp y en tu web, y flujos que hacen solas las tareas repetitivas. Respuestas al instante y menos trabajo manual.',
    chips: ['Chatbots para WhatsApp', 'Asistentes con IA', 'Flujos automáticos', 'Integraciones'],
    icon: 'bot',
    color: '#133DB4',
    menu: {
      description: 'Procesos que se hacen solos y asistentes que atienden 24/7.',
      icon: 'smart_toy',
    },
  },
  {
    id: 'seo',
    title: 'SEO y presencia en Google',
    description:
      'Optimizamos tu sitio y tu perfil de empresa para que te encuentren cuando buscan lo que ofreces, empezando por tu ciudad.',
    chips: ['SEO local', 'SEO técnico', 'Google Business Profile', 'Analítica'],
    icon: 'search',
    color: '#3B82F6',
    menu: {
      description: 'Que te encuentren en Google, empezando por tu ciudad.',
      icon: 'trending_up',
    },
  },
  {
    id: 'soporte-tecnico',
    title: 'Soporte técnico virtual',
    description:
      'Nos encargamos de la parte técnica para que tú te enfoques en tu negocio: correos con tu dominio, dominios y hosting, publicación de proyectos y mantenimiento, todo de forma remota.',
    chips: ['Correos con tu dominio', 'Dominios y DNS', 'Hosting y despliegue', 'Mantenimiento'],
    icon: 'headset',
    color: '#0EA5E9',
    menu: {
      description: 'Correos, dominios, hosting y mantenimiento, de forma remota.',
      icon: 'support_agent',
    },
  },
];
