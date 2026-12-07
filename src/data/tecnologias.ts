/**
 * Tecnologías del carrusel de logos (TechLogos.astro, dentro de "Nuestra
 * misión"). Para agregar una: buscar su `slug` en https://simpleicons.org
 * (paquete `simple-icons`, se incrusta como SVG al compilar).
 *
 * `color` es el color del ícono en hover. Es el oficial de la marca salvo
 * en los que no se leen sobre el fondo claro (< 3:1): ahí va el mismo tono
 * oscurecido hasta ≥ 3:1 (anotado al lado).
 *
 * `wordmark`: el ícono de Simple Icons es el nombre escrito (.NET, Go);
 * junto al texto se leería dos veces, así que solo se muestra el nombre.
 */
export interface Tecnologia {
  name: string;
  slug: string;
  color: string;
  wordmark?: boolean;
}

export const tecnologias: readonly Tecnologia[] = [
  { name: 'Astro', slug: 'astro', color: '#BC52EE' },
  { name: 'React', slug: 'react', color: '#4294AB' }, // oficial #61DAFB
  { name: 'Vue', slug: 'vuedotjs', color: '#3F9A71' }, // oficial #4FC08D
  { name: 'Angular', slug: 'angular', color: '#0F0F11' },
  { name: 'Flutter', slug: 'flutter', color: '#02569B' },
  { name: '.NET', slug: 'dotnet', color: '#512BD4', wordmark: true },
  { name: 'Laravel', slug: 'laravel', color: '#FF2D20' },
  { name: 'Spring Boot', slug: 'springboot', color: '#5C9635' }, // oficial #6DB33F
  { name: 'Go', slug: 'go', color: '#0095BA', wordmark: true }, // oficial #00ADD8
  { name: 'Kubernetes', slug: 'kubernetes', color: '#326CE5' },
  { name: 'Docker', slug: 'docker', color: '#6172FF' },
  { name: 'Git', slug: 'git', color: '#F03C2E' },
  { name: 'Vercel', slug: 'vercel', color: '#000000' },
  { name: 'WordPress', slug: 'wordpress', color: '#21759B' },
  { name: 'Elementor', slug: 'elementor', color: '#92003B' },
];
