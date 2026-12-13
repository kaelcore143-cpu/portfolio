import type { Project } from "./types";

/* Las capturas viven en public/captures/ en WebP de 1280×800.
   Al reemplazar una imagen: conserva el nombre y sube el sufijo
   `?v=` aquí (único lugar donde se referencian) para invalidar la caché. */

export const projects: Project[] = [
  {
    slug: "salupi-crochet",
    number: "01",
    title: "Salupi Crochet",
    description:
      "Catálogo digital de tejidos y amigurumis hechos a mano, con categorías y pedidos por WhatsApp.",
    image: "captures/salupi-crochet.webp?v=20261130d",
    alt: "Captura real de la portada del sitio Salupi Crochet",
    tags: ["Catálogo", "Artesanía", "WhatsApp"],
    link: "https://salupicrochet.com",
    linkLabel: "Ver sitio",
    aspect: "16/10",
  },
  {
    slug: "car-films",
    number: "02",
    title: "Car Films",
    description:
      "Landing page para estética vehicular. Servicios, galería de trabajos y contacto por WhatsApp.",
    image: "captures/carfilms.webp",
    alt: "Captura real de la portada del sitio Car Films",
    tags: ["Landing Page", "Autos", "Responsive"],
    link: "https://steticavehicularcarfilms.com",
    linkLabel: "Ver sitio",
    aspect: "16/10",
  },
  {
    slug: "cafe-nova",
    number: "03",
    title: "Café Nōva",
    description:
      "Sitio para cafetería artesanal: café de especialidad, postres, menú, galería y contacto.",
    image: "captures/cafe-nova.webp",
    alt: "Captura real de la portada del sitio Café Nōva",
    tags: ["Sitio web", "Cafetería", "Responsive"],
    link: "https://kaelcore143-cpu.github.io/Caf-N-va/",
    linkLabel: "Ver sitio",
    aspect: "16/10",
  },
  {
    slug: "polarlux-detailing",
    number: "04",
    title: "Polarlux Detailing",
    description:
      "Landing page para detailing vehicular en Medellín: polarizado nanocerámico, PPF y detailing, con precios y cotización por WhatsApp.",
    image: "captures/polarlux-detailing.webp?v=20261130d",
    alt: "Captura real de la portada del sitio Polarlux Detailing",
    tags: ["Landing Page", "Automotriz", "WhatsApp"],
    link: "https://kaelcore143-cpu.github.io/POLARLUX_DETAILING/",
    linkLabel: "Ver sitio",
    aspect: "16/10",
  },
  {
    slug: "polarisound",
    number: "05",
    title: "Polarisound",
    description:
      "Landing page para polarizado nanocerámico de autos y hogares en Medellín, con servicios, precios y cotización por WhatsApp.",
    image: "captures/polarisound.webp?v=20261130d",
    alt: "Captura real de la portada del sitio Polarisound",
    tags: ["Landing Page", "Autos y hogares", "WhatsApp"],
    link: "https://kaelcore143-cpu.github.io/Polarisound/",
    linkLabel: "Ver sitio",
    aspect: "16/10",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
