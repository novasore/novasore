import type { ImageMetadata } from 'astro';
import photoChristian from '../assets/testimonios/christian-davila.png';
import photoDavid from '../assets/testimonios/david-mayorga.png';
import photoRoberto from '../assets/testimonios/roberto-silva.png';
import photoLinMan from '../assets/testimonios/Lin-Man.webp';

export interface Testimonial {
  quote: string;
  name: string;
  /** Cargo y empresa (p. ej. "Director, Pitágoras Preuniversitario").
   *  Vacío: no se muestra. */
  role: string;
  /** Foto real del cliente (src/assets/). Sin foto: avatar con sus iniciales. */
  photo?: ImageMetadata;
}

/*
 * TODO: confirmar que cada testimonio es real (texto aprobado por el
 * cliente), completar cargo/empresa y agregar su foto (mientras tanto se
 * muestran sus iniciales). Se retiró uno que citaba "ventas +150% en 3
 * meses" sin respaldo.
 */
export const testimonials: readonly Testimonial[] = [
  {
    quote:
      'Buscaba quien me ayude con la página web de mi preuniversitario y el equipo de Novasore me ayudó. Estoy muy feliz con mi sitio web.',
    name: 'Christian Dávila',
    role: 'Director, Pitágoras Preuniversitario',
    photo: photoChristian,
  },
  {
    quote:
      'Gracias al sistema de chatbots que Novasore instaló, mi negocio ahora atiende clientes las 24 horas sin que yo tenga que estar presente.',
    name: 'David Mayorga',
    role: 'Director, Emnens Preuniversitario',
    photo: photoDavid,
  },
  {
    quote:
      'Increíble trabajo con nuestra tienda online. El diseño es moderno y la velocidad de carga es impresionante. Muy recomendados.',
    name: 'Roberto Silva',
    role: '', // TODO: cargo y empresa
    photo: photoRoberto,
  },
  {
    quote:
      '¡Excelente servicio! Jefferson es muy atento y eficiente; el proceso fue fluido y fácil de entender, y responden rápido a cualquier requerimiento.',
    name: 'Lin Man Xum',
    role: 'Gerente General, ELMTZ GROUP',
    photo: photoLinMan,
  },
];

/**
 * Franja de métricas bajo los testimonios. Solo se muestran las que tienen
 * `value`; si ninguna lo tiene, la franja no aparece.
 */
export const metrics: readonly { value: string; label: string }[] = [
  { value: '', label: 'proyectos entregados' }, // TODO: p. ej. '+20'
  { value: '', label: 'años de experiencia' }, // TODO: p. ej. '5'
  { value: '', label: 'tiempo de respuesta' }, // TODO: confirmar, p. ej. '< 24 h'
];
