/**
 * Datos centrales del estudio. Cambiar un dato aquí lo cambia en todo el sitio.
 *
 * Estado actual: conectados `email` (footer y JSON-LD), `whatsappUrl()` y
 * `quoteUrl` (botones de cotizar y de contacto). El resto de componentes,
 * `astro.config.mjs` y `robots.txt` se conectan en la etapa de rebranding.
 *
 * Ojo: `url` apunta a novasore.com.ec, que todavía no está registrado.
 * No usarlo como dominio canónico hasta registrarlo.
 */
export const site = {
  name: 'Novasore',
  url: 'https://novasore.com.ec',
  /**
   * Correo oficial (footer y JSON-LD).
   * TODO: confirmar; info@novasore.com.ec todavía no está activo.
   */
  email: 'info@novasore.com.ec',
  whatsapp: {
    /** Solo dígitos, con código de país (formato wa.me). */
    number: '593961141127',
    display: '+593 96 114 1127',
  },
  social: {
    facebook: 'https://www.facebook.com/novasore',
    instagram: 'https://www.instagram.com/novasore/',
    x: 'https://x.com/novasoreTech',
  },
  /**
   * Promoción de las cintas azules (DiscountBanner y MacbookSection). Se
   * muestra en mayúsculas y solo hasta `endDate` (incluido, hora de
   * Ecuador). Para una promoción nueva: cambiar los tres campos.
   */
  promo: {
    label: 'Descuento del 15%',
    until: 'hasta el 20 de noviembre',
    endDate: '2026-11-20',
  },
  location: {
    city: 'Ambato',
    region: 'Tungurahua',
    country: 'Ecuador',
  },
} as const;

/** Enlace a WhatsApp con un mensaje opcional prellenado. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Mensaje de los botones de cotizar y del botón "Contacto" del menú. */
export const quoteMessage = 'Hola, quiero cotizar un proyecto.';

/** WhatsApp con el mensaje de cotizar: lo usan todos los botones de cotizar. */
export const quoteUrl = whatsappUrl(quoteMessage);

/** Momento en que termina una promoción: fin del día `endDate` en Ecuador (UTC−5). */
export function promoEnd(endDate: string): Date {
  return new Date(`${endDate}T23:59:59-05:00`);
}

/** ¿La promoción sigue vigente? Sin fecha de fin, se considera desactivada. */
export function isPromoActive(endDate?: string, now = new Date()): boolean {
  return !!endDate && promoEnd(endDate) > now;
}
