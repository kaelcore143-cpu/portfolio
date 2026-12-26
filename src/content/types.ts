import type { MascotPose } from "@/components/mascot/k01-data";

export type { MascotPose };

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
  /** Ilustración decorativa para la tarjeta ancha de /servicios/ (solo PC):
      una imagen de public/ y la pose de la mascota que la acompaña. */
  art?: { image: string; w: number; h: number; pose: MascotPose };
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
  /** 2–3 puntos clave que se muestran en la tarjeta de la home. */
  highlights: string[];
  ctaLabel: string;
  waMessage: string;
  /** Paquete destacado ("Recomendado") en la página de paquetes. */
  featured?: boolean;
  /** Nivel de poder (1 a 4): ordena los paquetes y llena el medidor. */
  level: 1 | 2 | 3 | 4;
  /** Sitio de ejemplo en public/ejemplos/<id>/ (negocio ficticio). */
  example: {
    name: string;
    intro: string;
    /** Cosas que el visitante puede probar dentro del ejemplo. */
    tryIt: string[];
  };
  /** Pose de la mascota K-01 que representa el paquete. */
  pose: MascotPose;
  /** Ilustración del personaje del paquete (en public/). Si falta,
      la página del paquete muestra un espacio reservado. */
  character?: { src: string; alt: string };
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
