import type { ImageMetadata } from 'astro';
import imgGeniusVideo from '../assets/works/paginas-web-ambato.webp';
import imgPitagoras from '../assets/works/pitagoras-preuniversitario.webp';
import imgIphone from '../assets/works/automatizacion-ambato.webp';
import imgMigo from '../assets/works/Migo Comercial.webp';
import imgEmnens from '../assets/works/diseño-grafico-ambato.webp';
import imgSore from '../assets/works/sore-sistema-facturacion.webp';

export interface Project {
  title: string;
  category: string;
  description: string;
  /** Servicios aplicados (chips de la tarjeta). */
  chips: readonly string[];
  image: ImageMetadata;
  imageAlt: string;
  /**
   * Sitio publicado del proyecto; "Ver proyecto" lo abre en otra pestaña.
   * Vacío: la tarjeta se muestra sin enlace ni pastilla "Ver proyecto".
   */
  url?: string;
  /** Se muestra en la portada (destacar 3). */
  featured?: boolean;
  /** Mini caso de estudio: cada campo se muestra solo si tiene contenido. */
  reto?: string;
  solucion?: string;
  resultado?: string;
}

/**
 * Proyectos reales. Los datos se muestran en Projects.astro (inicio). "NovaCommerce Studio" se retiró: su imagen era una copia
 * de la de Genius Video y no hay captura propia.
 *
 * Imágenes: exportar a 2880×1620 px (16:9), WebP calidad ~80.
 */
export const projects: readonly Project[] = [
  {
    title: 'Sore',
    featured: true, // TODO: elegir los 3 proyectos destacados
    category: 'Sistema de facturación',
    description:
      'Plataforma para emitir comprobantes electrónicos y llevar clientes, productos y ventas desde un solo panel, pensada para la gestión diaria de pequeños negocios.',
    chips: ['Aplicación web', 'Facturación electrónica', 'Panel de ventas'],
    image: imgSore,
    imageAlt: 'Página de inicio de Sore, sistema de facturación, con su logotipo en 3D y el panel de facturación',
    url: '', // TODO: URL real del proyecto (sin URL, la tarjeta no enlaza)
    reto: '', // TODO
    solucion: '', // TODO
    resultado: '', // TODO
  },
  {
    title: 'Genius Video',
    category: 'Landing page',
    description:
      'Landing page para un curso de creación de video móvil, optimizada para captar leads y acelerar la conversión con mensajes claros y pruebas sociales.',
    chips: ['Landing page', 'Captación de leads', 'Diseño a medida'],
    image: imgGeniusVideo,
    imageAlt: 'Landing page de Genius Video con el instructor del curso de video móvil',
    url: '', // TODO: URL real del proyecto (sin URL, la tarjeta no enlaza)
    reto: '', // TODO
    solucion: '', // TODO
    resultado: '', // TODO
  },
  {
    title: 'Pitágoras Preuniversitario',
    featured: true, // TODO: elegir los 3 proyectos destacados
    category: 'Sitio web',
    description:
      'Portal institucional que refuerza la autoridad académica del centro y guía a los estudiantes hacia los formularios de inscripción en pocos clics.',
    chips: ['Sitio institucional', 'Formularios de inscripción', 'SEO'],
    image: imgPitagoras,
    imageAlt: 'Página de inicio de Pitágoras Preuniversitario con estudiantes en clase',
    url: '', // TODO: URL real del proyecto (sin URL, la tarjeta no enlaza)
    reto: '', // TODO
    solucion: '', // TODO
    resultado: '', // TODO
  },
  {
    // TODO: Aclarar nombre/descripción: el título no coincide con 'programa para emprendedores'.
    title: 'Proveedores de iPhone',
    category: 'Landing page',
    description:
      'Página de captura enfocada en emprendedores, con storytelling y secciones comparativas para explicar el valor del programa y cerrar ventas.',
    chips: ['Landing page', 'Storytelling', 'Embudo de ventas'],
    image: imgIphone,
    imageAlt: 'Landing page de Proveedores de iPhone con el mentor del programa',
    url: '', // TODO: URL real del proyecto (sin URL, la tarjeta no enlaza)
    reto: '', // TODO
    solucion: '', // TODO
    resultado: '', // TODO
  },
  {
    title: 'Migo Comercial',
    featured: true, // TODO: elegir los 3 proyectos destacados
    category: 'Landing page',
    description:
      'Landing page de un sistema de facturación e inventario en la nube para ferreterías, farmacias y panaderías, pensada para que los negocios soliciten una demo.',
    chips: ['Landing page', 'Solicitud de demos', 'Diseño a medida'],
    image: imgMigo,
    imageAlt: 'Página de inicio de Migo, sistema de facturación e inventario en la nube, con el botón para solicitar una demo',
    url: '', // TODO: URL real del proyecto (sin URL, la tarjeta no enlaza)
    reto: '', // TODO
    solucion: '', // TODO
    resultado: '', // TODO
  },
  {
    title: 'EMNENS Centro Académico',
    category: 'Sitio web',
    description:
      'Sitio informativo que comunica la propuesta educativa del centro, incluye formularios segmentados por programas y agenda de admisiones.',
    chips: ['Sitio institucional', 'Formularios por programa', 'Admisiones'],
    image: imgEmnens,
    imageAlt: 'Página de inicio de EMNENS Centro Académico con una estudiante',
    url: '', // TODO: URL real del proyecto (sin URL, la tarjeta no enlaza)
    reto: '', // TODO
    solucion: '', // TODO
    resultado: '', // TODO
  },
];
