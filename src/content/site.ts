import type { Brand, NavItem, Contact, Commitment, ProcessStep, Faq, Testimonial } from "./types";

export const brand: Brand = {
  name: "Kael Core",
  symbol: "≠",
  registered: "®",
  role: "Desarrollo web freelance",
  kicker: "(001) — Desarrollo web para negocios en Colombia",
  headline: "Landing pages y",
  headlineAccent: "webs a medida",
  tagline: "KAEL CORE® · NOT EQUAL.",
  description:
    "Diseño y desarrollo web para negocios que quieren explicar mejor lo que hacen y recibir cotizaciones por WhatsApp. Rápido, responsive y con SEO técnico básico.",
  manifestoTitle: "Crear sin fórmulas.",
  manifesto:
    "No sigo tendencias por obligación. Construyo experiencias digitales con identidad propia: diseño, tecnología y experimentación al servicio de ideas que no se parezcan a nadie.",
  principles: [
    "Claridad antes que adornos",
    "Diseño y código con identidad",
    "Mobile-first desde el primer trazo",
    "Soluciones que se puedan mantener",
  ],
};

export const nav: NavItem[] = [
  { label: "Servicios", href: "/servicios/" },
  { label: "Proyectos", href: "/proyectos/" },
  { label: "Paquetes", href: "/paquetes/" },
  { label: "Proceso", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
];

export const contact: Contact = {
  whatsapp: "573012787784",
  whatsappText: "Hola Kael Core, quiero cotizar una web para mi negocio.",
  instagram: "https://www.instagram.com/kaelcore143/",
  messages: {
    hero: "Hola Kael Core, quiero cotizar una landing page para mi negocio.",
    services: "Hola, me interesa el servicio de desarrollo web. ¿Me pasas precios y plazos?",
    faq: "Hola, tengo una duda sobre el servicio. ¿Me puedes ayudar?",
    paquetes: "Hola, me interesa un paquete de páginas. ¿Me pasas detalles, plazo y precio final?",
    contacto: "Hola Kael Core, vengo de tu página de contacto y quiero cotizar un proyecto.",
    instagram: "Hola, vengo desde Instagram. Quiero una web para mi negocio.",
  },
};

/** Compromisos en vez de cifras no verificadas. */
export const commitments: Commitment[] = [
  { value: "A medida", label: "Diseño sin plantillas genéricas" },
  { value: "Mobile", label: "Primero el celular, luego el resto" },
  { value: "SEO base", label: "Metadatos y rastreo desde el inicio" },
  { value: "Soporte", label: "Ajustes posteriores a la entrega" },
];

export const marquee: string[] = ["NOT EQUAL", "DISEÑO CLARO", "CÓDIGO PRECISO", "WEB QUE CONVIERTE"];

export const process: ProcessStep[] = [
  {
    number: "01",
    title: "Consulta",
    text: "Escribes por WhatsApp. Te respondo en máximo 1 día hábil con tres preguntas: objetivo, plazo y presupuesto.",
  },
  {
    number: "02",
    title: "Propuesta",
    text: "Te envío por escrito el alcance, los entregables, lo que no incluye, el precio, el plazo y las condiciones de pago.",
  },
  {
    number: "03",
    title: "Anticipo",
    text: "Con el 50% del anticipo se reserva el cupo y empezamos. El dominio se gestiona a tu nombre.",
  },
  {
    number: "04",
    title: "Diseño",
    text: "Presento la estructura visual para que la apruebes antes de escribir una línea de código.",
  },
  {
    number: "05",
    title: "Desarrollo",
    text: "Construyo la web con un hito intermedio visible para que veas el avance.",
  },
  {
    number: "06",
    title: "Entrega",
    text: "Pruebas en móvil y escritorio, publicación, capacitación breve y 7 días de garantía.",
  },
];

export const faq: Faq[] = [
  {
    q: "¿Cuánto cuesta una landing page?",
    a: "Los paquetes parten desde ≈$350.000 COP (Emprendedor: una landing con SEO básico y WhatsApp) hasta ≈$1.200.000 COP (Web Completa de 3 a 5 páginas). Son valores aproximados: el precio final depende de la complejidad del diseño, el número de secciones y las integraciones que necesites.",
  },
  {
    q: "¿Qué incluye cada paquete?",
    a: "Todos incluyen diseño a medida, responsive, SEO on-page básico, contacto por WhatsApp, dominio gestionado el primer año y hosting. Emprendedor es una landing; Impulso agrega enlaces a todas tus redes; Catálogo agrega categorías, búsqueda y pedidos por WhatsApp; Web Completa llega a 3–5 páginas con varias secciones. La tabla completa está en la página de Paquetes.",
  },
  {
    q: "¿Cuánto tarda la entrega?",
    a: "El plazo se define en la propuesta según el alcance. Como referencia: una landing suele llevar 5–7 días hábiles y una web completa 10–15, después del anticipo y de recibir los textos.",
  },
  {
    q: "¿Cómo se paga?",
    a: "50% de anticipo para reservar el cupo y 50% contra entrega. Para proyectos grandes se puede acordar 40/60. El dominio va a tu nombre y el hosting está incluido; la renovación anual del dominio (aprox. USD 12–15) queda a cargo del cliente.",
  },
  {
    q: "¿Necesito dominio y hosting?",
    a: "No: todos los paquetes incluyen hosting y la gestión del dominio el primer año. Si ya tienes dominio, trabajo sobre él. Si no, te ayudo a adquirirlo a tu nombre.",
  },
  {
    q: "¿Cuántas rondas de ajustes hay?",
    a: "Dos rondas sobre la versión aprobada. Una ronda adicional se cotiza aparte para no dejar el alcance ambiguo.",
  },
  {
    q: "¿Trabajas con negocios fuera de Colombia?",
    a: "Sí. La base es Colombia y el trabajo es remoto; la comunicación y la entrega se hacen por WhatsApp y correo.",
  },
];

/** Solo testimonios autorizados. */
export const testimonials: Testimonial[] = [
  {
    quote: "Quedo muy bien",
    author: "CarFilms",
    role: "Cliente",
  },
];
