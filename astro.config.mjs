// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Única fuente de la URL del sitio: canonical, og:url, sitemap, robots.txt
  // y JSON-LD salen de aquí.
  // TODO: confirmar dominio final (por ahora, la URL activa en Vercel).
  site: 'https://inovasore.vercel.app',

  build: {
    // CSS en archivos con hash en /_astro/ (caché larga, ver vercel.json);
    // solo se incrustan en el HTML las hojas muy pequeñas.
    inlineStylesheets: 'auto',
  },

  // Astro 7 cambió el valor por defecto a 'jsx', que elimina espacios entre
  // texto y etiquetas en línea ("Porque Novasore <span>…"). true conserva
  // el comportamiento anterior.
  compressHTML: true,

  // /nuevo-inicio es una vista previa sin indexar
  integrations: [sitemap({ filter: (page) => !page.includes('/nuevo-inicio') })],
});