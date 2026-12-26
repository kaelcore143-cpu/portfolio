import type { Pack, PackComparisonRow } from "./types";

/* Los precios son VALORES INICIALES APROXIMADOS en COP.
   Escalan según complejidad (secciones, idiomas, integraciones…).
   Para cambiar un precio: edita aquí (price + priceValue) y ya. */

export const packs: Pack[] = [
  {
    id: "emprendedor",
    number: "01",
    name: "Emprendedor",
    price: "$350.000",
    currency: "COP",
    priceValue: "350000",
    tagline: "Landing page básica lista para cotizar.",
    idealFor: "Empezar a vender por WhatsApp",
    features: [
      "1 página (landing única)",
      "Diseño a medida y responsive",
      "SEO on-page básico",
      "Botón de WhatsApp",
      "Dominio el primer año + hosting",
      "2 rondas de ajustes",
    ],
    level: 1,
    example: {
      name: "Dulce Nube",
      intro: "Una pastelería por encargo. Todo en una sola página: qué vende, cómo pedir y un botón directo a WhatsApp.",
      tryIt: ["Baja por la página completa", "Toca “Encargar mi torta”"],
    },
    pose: "nivel1",
    highlights: ["1 página (landing única)", "SEO on-page básico", "Botón de WhatsApp"],
    ctaLabel: "Quiero Emprendedor",
    waMessage: "Hola, me interesa el paquete Emprendedor. ¿Me pasas detalles, plazo y precio final?",
  },
  {
    id: "impulso",
    number: "02",
    name: "Impulso",
    price: "$500.000",
    currency: "COP",
    priceValue: "500000",
    tagline: "Landing conectada con todas tus redes.",
    idealFor: "Negocio activo en redes sociales",
    features: [
      "Todo lo de Emprendedor",
      "Enlaces a todas tus redes sociales",
      "Sección de testimonios o galería",
      "Botón de WhatsApp",
      "Dominio el primer año + hosting",
      "2 rondas de ajustes",
    ],
    level: 2,
    example: {
      name: "Filo Norte",
      intro: "Una barbería activa en redes. Suma la galería de trabajos y los enlaces a todas sus cuentas.",
      tryIt: ["Mira la galería de cortes", "Toca los botones de redes"],
    },
    pose: "nivel2",
    highlights: ["Todo lo de Emprendedor", "Enlaces a todas tus redes", "Testimonios o galería"],
    ctaLabel: "Quiero Impulso",
    featured: true,
    waMessage: "Hola, me interesa el paquete Impulso. ¿Me pasas detalles, plazo y precio final?",
  },
  {
    id: "catalogo",
    number: "03",
    name: "Catálogo",
    price: "$850.000",
    currency: "COP",
    priceValue: "850000",
    tagline: "Catálogo digital con categorías y pedidos.",
    idealFor: "Mostrar productos y tomar pedidos",
    features: [
      "Catálogo con categorías",
      "Búsqueda simple",
      "Acceso por QR",
      "Pedidos por WhatsApp",
      "Dominio el primer año + hosting",
      "2 rondas de ajustes",
    ],
    level: 3,
    example: {
      name: "Vivero Raíz",
      intro: "Una tienda de plantas. El cliente busca, filtra, arma su pedido y lo envía por WhatsApp.",
      tryIt: ["Busca “cactus”", "Filtra por categoría", "Agrega plantas al pedido"],
    },
    pose: "nivel3",
    highlights: ["Catálogo con categorías", "Búsqueda simple y acceso por QR", "Pedidos por WhatsApp"],
    ctaLabel: "Quiero Catálogo",
    waMessage: "Hola, me interesa el paquete Catálogo. ¿Me pasas detalles, plazo y precio final?",
  },
  {
    id: "web-completa",
    number: "04",
    name: "Web Completa",
    price: "$1.200.000",
    currency: "COP",
    priceValue: "1200000",
    tagline: "Sitio de 3 a 5 páginas con varias secciones.",
    idealFor: "Empresa que necesita presencia completa",
    features: [
      "3 a 5 páginas",
      "Arquitectura de contenidos",
      "Varias secciones a medida",
      "Formulario o WhatsApp",
      "Dominio el primer año + hosting",
      "2 rondas de ajustes",
    ],
    level: 4,
    example: {
      name: "Altiplano",
      intro: "Un estudio de arquitectura con cinco páginas propias y formulario de contacto.",
      tryIt: ["Navega por el menú", "Entra a Proyectos", "Llena el formulario en Contacto"],
    },
    pose: "nivel4",
    highlights: ["3 a 5 páginas", "Arquitectura de contenidos", "Formulario o WhatsApp"],
    ctaLabel: "Quiero Web Completa",
    waMessage: "Hola, me interesa el paquete Web Completa. ¿Me pasas detalles, plazo y precio final?",
  },
];

/** Lo que incluyen todos los paquetes (franja bajo las tarjetas). */
export const packIncludesAll = [
  "Dominio el primer año",
  "Hosting",
  "Diseño responsive",
  "2 rondas de ajustes",
];

export function getPack(id: string): Pack | undefined {
  return packs.find((p) => p.id === id);
}

/** Nota de escalado mostrada bajo la tabla comparativa. */
export const priceNote =
  "Precios aproximados en COP. El valor final aumenta con la complejidad: secciones o páginas adicionales, segundo idioma, tienda en línea, integraciones (pagos, reservas) y textos o fotos profesionales.";

/* Tabla comparativa de /paquetes/. Columnas en el orden de `packs`:
   Emprendedor · Impulso · Catálogo · Web Completa.
   REVISAR: las filas marcadas con "(supuesto)" no están escritas
   explícitamente en las features de cada paquete; se asumió que los
   paquetes superiores incluyen lo de los inferiores. Ajusta si no es así. */
export const comparisonRows: PackComparisonRow[] = [
  { label: "Páginas", values: ["1 landing", "1 landing", "Catálogo", "3 a 5"] },
  { label: "Diseño a medida y responsive", values: [true, true, true, true] },
  { label: "SEO on-page básico", values: [true, true, true, true] },
  { label: "Botón de WhatsApp", values: [true, true, true, true] },
  { label: "Dominio el primer año + hosting", values: [true, true, true, true] },
  { label: "2 rondas de ajustes", values: [true, true, true, true] },
  // (supuesto) Catálogo y Web Completa también enlazan las redes
  { label: "Enlaces a todas tus redes", values: [false, true, true, true] },
  // (supuesto) Web Completa lo cubre con "varias secciones a medida"
  { label: "Testimonios o galería", values: [false, true, false, true] },
  { label: "Catálogo con categorías y búsqueda", values: [false, false, true, false] },
  { label: "Pedidos por WhatsApp y acceso por QR", values: [false, false, true, false] },
  { label: "Arquitectura de contenidos", values: [false, false, false, true] },
  { label: "Formulario de contacto", values: [false, false, false, true] },
];
