import type { Pack } from "./types";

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
    ctaLabel: "Quiero Impulso",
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
    ctaLabel: "Quiero Web Completa",
    waMessage: "Hola, me interesa el paquete Web Completa. ¿Me pasas detalles, plazo y precio final?",
  },
];

/** Nota de escalado mostrada bajo la tabla comparativa. */
export const priceNote =
  "Precios aproximados en COP. El valor final aumenta con la complejidad: secciones o páginas adicionales, segundo idioma, tienda en línea, integraciones (pagos, reservas) y textos o fotos profesionales.";
