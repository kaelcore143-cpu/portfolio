/* ============================================================
   KAEL CORE® — CONFIGURACIÓN DEL SITIO
   ------------------------------------------------------------
   ✏️  EDITA AQUÍ TODO EL CONTENIDO:
   · Oferta / precio  →  objeto `offer`
   · Servicios        →  array  `services` (incluye `deliverables`)
   · Proceso y FAQ    →  arrays `process` y `faq`
   · Proyectos        →  array  `projects`
   · Testimonios      →  array  `testimonials`
   · Contacto         →  objeto `contact` (mensajes por origen)
   No es necesario tocar el HTML ni el JS.
   ============================================================ */

const CONFIG = {

  /* ── Marca ─────────────────────────────────────────────── */
  brand: {
    name: "Kael Core",
    symbol: "≠",
    registered: "®",
    role: "Desarrollo web freelance",
    kicker: "(001) — Desarrollo web para negocios en Colombia",
    headline: "Landing pages y",
    headlineAccent: "webs a medida",
    tagline: "KAEL CORE® · NOT EQUAL.",
    description: "Diseño y desarrollo web para negocios que quieren explicar mejor lo que hacen y recibir cotizaciones por WhatsApp. Rápido, responsive y con SEO técnico básico.",
    manifestoTitle: "Crear sin fórmulas.",
    manifesto: "No sigo tendencias por obligación. Construyo experiencias digitales con identidad propia: diseño, tecnología y experimentación al servicio de ideas que no se parecen a nadie.",
    principles: [
      "Claridad antes que adornos",
      "Diseño y código con identidad",
      "Mobile-first desde el primer trazo",
      "Soluciones que se puedan mantener",
    ],
  },

  /* ── Navegación ────────────────────────────────────────── */
  nav: [
    { label: "Servicios", href: "#services" },
    { label: "Proyectos", href: "#projects" },
    { label: "Proceso",   href: "#process" },
    { label: "FAQ",       href: "#faq" },
  ],

  /* ── Contacto ──────────────────────────────────────────── */
  contact: {
    whatsapp: "573012787784",
    whatsappText: "Hola Kael Core, quiero cotizar una web para mi negocio.",
    instagram: "https://www.instagram.com/kaelcore143/",
    messages: {
      hero: "Hola Kael Core, quiero cotizar una landing page para mi negocio.",
      services: "Hola, me interesa el servicio de desarrollo web. ¿Me pasas precios y plazos?",
      pack: "Hola, me interesa el Pack 2 Landing Pages. ¿Qué incluye y cuál es el plazo?",
      faq: "Hola, tengo una duda sobre el servicio. ¿Me puedes ayudar?",
      instagram: "Hola, vengo desde Instagram. Quiero una web para mi negocio.",
    },
  },

  /* ── Compromisos (sin cifras no verificadas) ───────────── */
  commitments: [
    { value: "A medida", label: "Diseño sin plantillas genéricas" },
    { value: "Mobile",   label: "Primero el celular, luego el resto" },
    { value: "SEO base", label: "Metadatos y rastreo desde el inicio" },
    { value: "Soporte",  label: "Ajustes posteriores a la entrega" },
  ],

  /* ── Cinta (marquee) ───────────────────────────────────── */
  marquee: [
    "NOT EQUAL", "DISEÑO CLARO", "CÓDIGO PRECISO", "WEB QUE CONVIERTE",
  ],

  /* ── Servicios (principal → complementarios) ──────────── */
  services: [
    {
      number: "01",
      icon: "fa-code",
      title: "Landing Pages",
      description: "Una página enfocada en explicar tu servicio y convertir visitas en cotizaciones por WhatsApp.",
      deliverables: ["Diseño personalizado", "100% responsive", "Formulario o WhatsApp", "SEO on-page básico", "2 rondas de ajustes"],
    },
    {
      number: "02",
      icon: "fa-window-maximize",
      title: "Web Profesional",
      description: "Sitio de 3 a 5 páginas para negocios que necesitan explicar servicios, portafolio y contacto.",
      deliverables: ["Arquitectura de contenidos", "Diseño a medida", "Desarrollo responsive", "Optimización técnica", "Publicación asistida"],
    },
    {
      number: "03",
      icon: "fa-pen-ruler",
      title: "Diseño UI/UX",
      description: "Interfaces claras para productos digitales y juegos, con foco en que cada pantalla tenga un propósito.",
      deliverables: ["Flujos y wireframes", "Pantallas de alta fidelidad", "Guía de color y tipografía"],
    },
    {
      number: "04",
      icon: "fa-gauge-high",
      title: "SEO y Rendimiento",
      description: "Correcciones técnicas para que la web cargue rápido, se vea bien en móvil y se indexe correctamente.",
      deliverables: ["Auditoría breve", "Imágenes y metadatos", "Datos estructurados", "Medición antes/después"],
    },
    {
      number: "05",
      icon: "fa-list",
      title: "Catálogos y Menús",
      description: "Catálogos y menús digitales que se actualizan sin imprimir y se ven bien desde el celular.",
      deliverables: ["Categorías", "Búsqueda simple", "Acceso por QR", "Versión para imprimir opcional"],
    },
    {
      number: "06",
      icon: "fa-rotate",
      title: "Mantenimiento Web",
      description: "Cuidado mensual para que la web siga funcionando, actualizada y con cambios pequeños incluidos.",
      deliverables: ["Copias y actualizaciones", "Monitoreo", "Horas de cambio mensuales", "Informe breve"],
    },
    {
      number: "07",
      icon: "fa-gamepad",
      title: "Videojuegos Web",
      description: "Línea secundaria: juegos 2D con GDevelop, game design, UI y publicación en itch.io.",
      deliverables: ["Game design", "Mecánicas", "Interfaz", "Publicación"],
    },
  ],

  /* ── PAQUETE / PRECIO ──────────────────────────────────── */
  offer: {
    badge: "PAQUETE",
    number: "(004)",
    title: "Pack 2 Landing Pages",
    oldPrice: "",
    price: "$600.000",
    currency: "COP",
    note: "Diseño a medida · responsive · WhatsApp · SEO básico. Dominio y hosting aparte.",
    timerLabel: "",
    features: [
      "2 landing pages sobre un mismo sistema visual",
      "Diseño moderno y personalizado",
      "100% responsive (móvil, tablet y PC)",
      "Formulario de contacto o botón WhatsApp",
      "Sección de servicios, galería o portafolio",
      "Optimización SEO básica",
      "2 rondas de ajustes incluidas",
      "Plazo y condiciones definidos en la propuesta",
    ],
    ctaLabel: "Quiero el Pack 2 Landing Pages",
  },

  /* ── Proyectos (masonry) ───────────────────────────────── */
  projects: [
    {
      number: "01",
      title: "Salupi Crochet",
      description: "Catálogo digital de tejidos y amigurumis hechos a mano, con categorías y pedidos por WhatsApp.",
      image: "captures/salupi-crochet.webp?v=20261130d",
      alt: "Captura real de la portada del sitio Salupi Crochet",
      tags: ["Catálogo", "Artesanía", "WhatsApp"],
      link: "https://salupicrochet.com",
      linkLabel: "Ver sitio",
      aspect: "16/10",
    },
    {
      number: "02",
      title: "Car Films",
      description: "Landing page para estética vehicular. Servicios, galería de trabajos y contacto por WhatsApp.",
      image: "captures/carfilms.webp",
      alt: "Captura real de la portada del sitio Car Films",
      tags: ["Landing Page", "Autos", "Responsive"],
      link: "https://steticavehicularcarfilms.com",
      linkLabel: "Ver sitio",
      aspect: "16/10",
    },
    {
      number: "03",
      title: "Café Nōva",
      description: "Sitio para cafetería artesanal: café de especialidad, postres, menú, galería y contacto.",
      image: "captures/cafe-nova.webp",
      alt: "Captura real de la portada del sitio Café Nōva",
      tags: ["Sitio web", "Cafetería", "Responsive"],
      link: "https://kaelcore143-cpu.github.io/Caf-N-va/",
      linkLabel: "Ver sitio",
      aspect: "16/10",
    },
    {
      number: "04",
      title: "Polarlux Detailing",
      description: "Landing page para detailing vehicular en Medellín: polarizado nanocerámico, PPF y detailing, con precios y cotización por WhatsApp.",
      image: "captures/polarlux-detailing.webp?v=20261130d",
      alt: "Captura real de la portada del sitio Polarlux Detailing",
      tags: ["Landing Page", "Automotriz", "WhatsApp"],
      link: "https://kaelcore143-cpu.github.io/POLARLUX_DETAILING/",
      linkLabel: "Ver sitio",
      aspect: "16/10",
    },
    {
      number: "05",
      title: "Polarisound",
      description: "Landing page para polarizado nanocerámico de autos y hogares en Medellín, con servicios, precios y cotización por WhatsApp.",
      image: "captures/polarisound.webp?v=20261130d",
      alt: "Captura real de la portada del sitio Polarisound",
      tags: ["Landing Page", "Autos y hogares", "WhatsApp"],
      link: "https://kaelcore143-cpu.github.io/Polarisound/",
      linkLabel: "Ver sitio",
      aspect: "16/10",
    },
  ],

  /* ── Proceso de contratación ───────────────────────────── */
  process: [
    { number: "01", title: "Consulta", text: "Escribes por WhatsApp. Te respondo en máximo 1 día hábil con tres preguntas: objetivo, plazo y presupuesto." },
    { number: "02", title: "Propuesta", text: "Te envío por escrito el alcance, los entregables, lo que no incluye, el precio, el plazo y las condiciones de pago." },
    { number: "03", title: "Anticipo", text: "Con el 50% del anticipo se reserva el cupo y empezamos. El dominio y el hosting se facturan aparte." },
    { number: "04", title: "Diseño", text: "Presento la estructura visual para que la apruebes antes de escribir una línea de código." },
    { number: "05", title: "Desarrollo", text: "Construyo la web con un hito intermedio visible para que veas el avance." },
    { number: "06", title: "Entrega", text: "Pruebas en móvil y escritorio, publicación, capacitación breve y 7 días de garantía." },
  ],

  /* ── FAQ ───────────────────────────────────────────────── */
  faq: [
    { q: "¿Cuánto cuesta una landing page?", a: "El rango de referencia es $350.000 – $450.000 COP según el número de bloques y si incluye formulario. El Pack 2 Landing Pages cuesta $600.000 COP." },
    { q: "¿Qué incluye el Pack 2 Landing Pages?", a: "Dos landing pages sobre un mismo sistema visual, diseño personalizado, responsive, WhatsApp o formulario, SEO básico y 2 rondas de ajustes. No incluye textos profesionales, fotos, dominio ni hosting." },
    { q: "¿Cuánto tarda la entrega?", a: "El plazo se define en la propuesta según el alcance. Como referencia: una landing suele llevar 5–7 días hábiles y una web completa 10–15, después del anticipo y de recibir los textos." },
    { q: "¿Cómo se paga?", a: "50% de anticipo para reservar el cupo y 50% contra entrega. Para proyectos grandes se puede acordar 40/60. Dominio y hosting se pagan aparte o se reembolsan con factura." },
    { q: "¿Necesito dominio y hosting?", a: "Si ya los tienes, trabajo sobre ellos. Si no, te ayudo a adquirirlos a tu nombre: dominio .com/.co y hosting; el certificado SSL suele estar incluido." },
    { q: "¿Cuántas rondas de ajustes hay?", a: "Dos rondas sobre la versión aprobada. Una ronda adicional se cotiza aparte para no dejar el alcance ambiguo." },
    { q: "¿Trabajas con negocios fuera de Colombia?", a: "Sí. La base es Colombia y el trabajo es remoto; la comunicación y la entrega se hacen por WhatsApp y correo." },
  ],

  /* ── Testimonios (solo autorizados) ────────────────────── */
  testimonials: [
    {
      quote: "Quedo muy bien",
      author: "CarFilms",
      role: "Cliente",
    },
  ],
};
