/* ------------------------------------------------------------------------ */
/* Servicios del estudio: fuente única para la sección de servicios del     */
/* inicio (ServicesScroll.astro), el dropdown del header y el footer.       */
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
    /** Nombre corto para el menú. */
    title: string;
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
      title: 'Sitios web',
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
      title: 'Aplicaciones web',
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
      title: 'Chatbots con IA',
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
      title: 'SEO',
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
      title: 'Soporte técnico',
      icon: 'support_agent',
    },
  },
];
