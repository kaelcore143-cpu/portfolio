import type { Service } from "./types";

export const services: Service[] = [
  {
    number: "01",
    icon: "fa-code",
    title: "Landing Pages",
    description:
      "Una página enfocada en explicar tu servicio y convertir visitas en cotizaciones por WhatsApp.",
    deliverables: [
      "Diseño personalizado",
      "100% responsive",
      "Formulario o WhatsApp",
      "SEO on-page básico",
      "2 rondas de ajustes",
    ],
    art: { image: "assets/servicios/landing.svg", w: 424, h: 292, pose: "celular" },
  },
  {
    number: "02",
    icon: "fa-window-maximize",
    title: "Web Profesional",
    description:
      "Sitio de 3 a 5 páginas para negocios que necesitan explicar servicios, portafolio y contacto.",
    deliverables: [
      "Arquitectura de contenidos",
      "Diseño a medida",
      "Desarrollo responsive",
      "Optimización técnica",
      "Publicación asistida",
    ],
    art: { image: "assets/servicios/web-profesional.svg", w: 424, h: 292, pose: "laptop" },
  },
  {
    number: "03",
    icon: "fa-pen-ruler",
    title: "Diseño UI/UX",
    description:
      "Interfaces claras para productos digitales y juegos, con foco en que cada pantalla tenga un propósito.",
    deliverables: ["Flujos y wireframes", "Pantallas de alta fidelidad", "Guía de color y tipografía"],
    art: { image: "assets/servicios/diseno-ui.svg", w: 424, h: 292, pose: "lapiz" },
  },
  {
    number: "04",
    icon: "fa-gauge-high",
    title: "SEO y Rendimiento",
    description:
      "Correcciones técnicas para que la web cargue rápido, se vea bien en móvil y se indexe correctamente.",
    deliverables: [
      "Auditoría breve",
      "Imágenes y metadatos",
      "Datos estructurados",
      "Medición antes/después",
    ],
    art: { image: "assets/servicios/seo.svg", w: 424, h: 292, pose: "lupa" },
  },
  {
    number: "05",
    icon: "fa-list",
    title: "Catálogos y Menús",
    description:
      "Catálogos y menús digitales que se actualizan sin imprimir y se ven bien desde el celular.",
    deliverables: ["Categorías", "Búsqueda simple", "Acceso por QR", "Versión para imprimir opcional"],
    art: { image: "assets/servicios/catalogo.svg", w: 424, h: 292, pose: "carta" },
  },
  {
    number: "06",
    icon: "fa-rotate",
    title: "Mantenimiento Web",
    description:
      "Cuidado mensual para que la web siga funcionando, actualizada y con cambios pequeños incluidos.",
    deliverables: ["Copias y actualizaciones", "Monitoreo", "Horas de cambio mensuales", "Informe breve"],
    art: { image: "assets/servicios/mantenimiento.svg", w: 424, h: 292, pose: "llave" },
  },
  {
    number: "07",
    icon: "fa-gamepad",
    title: "Videojuegos Web",
    description:
      "Línea secundaria: juegos 2D con Godot, game design, UI y publicación en itch.io.",
    deliverables: ["Game design", "Mecánicas", "Interfaz", "Publicación"],
    art: { image: "assets/servicios/mini-juego.svg", w: 424, h: 292, pose: "gamer" },
  },
];
