/**
 * Tarjetas de "¿Por qué nosotros?". `icon` es una clave del mapa de íconos
 * de WhyUs.astro (trazos de línea, mismo estilo que los de Servicios).
 */
export const whyUsCards = [
  {
    icon: 'user',
    title: 'Trato directo',
    description: 'Hablas con quien diseña y desarrolla tu proyecto, sin intermediarios.',
  },
  {
    icon: 'sliders',
    title: 'Soluciones a tu medida',
    description: 'Partimos de lo que necesita tu negocio, no de una plantilla.',
  },
  {
    icon: 'cpu',
    title: 'Tecnología actual',
    description: 'Sitios rápidos, seguros y fáciles de mantener.',
  },
  {
    icon: 'clock',
    title: 'Plazos claros',
    description: 'Desde el inicio sabes cuánto tarda tu proyecto y en qué etapa está.',
  },
  {
    icon: 'monitor',
    title: 'Funciona en cualquier pantalla',
    description: 'Tu sitio se ve y funciona bien en celulares, tablets y computadoras.',
  },
  {
    icon: 'messages',
    title: 'Comunicación transparente',
    description: 'Te mantenemos al tanto en cada etapa del proyecto.',
  },
] as const;
