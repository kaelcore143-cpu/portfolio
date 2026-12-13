/* Tipos del contenido del sitio.
   Cualquier campo obligatorio que falte hace fallar el build
   (TypeScript) en vez de dejar la página rota en producción. */

export interface Brand {
  name: string;
  symbol: string;
  registered: string;
  role: string;
  kicker: string;
  headline: string;
  headlineAccent: string;
  tagline: string;
  description: string;
  manifestoTitle: string;
  manifesto: string;
  principles: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Contact {
  whatsapp: string;
  whatsappText: string;
  instagram: string;
  /** Mensajes prellenados por origen */
  messages: {
    hero: string;
    services: string;
    faq: string;
    paquetes: string;
    contacto: string;
    instagram: string;
  };
}

export interface Commitment {
  value: string;
  label: string;
}

export interface Service {
  number: string;
  /** Clave de icono (ver src/components/Icon.tsx) */
  icon: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface Pack {
  id: string;
  number: string;
  name: string;
  /** Precio mostrado (aproximado), ej. "$350.000" */
  price: string;
  currency: string;
  /** Para JSON-LD: solo dígitos, ej. "350000" */
  priceValue: string;
  tagline: string;
  idealFor: string;
  features: string[];
  ctaLabel: string;
  waMessage: string;
  /** Paquete destacado ("Recomendado") en la página de paquetes. */
  featured?: boolean;
}

/** Fila de la tabla comparativa de paquetes.
    `values` va en el mismo orden que `packs`: true = incluido,
    false = no incluido, texto = valor concreto. */
export interface PackComparisonRow {
  label: string;
  values: (boolean | string)[];
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
  aspect: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}
