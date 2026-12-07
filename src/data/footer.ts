import { site, whatsappUrl, quoteUrl } from '../config/site';
import { studioServices } from './services';

/** WhatsApp del ícono de redes (mensaje general, no de cotizar). */
const whatsappLink = whatsappUrl('¡Hola! Me interesa conocer más sobre sus servicios.');

export const footerData = {
  description:
    'Estudio de desarrollo web en Ambato, Ecuador. Diseñamos sitios web, aplicaciones y automatizaciones que hacen crecer tu negocio.',
  socialLinks: [
    { label: 'Instagram', href: site.social.instagram, icon: 'instagram' },
    { label: 'Facebook', href: site.social.facebook, icon: 'facebook' },
    { label: 'X', href: site.social.x, icon: 'x' },
    { label: 'WhatsApp', href: whatsappLink, icon: 'whatsapp' },
  ],
  /** Anclas del inicio */
  navLinks: [
    { label: 'Inicio', href: '/' },
    { label: 'Servicios', href: '/#servicios' },
    { label: 'Proceso', href: '/#proceso' },
    { label: 'Proyectos', href: '/#proyectos' },
    { label: 'Nosotros', href: '/#nosotros' },
    { label: 'Preguntas frecuentes', href: '/#faq' },
  ],
  /** Los servicios del inicio, cada uno a su tarjeta */
  serviceLinks: studioServices.map((service) => ({
    label: service.title,
    href: `/#${service.id}`,
  })),
  contact: {
    whatsapp: { label: site.whatsapp.display, href: quoteUrl },
    email: site.email, // TODO: confirmar (ver site.ts)
    lines: ['Ambato, Ecuador', 'Atención remota en toda Latinoamérica'],
  },
} as const;
