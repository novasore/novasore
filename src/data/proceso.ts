/** Pasos de la sección "Nuestro proceso" (componente Process.astro). */
export interface ProcessStep {
  /** Etiqueta corta de la etapa (píldora) */
  tag: string;
  title: string;
  description: string;
  /** Nota breve a la derecha (máx. 2 líneas) */
  note: string;
}

export const processSteps: ProcessStep[] = [
  {
    tag: "Descubrimiento",
    title: "Entendemos tu negocio",
    description:
      "Conversamos sobre tu negocio, tus clientes y lo que quieres lograr. Definimos juntos qué necesitas, sin tecnicismos ni compromisos.",
    note: "Objetivos claros",
  },
  {
    tag: "Propuesta",
    title: "Propuesta y planificación",
    description:
      "Recibes por escrito lo que vamos a construir, en cuánto tiempo y a qué costo. Sin letra pequeña ni sorpresas a mitad del camino.",
    note: "Alcance y plazos definidos",
  },
  {
    tag: "Diseño",
    title: "Diseño a tu medida",
    description:
      "Creamos la propuesta visual y la revisamos contigo antes de programar, para que veas cómo quedará tu proyecto desde el inicio.",
    note: "Revisiones incluidas",
  },
  {
    tag: "Desarrollo",
    title: "Desarrollo y pruebas",
    description:
      "Construimos tu proyecto con tecnología moderna y lo probamos en celulares, tablets y computadoras. Ves los avances cada semana.",
    note: "Avances semanales",
  },
  {
    tag: "Lanzamiento",
    title: "Lanzamiento y acompañamiento",
    description:
      "Publicamos tu proyecto, configuramos tu dominio y tus correos, y seguimos a tu lado después de la entrega con soporte técnico.",
    note: "Soporte continuo",
  },
];
