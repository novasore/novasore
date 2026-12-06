import { projects } from './projects';

/*
 * Carrusel del hero: una imagen por proyecto, sin repetir (sale de
 * data/projects.ts). Para el bucle continuo el script del carrusel
 * duplica la tira completa solo si no alcanza a llenar la pantalla.
 */
export const heroContent = {
  title: "Páginas web, tiendas en línea y chatbots que trabajan por tu negocio",
  tagline: "Estudio de desarrollo web en Ambato",
  subtitle: "Diseñamos y desarrollamos sitios, aplicaciones y automatizaciones a la medida de lo que tu negocio necesita.",
  works: projects.map((project) => ({ src: project.image, alt: project.imageAlt })),
} as const;

export type HeroContent = typeof heroContent;
