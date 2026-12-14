import type { ImageMetadata } from 'astro';
import imgSore from '../assets/works/sistema-facturacion-electronica-ecuador-sore.webp';
import imgMigo from '../assets/works/pagina-web-landing-page-migo-comercial.webp';
import imgSelltrade from '../assets/works/sistemas-empresariales-a-medida-ecuador.webp';
import imgPanel from '../assets/works/automatizacion-ia-empresas-ambato.webp';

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
 * Proyectos reales, en el orden en que se muestran en Projects.astro
 * (inicio). Genius Video, Pitágoras, Proveedores de iPhone y EMNENS se
 * retiraron junto con sus capturas (dic. 2026).
 *
 * Imágenes: exportar a 2880×1620 px (16:9), WebP calidad ~80.
 */
export const projects: readonly Project[] = [
  {
    title: 'Sore',
    featured: true,
    category: 'Sistema de facturación',
    description:
      'Plataforma para emitir comprobantes electrónicos y llevar clientes, productos y ventas desde un solo panel, pensada para la gestión diaria de pequeños negocios en Ecuador.',
    chips: ['Aplicación web', 'Facturación electrónica', 'Panel de ventas'],
    image: imgSore,
    imageAlt: 'Página de inicio de Sore, sistema de facturación electrónica en Ecuador, con su logotipo en 3D',
    url: '', // TODO: URL real del proyecto (sin URL, la tarjeta no enlaza)
  },
  {
    title: 'Migo Comercial',
    featured: true,
    category: 'Landing page',
    description:
      'Landing page de un sistema de facturación e inventario en la nube para ferreterías, farmacias y panaderías, pensada para que los negocios soliciten una demo.',
    chips: ['Landing page', 'Solicitud de demos', 'Diseño a medida'],
    image: imgMigo,
    imageAlt: 'Landing page de Migo Comercial, sistema de facturación e inventario en la nube, con el botón para solicitar una demo',
    url: '', // TODO
  },
  {
    title: 'Selltrade',
    featured: true,
    category: 'Landing page',
    description:
      'Landing page para un servicio de bots de trading: explica las alertas de entrada y salida y el seguimiento del mercado, y lleva a los interesados a empezar a operar.',
    chips: ['Landing page', 'Diseño a medida', 'Captación de clientes'],
    image: imgSelltrade,
    imageAlt: 'Landing page de Selltrade, bot de trading, con su panel de operaciones en una tablet y un celular',
    url: '', // TODO
  },
  {
    title: 'Sistema administrativo a medida',
    featured: true,
    category: 'Sistema empresarial',
    description:
      'Sistema para administrar clientes, ventas, proformas, cobros y renovaciones de servicios, con reportes de ingresos y avisos de vencimientos para no perder dominios.',
    chips: ['Sistema a medida', 'Facturación y cobros', 'Reportes'],
    image: imgPanel,
    imageAlt: 'Panel de un sistema administrativo a medida hecho por Novasore, con ingresos del mes, cobros de la semana y facturas autorizadas',
    url: '', // TODO
  },
];
