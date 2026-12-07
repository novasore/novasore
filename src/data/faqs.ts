import { quoteUrl } from '../config/site';

export interface Faq {
  question: string;
  answer: string;
  /** Enlace opcional: `text` debe aparecer tal cual en `answer`. Los
   *  enlaces externos (https:) se abren en una pestaña nueva. */
  link?: { text: string; href: string };
}

/**
 * Las 6 preguntas del inicio. El JSON-LD FAQPage de index.astro se genera
 * a partir de esta lista, así que siempre coinciden.
 */
export const faqs: readonly Faq[] = [
  {
    question: '¿Qué servicios ofrece Novasore?',
    answer:
      'Diseñamos y desarrollamos sitios web, landing pages y tiendas en línea; aplicaciones web y micro apps; automatizaciones y chatbots con IA para WhatsApp y tu web; y configuramos correo empresarial con tu dominio y el posicionamiento SEO de tu sitio. Te acompañamos desde la idea hasta la publicación.',
  },
  {
    question: '¿Cuánto tiempo toma completar un proyecto web?',
    answer:
      'Depende del tipo de proyecto. Un sitio web institucional puede tardar entre 3 y 5 semanas, mientras que una tienda en línea o un sistema a medida puede requerir entre 6 y 10 semanas. Todo se planifica según tus necesidades y objetivos.',
  },
  {
    question: '¿Cuánto cuesta y cómo pido una cotización?',
    answer:
      'El precio depende del alcance: número de páginas, funciones e integraciones. Escríbenos por WhatsApp y te enviamos una cotización detallada.',
    link: { text: 'Escríbenos por WhatsApp', href: quoteUrl },
  },
  {
    question: '¿Incluyen servicios de hosting o dominio?',
    answer:
      'Sí, podemos ayudarte con la contratación, configuración e integración del hosting y dominio de tu sitio. También ofrecemos recomendaciones según tu presupuesto y el nivel de tráfico que esperes recibir.',
  },
  {
    question: '¿Ofrecen soporte después del lanzamiento?',
    answer:
      'Sí. Contamos con planes de mantenimiento y soporte para que tu sitio se mantenga actualizado, seguro y con buen rendimiento a largo plazo.',
  },
  {
    question: '¿Qué necesito para empezar un proyecto con Novasore?',
    answer:
      'Solo necesitas tener clara la idea general de tu proyecto. Nosotros te guiamos paso a paso: desde la definición de objetivos y contenido hasta el diseño visual, desarrollo y publicación.',
  },
];
