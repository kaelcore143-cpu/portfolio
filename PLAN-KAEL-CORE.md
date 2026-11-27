# KAEL CORE — Plan integral de optimización de marca y presencia digital

**Versión:** 1.2 · **Estado:** Sprints A, B, D y E (entregables locales) ejecutados; Sprint C parcial · **Fecha:** 2026-11-27
**Alcance:** sitio `https://kaelcore143.com/`, identidad visual, oferta comercial y perfil de Instagram.
**Entrada:** logo nuevo (`descarga.svg`) + prompt de plan integral + auditoría previa (`AUDITORIA-SEO.md`).

> **Principio rector:** Kael Core debe funcionar como una herramienta comercial que inspire confianza, comunique valor y facilite la contratación. Claridad, calidad, conversión y sostenibilidad por encima de adornos visuales.

> **Regla de trabajo:** las cinco decisiones de la sección 9 fueron aprobadas el 2026-11-27. Con ese consentimiento se ejecutaron los sprints A y B y parte del C. Los cambios siguen registrados aquí antes y después de aplicarse.

## Registro de ejecución

| Fecha | Cambio autorizado | Archivos | Verificación |
|---|---|---|---|
| 2026-11-27 | Fondo de lámpara de lava ASCII en verde (`#B8F23B`) + velo oscuro en el hero, a petición explícita del dueño. Se conservan rejilla, grano y marquee. | `index.html`, `styles.css`, `ascii-lava.js` (nuevo) | Sin errores de consola; canvas pintado; z-index canvas 0 / velo 2 / contenido 3; Lighthouse local **A11y 100 / Best Practices 100 / SEO 100**, sin fallos. |
| 2026-11-27 | Corrección de movimiento: el navegador tenía `prefers-reduced-motion: reduce`, que congelaba el canvas. Ahora anima también en ese modo, al 45% de velocidad; velocidad base aumentada. Eliminación del cubo 3D del hero. | `ascii-lava.js`, `index.html`, `styles.css` | Sin errores de consola; diff de píxeles entre fotogramas confirmado; cubo ausente en el DOM; Lighthouse **100 / 100 / 100** sin fallos. |
| 2026-11-27 | **Sprint A — contenido y confianza.** Reescritura web-first del hero y metadatos; pack de 2 landings a `$600.000` sin fecha falsa; secciones `#process` (6 pasos) y `#faq` (7 preguntas); servicios con entregables y CTA por WhatsApp; cifras no verificadas sustituidas por compromisos; testimonio no autorizado y estrellas eliminados; `@kaelcore143` confirmado; sin formulario. | `index.html`, `config.js`, `main.js`, `styles.css`, `README.md` | Sin placeholder `[COMPLETAR CON EL DUEÑO]`; 6 pasos, 7 FAQ, 1 testimonio autorizado; consola sin errores; Lighthouse **100 / 100 / 100**. |
| 2026-11-27 | **Sprint B — sistema del logo.** Símbolo `≠` aplicado en navbar, favicon SVG/PNG, Apple touch icon, OG/Twitter y paquete de marca; rojo profundo `#A51F28` reservado a fondos claros, variante clara para fondo oscuro. | `assets/*` (nuevos), `brand/export-assets.ps1`, `brand/export.html`, `index.html`, `styles.css`, `README.md` | PNG exportados con dimensiones exactas (32/192/180/320/1200×630); sin 404; consola limpia; Lighthouse **100 / 100 / 100**. |
| 2026-11-27 | **Sprint C parcial.** Tokens de rojo unificados, `LOADING_DELAY = 0`, menú cierra con `Escape`, marquee ya no se fuerza en `prefers-reduced-motion`, cache-busting de assets. Queda pendiente el sprite local de Font Awesome. | `styles.css`, `main.js`, `index.html` | Misma verificación: sin errores, sin 404, Lighthouse **100 / 100 / 100**. |
| 2026-11-27 | **Sprint D — mensajes contextuales.** WhatsApp prellenado por origen/servicio y CTA jerárquico: ver servicios → cotizar. | `config.js`, `index.html`, `main.js` | Incluido en la verificación del Sprint A: sin errores y Lighthouse **100 / 100 / 100**. |
| 2026-11-27 | **Sprint E — Instagram (entregables locales).** Perfil con `@kaelcore143`, foto 320×320, 6 plantillas SVG, exportador PNG, calendario de 12 piezas y 6 guiones comerciales. | `assets/ig-profile.png`, `brand/ig-*.svg`, `brand/export-ig.html`, `brand/CALENDARIO-INSTAGRAM.md`, `brand/GUIONES-COMERCIALES.md`, `README.md` | 6 plantillas cargan en el exportador sin errores; sin cifras ni testimonios no autorizados. |

> Quedan fuera del repo, y por tanto pendientes de acción externa, la publicación real del perfil y las piezas en Instagram, además de la medición comercial posterior. El sitio ya apunta a `@kaelcore143`.

---

## 0. Resumen ejecutivo

**Lo que ya funciona y se conserva:** sitio publicado, HTML indexable sin JS, canonical/robots/sitemap/JSON-LD, WhatsApp real, dos proyectos con capturas propias, tipografías definidas, componentes CSS con tokens y un sistema de edición centralizado en `config.js`.

**Lo que hoy frena la conversión:**

1. El mensaje de entrada habla primero de videojuegos, no de desarrollo web ni de a quién ayuda.
2. La oferta estrella tiene un placeholder visible (`[COMPLETAR CON EL DUEÑO]`) y un precio que contradice el precio unitario.
3. No hay proceso de trabajo, FAQ, condiciones de pago ni formulario: el visitante no sabe qué pasa después de escribir.
4. El rojo del logo nuevo (`#A51F28`) no existe en el sistema de diseño y no es legible sobre el fondo oscuro actual (2,54:1).
5. El handle de Instagram del sitio (`kaelcore143`) no coincide con el indicado en el prompt (`kaelcore`).
6. Hay datos no verificados (cifras, testimo­nio de "aumenté mis ventas") que deben confirmarse antes de usarlos como prueba social.

**Resultado esperado tras las etapas 1–8:** mismo sitio, reescrito solo donde aporta valor, con una propuesta web-first, un sistema visual gobernado por el nuevo logo, una oferta cerrada y un perfil de Instagram que parece una extensión natural del sitio.

---

## 1. Auditoría del estado actual (Etapa 0)

Fuentes: código local + página pública fetchada el 2026-11-27 + `AUDITORIA-SEO.md`. **No se ha cambiado nada todavía.**

| Área | Hallazgo concreto | Evidencia | Impacto |
|---|---|---|---|
| Arquitectura / jerarquía | El `h1` es "Kael Core®"; la propuesta de valor queda en un párrafo secundario. El kicker dice "(001) — Desarrollo de videojuegos & webs". | `index.html:123-126` | El visitante tarda en entender qué hace y para quién. |
| Arquitectura | Numeración de secciones incoherente: manifiesto `(002)` aparece antes de servicios `(003)`, proyectos `(005)`, oferta `(004)`. | `index.html:186,221,241,275` | Ruido editorial, sensación de borrador. |
| Propuesta de valor | "Proyectos indie, creatividad y código rápido" no menciona entregables ni tipo de cliente. | `config.js:24`, `index.html:126` | Baja claridad comercial. |
| Servicios | El servicio 01 es Videojuegos; Desarrollo Web es el 02 y lleva el precio dentro de la descripción. No hay entregables por servicio. | `config.js:65-90` | El servicio más rentable no tiene protagonismo. |
| Diseño / consistencia | Dos rojos conviven: `--signal-red #E53935` y `--color-primary-text #FF5A55`, más verde ácido `#B8F23B`. El logo nuevo usa `#A51F28`, fuera del sistema. | `styles.css:9-26`, `descarga.svg` | Tres acentos compiten; el símbolo nuevo no tiene dueño visual. |
| Diseño | El cubo 3D verde y el marquee de consignas ocupan más peso visual que los proyectos y la oferta. | `styles.css:336-386,456-484`, `index.html:133-168` | Estética fuerte, pero desvía la atención del objetivo comercial. |
| UX / conversión | CTA principal del hero = "Quiero las 2 Landing Pages" (oferta), antes de explicar servicios. No hay "Cómo trabajamos" ni FAQ. | `index.html:128`, `config.js:37-42` | Se pide la acción antes de generar confianza. |
| UX / contenido | Oferta con "Entrega: [COMPLETAR CON EL DUEÑO]" y precio `$300.000` por 2 landings mientras una individual cuesta `$400.000`. | `index.html:279,297`, `config.js:99,110` | Texto provisional visible y contradicción de precios. |
| UX / prueba social | Testimonio "Gran resultado, aumenté mis ventas" atribuido a Salupi; cifras `9+ / 4+ / 5+ / 100%` sin verificar en esta revisión. | `config.js:52-57,145-156` | Riesgo de afirmación no comprobable. `AUDITORIA-SEO.md` dice que los textos fueron aportados por el dueño: hay que confirmarlo por escrito. |
| Formularios | No existe formulario de contacto; solo enlaces `wa.me`. No hay política de privacidad ni aviso legal. | `index.html:340-372`, `AUDITORIA-SEO.md:36` | Falta alternativa para quien no quiere WhatsApp; bloquea añadir un form. |
| Enlaces / handle | Sitio enlaza `instagram.com/kaelcore143/`; el prompt pide `@kaelcore`. | `config.js:48`, `index.html:349,363` | Posible pérdida de tráfico entre perfiles. |
| Responsive | Media queries 1100/860/640/480 y CTA móvil con `env(safe-area-inset-bottom)` ya implementados. Menú móvil no cierra con `Escape` ni al click fuera. | `styles.css:878-942`, `main.js:325-340` | Base sólida; falta cierre accesible del menú. |
| Accesibilidad | Skip link, `:focus-visible`, `aria-*`, 16 px de cuerpo y AA reportado en auditoría previa. Pero `prefers-reduced-motion` **reactiva** cubo y marquee artificialmente. | `styles.css:119-140,997-1009`, `AUDITORIA-SEO.md:67` | Usuarios con movimiento reducido siguen viendo animación infinita. |
| Rendimiento | `LOADING_DELAY = 400` re-renderiza todo el contenido 400 ms después de cargar, aunque el HTML ya es estático. Font Awesome desde CDN y Google Fonts externos. | `main.js:15,402-403`, `index.html:29-34` | Trabajo innecesario, posible re-anuncio a lectores de pantalla, dependencias de red. |
| Rendimiento | `game-dinoruta.png` (1,36 MB) y `game-crazy-intense.png` (272 KB) están en el repo y **no se usan** en HTML/CSS/JS. | `Select-String` sobre `*.html,*.css,*.js,*.md` | Peso muerto en el repositorio (no afecta la carga actual). |
| SEO | Metadatos, canonical, OG/Twitter y JSON-LD presentes; `og:image` apunta a `logo.png`, no a una imagen social 1200×630. Sin FAQ schema ni páginas legales. `sitemap.xml` solo contiene `/`. | `index.html:12-90`, `sitemap.xml` | Falta asset social y contenido estructurable para FAQ. |
| Compatibilidad | `backdrop-filter`, `mask-image`, `clip-path`, `100svh`, `aspect-ratio`, `env()`, WebP y animaciones 3D. | `styles.css` | Requiere matriz Chrome/Firefox/Safari/Edge antes de dar por terminado. |
| Internacionalización | `lang="es"`, `og:locale es_CO`, moneda COP. | `index.html:2,14` | Correcto. |

### 1.1 Funcionalidades existentes: qué se propone ajustar (nunca eliminar sin aprobación)

| Elemento | Acción propuesta | Justificación | Decisión |
|---|---|---|---|
| Marquee "NOT EQUAL" | **Aplicado**: se conserva, pero ya no se fuerza con `!important` dentro de `prefers-reduced-motion`. | Es identidad, no necesita movimiento constante. | Aprobado / ejecutado |
| Cubo 3D del hero | **Eliminado** (2026-11-27) para dejar protagonismo a la lámpara ASCII y a la propuesta de valor. | Era decorativo, no funcional, y competía con el nuevo fondo y con los proyectos. | Aprobado por el dueño |
| Grano y diagonales | Conservar con opacidad actual o bajarla un punto. | Textura de marca; bajo coste. | Pendiente |
| `LOADING_DELAY` 400 ms | **Aplicado**: `LOADING_DELAY = 0` y HTML como única fuente visible. | El HTML ya contiene el contenido real; el re-render es redundante. | Aprobado / ejecutado |
| Font Awesome CDN | Sustituir por un sprite SVG local pequeño (≈10 iconos). | Elimina una dependencia externa y mejora CSP/velocidad. | Pendiente |
| Carrusel de testimonios | **Aplicado**: se conserva con una sola cita autorizada; se eliminaron las estrellas no verificadas. | Evita prueba social no verificable. | Aprobado / ejecutado |
| Cifras `9+/4+/5+/100%` | **Aplicado**: sustituidas por compromisos concretos (`A medida`, `Mobile`, `SEO base`, `Soporte`). | No se inventan resultados. | Aprobado / ejecutado |
| `game-*.png` | Se dejan en el repo: no se cargan y no afectan el rendimiento. | No se eliminan archivos sin una razón de impacto medible. | Decidido: conservar |

---

## 2. Diagnóstico y priorización (Etapa 1)

| Prioridad | Ítem | Por qué va primero | Esfuerzo |
|---|---|---|---|
| **P0 — Bloquea confianza** | Quitar `[COMPLETAR CON EL DUEÑO]`; reconciliar precios; confirmar cifras/testimonios; decidir handle de Instagram. | Es contenido visible y contradictorio. Coste mínimo, impacto máximo. | Bajo |
| **P0 — Marca** | Mapear el logo nuevo al sistema de color con una variante accesible para fondo oscuro. | Sin esto, cualquier cambio visual sería incoherente. | Bajo |
| **P1 — Claridad** | Reescribir hero y servicios web-first; añadir entregables por servicio, sección "Cómo trabajamos" y FAQ. | Responde las preguntas que hoy frenan la cotización. | Medio |
| **P1 — Conversión** | Reordenar CTA: primero entender, luego cotizar; mensajes `wa.me` por servicio. | Reduce fricción sinbackend. | Medio |
| **P2 — Sistema visual** | Tokens de color unificados, tratamiento de botones/tarjetas, asset package del logo, corrección de `prefers-reduced-motion`. | Consistencia y accesibilidad. | Medio |
| **P2 — Técnico** | `LOADING_DELAY = 0`, sprite SVG local, menú con `Escape`, optimizaciones de fondo. | Sin reescrituras ni dependencias nuevas. | Medio |
| **P3 — Canal propio** | Diseño de Instagram + plantillas + calendario inicial de 12 publicaciones. | No depende de código; se ejecuta en paralelo. | Medio |
| **P3 — Formulario** | Solo si se elige un endpoint real y se publica política de privacidad. | Requiere decisión externa (cuenta/servicio). | Alto |

**Regla de secuencias:** P0 → P1 → P2 → P3. No se mezclan cambios de contenido con cambios de estilos en el mismo commit.

---

## 3. Identidad visual y comunicación (Etapa 2)

### 3.1 Lectura técnica del logo nuevo

Archivo recibido: `C:\Users\Pc Personal\Downloads\descarga.svg`.

```svg
viewBox="0 0 120 120" · width="100%" · fill="currentColor" · style="color:rgb(237,237,237)"
path: M25 39 H95 · M25 81 H95 · M36 91 L84 29
stroke="#A51F28" · stroke-width="12" · stroke-linecap="square" · fill="none"
```

- Es el símbolo **≠** construido con dos tramos horizontales y una diagonal, sin texto. Encaja con el concepto `NOT EQUAL` ya existente: no rompe la identidad, la depura.
- `stroke-linecap: square` da un carácter técnico/industrial coherente con el sistema actual.
- `fill="currentColor"` **no hace nada**: las tres líneas tienen `fill="none"` y el color está fijo en `#A51F28`. Para hacer variantes monocromas hay que cambiar el `stroke`, no el `color`.
- `width="100%"` exige contenedor con tamaño definido; en `<img>` o favicon hay que forzar `width`/`height`.
- No trae `title`, `role="img"` ni `aria-label`: hay que añadirlos al usarlo de forma inline.

### 3.2 Contraste del rojo nuevo ( WCAG 2.1 )

| Color | sobre `#111111` | sobre `#161616` | sobre `#303030` | sobre `#F2F0EA` | sobre `#FFFFFF` |
|---|---|---|---|---|---|
| `#A51F28` (logo) | **2,54:1** ✗ | 2,44:1 ✗ | 1,78:1 ✗ | **6,52:1** ✓ | 7,43:1 ✓ |
| `#E53935` (actual) | 4,47:1 ~ | 4,28:1 ✗ | 3,12:1 ✗ | 3,71:1 ✗ | 4,23:1 ✓ |
| `#FF5A55` (texto actual) | **6,16:1** ✓ | 5,90:1 ✓ | 4,30:1 ✓ | 2,69:1 ✗ | 3,07:1 ✗ |
| `#B8F23B` (ácido) | 14,21:1 ✓ | 13,62:1 ✓ | 9,93:1 ✓ | 1,17:1 ✗ | 1,33:1 ✗ |

**Conclusión de diseño:** el rojo del logo es un color de **superficie clara**, no de texto sobre oscuro. Se propone:

- `--brand-red-deep: #A51F28` → solo sobre `#F2F0EA` / blanco (badges claros, botón primario sobre fondo claro, contraportada de IG, sello del logo).
- Mantener `--brand-red-text: #FF5A55` para texto y acentos sobre fondo oscuro.
- Crear una **variante clara del logo** (mismo path, `stroke="#F2F0EA"` o `#FF5A55`) para usarlo sobre `#111111`. El original se usa sobre fondos claros.
- Retirar `#E53935` como token activo (o dejarlo solo como legacy documentado) para no tener tres rojos.

### 3.3 Mapa de tokens propuesto

| Uso | Token actual | Propuesta |
|---|---|---|
| Fondo | `--obsidian #111111` | Igual |
| Superficie | `--color-surface #161616` / `--color-surface-2 #303030` | Igual |
| Texto | `--industrial-white #F2F0EA` | Igual |
| Rojo de marca | `--signal-red #E53935` | `--brand-red-deep #A51F28` (fondos claros) |
| Rojo sobre oscuro | `--color-primary-text #FF5A55` | `--brand-red-text #FF5A55` (igual valor, nombre nuevo) |
| Énfasis secundario | `--acid-green #B8F23B` | Reducir uso: reservarlo a estados "disponible", éxito y CTA secundario |
| Botón primario | rojo sobre negro | Fondo `#A51F28` + texto `#F2F0EA` **o** fondo `#F2F0EA` + símbolo `#A51F28`; nunca `#A51F28` sobre `#111111` |
| Bordes | `--machine-gray #303030` | Igual, + `--brand-line: rgba(165,31,40,.45)` para tarjetas de servicio |

### 3.4 Tipografía y jerarquía

- Seguir con **Space Grotesk** (títulos), **Inter** (cuerpo), **IBM Plex Mono** (etiquetas, índices, botones). No añadir fuentes nuevas.
- Jerarquía recomendada: `h1` = propuesta de valor (no solo la marca); `h2` = sección; `h3` = servicio/proyecto; mono para `(001)` y datos.
- Regla de composición: una sola idea por pantalla, 8–12 palabras en el `h1`, párrafo de apoyo de 2 líneas máximo y un CTA principal.
- Reducir el cubo a un motivo secundario; el símbolo `≠` del nuevo logo pasa a ser el conector gráfico entre secciones.

### 3.5 Iconografía y gráficos

- Iconos: sprite SVG local con 10 glifos (`≠`, flecha, check, reloj, WhatsApp, Instagram, code, panel de diseño, gauge, gamepad). Sustituye Font Awesome sin perder ningún icono.
- Ilustraciones/imágenes: solo capturas reales de proyectos con marco neutro `#303030`, anotaciones en `#A51F28` y una sola zona resaltada. Sin stock genérico.
- Evitar: degradados decorativos nuevos, glows, parallax, contadores animados y urgency timers falsos.

### 3.6 Paquete de assets a crear (sin tocar el logo original)

| Archivo | Formato / tamaño | Uso |
|---|---|---|
| `assets/logo-kael-core.svg` | 120×120, stroke `#A51F28`, con `<title>` | Fondo claro, documentación |
| `assets/logo-kael-core-light.svg` | 120×120, stroke `#F2F0EA` | Header/footer sobre `#111111` |
| `assets/logo-kael-core-red-on-dark.svg` | 120×120, stroke `#FF5A55` | Alternativa accesible sobre oscuro |
| `assets/favicon.svg` + `favicon-32.png` + `favicon-192.png` | 32/192 px | Pestaña y PWA |
| `assets/apple-touch-icon.png` | 180×180 | iOS |
| `assets/og-image.png` | 1200×630 | `og:image` / `twitter:image` |
| `assets/ig-profile.png` | 320×320 | Foto de perfil |
| `brand/` plantillas SVG | 1080×1350, 1080×1080, 1080×1920 | Carruseles, reels e historias (sección 5) |

### 3.7 Reglas de uso

**Hacer:** conservar proporción, respetar 12% de margen alrededor del símbolo, usar `#A51F28` sobre claro y variante clara sobre oscuro, acompañar siempre de "Kael Core" la primera vez.
**No hacer:** estirar, añadir sombra/glow, rotar el símbolo, recolorear con `#E53935`, usar el SVG sin `title`, colocarlo sobre fondo oscuro con el stroke original.

---

## 4. Definición comercial (Etapa 3)

> Todos los valores son **rangos de referencia propuestos para el mercado colombiano**, a validar por el dueño. No son resultados, ventas ni promociones confirmadas.

### 4.1 Clientes ideales

| Segmento | Problema que trae | Servicio que responde |
|---|---|---|
| Negocios locales de servicios (estética, salud, talleres, estudios) | "Tengo Instagram pero no una web donde explicar lo que hago y recibir cotizaciones". | Landing page + WhatsApp + SEO técnico básico. |
| Emprendedores y creadores (crochet, indie, docencia) | "Quiero vender o mostrar mi trabajo sin pagar una plataforma enorme". | Catálogo / tienda ligera / portafolio. |
| Pequeñas empresas que ya tienen web | "Se ve bien pero es lenta, no se ve en el celular y no aparece en Google". | Rediseño responsive + rendimiento + mantenimiento. |

### 4.2 Servicios, problemas y entregables

| Servicio | Problema que resuelve | Entregables concretos |
|---|---|---|
| **Landing page (principal)** | No tener un lugar claro para explicar el servicio y captar contacto. | 1 página (5–7 bloques), diseño personalizado, responsive, CTA WhatsApp/formulario, SEO on-page básico, analítica opcional, 2 revisiones, ZIP + publicación. |
| **Diseño web personalizado** | La web existente no transmite identidad ni genera confianza. | Wireframe, diseño de pantallas, sistema de color/tipografía, versión mobile y desktop, handoff. |
| **Desarrollo responsive** | La web se rompe en celular. | Maquetación mobile-first, breakpoints probados en 360/390/768/1280 px, test de dispositivos. |
| **Optimización técnica** | Carga lenta, CLS, metadatos ausentes. | Auditoría breve, imágenes WebP, `width/height`, lazy loading, canonical/OG, JSON-LD, Lighthouse antes/después. |
| **Formularios y contacto** | Depender solo de Instagram o de un correo que nadie revisa. | Enlaces `wa.me` con mensaje prellenado por servicio y, si se autoriza, formulario con política de privacidad. |
| **UI/UX** | Interfaces poco claras para juegos o producto digital. | Flujos, wireframes, pantallas de alta fidelidad, microcopy. |
| **Mantenimiento web** | "La web ya está pero nadie la actualiza". | Copias, actualizaciones, monitoreo, 1–4 h de cambios al mes, informe breve. |
| **Catálogos y menús digitales** | Menús en PDF que no se actualizan ni se ven bien en móvil. | Catálogo responsive, categorías, búsqueda simple, QR de acceso, actualización mensual opcional. |
| **SEO técnico básico** | No indexar o no aparecer correctamente. | `robots.txt`, `sitemap.xml`, metadatos, datos estructurados, corrección de errores de rastreo. |
| **Funcionalidades personalizadas** | Necesidad específica (filtros, reservas, integración). | Módulo cotizado por alcance, documentado y probado. |
| **Videojuegos web (línea secundaria)** | Producto indie / educativo. | Game design, mecánicas, UI, publicación en itch.io. Se mantiene, pero deja de abrir la propuesta de valor. |

### 4.3 Paquetes y rangos de precio

| Paquete | Rango COP | Incluye | No incluye |
|---|---|---|---|
| **Landing Esencial** | $350.000 – $450.000 | 1 página, 5–7 bloques, responsive, WhatsApp, SEO básico, 1–2 revisiones | Copys profesionales, fotos, dominio, hosting |
| **Web Profesional (3–5 páginas)** | $700.000 – $1.200.000 | Arquitectura, diseño, desarrollo, blog/portafolio, SEO técnico, 2 revisiones | CMS, e-commerce, mantenimiento |
| **2 Landing Pages (paquete)** | $600.000 – $650.000 recomendado | Dos landings sobre un mismo sistema visual | Ver nota de la oferta actual abajo |
| **Catálogo / Menú digital** | $250.000 – $500.000 | Categorías, búsqueda, QR, responsive | Pasarela de pago |
| **Tienda online** | $1.200.000 – $2.200.000 | Catálogo, carrito, pasarela, emails transaccionales | Inventario avanzado, ERP |
| **Diseño UI/UX** | $250.000 – $500.000 | Wireframes + pantallas + guía de estilos | Implementación |
| **SEO técnico** | $200.000 – $400.000 | Auditoría + implementación + informe | Estrategia de contenidos continua |
| **Funcionalidad personalizada** | Desde $200.000 por módulo | Desarrollo + pruebas + documento de uso | Cambios de alcance posterior |
| **Videojuegos web** | $500.000 – $1.500.000 | Diseño, desarrollo, publicación | Marketing / community |
| **Mantenimiento Básico** | $80.000 – $180.000 / mes | Backups, actualizaciones, monitoreo, 1 h de cambios | Nuevas secciones |
| **Mantenimiento Pro** | $180.000 – $350.000 / mes | Lo anterior + 2–4 h, SEO mensual, informe, prioridad | Campañas de ads |

**Nota de la oferta actual (`$300.000` por 2 landings):** está por debajo del costo de una landing individual (`$400.000`). Dos opciones, a elegir:

- **Opción A (recomendada):** convertirla en paquete permanente de `$600.000 – $650.000`, renombrarla "Pack 2 Landing Pages" y quitar "Oferta especial". Coherencia y sin urgencia falsa.
- **Opción B:** mantener `$300.000` solo como promo real de captación, con fecha de inicio/fin, cupos, alcance reducido (3 bloques por landing, 1 ronda de ajustes, sin copys) y sin renovación automática.

### 4.4 Costes separados (nunca mezclar con honorarios)

| Concepto | Titular | Referencia orientativa |
|---|---|---|
| Dominio `.com` / `.co` | **Cliente**, a su nombre | $40.000 – $70.000 / año |
| Hosting actual (GitHub Pages) | Kael Core | $0 |
| Hosting externo (si se requiere) | Cliente | $100.000 – $250.000 / año |
| Certificado SSL | Incluido | $0 |
| Correo profesional (Google Workspace / similar) | Cliente | $25.000 – $60.000 / mes |
| Desarrollo | Kael Core | Tabla anterior |
| Mantenimiento | Kael Core, opcional | Tabla anterior |

### 4.5 Condiciones propuestas

- **Pago:** 50% anticipo para reservar cupo + 50% contra entrega. Proyectos > $1.000.000: 40/60. Dominio y hosting se facturan aparte o se reembolsan con factura.
- **Revisiones:** 2 rondas incluidas sobre versión aprobada. Ronda adicional: $60.000 – $100.000; hora suelta de ajuste: $50.000.
- **Plazos a confirmar por disponibilidad:** landing 5–7 días hábiles; web 10–15; tienda 20–30. Sin contar entregas/tiempos de espera del cliente.
- **Garantía:** 7 días hábiles para errores de implementación (no cambios de alcance).
- **Exclusiones explícitas:** redacción profesional de textos, fotografía/video, diseño de logo, campañas de ads, pasarelas y ERP no cotizados, mantenimiento posterior, licencias de terceros.
- **Aprobación:** un único interlocutor por proyecto; aprobaciones por escrito (WhatsApp o correo) en diseño y antes de publicar.

### 4.6 Proceso de contratación

1. Consulta por WhatsApp o formulario con mensaje prellenado.
2. Respuesta en máximo 1 día hábil con 3 preguntas: objetivo, plazo, presupuesto aproximado.
3. Reunión breve (15–20 min) o intercambio de mensajes.
4. Propuesta escrita: alcance, entregables, exclusiones, precio, plazo, revisiones, forma de pago.
5. Aceptación y anticipo.
6. Wireframe / propuesta visual → aprobación.
7. Desarrollo con hito intermedio visible.
8. Pruebas responsive, accesibilidad y enlaces.
9. Entrega + breve capacitación (grabación o documento).
10. Garantía y, si aplica, activación de mantenimiento.

### 4.7 Regla anti-invención

- No publicar "aumenté mis ventas" ni cifras sin confirmación escrita del cliente. Si no hay autorización, usar "Proyecto publicado: [nombre]" y enlace real.
- Las cifras `9+ / 4+ / 5+ / 100%` se confirman o se reemplazan por copy cualitativo ("Proyectos publicados", "Trabajo remoto desde Colombia").
- Los precios de la tabla son propuesta interna hasta aprobación; nunca se presentan como "ya vigentes" sin validación.

---

## 5. Diseño del perfil de Instagram (Etapa 3, paralelo al sitio)

### 5.1 Perfil

| Campo | Propuesta |
|---|---|
| Nombre visible (≤30 caracteres) | `Kael Core · Desarrollo Web` (26) · alternativa: `Kael Core | Web & Diseño` |
| Usuario | `@kaelcore` **si está disponible**; si no, conservar `@kaelcore143` y redirigir todos los enlaces al handle real. **Pendiente de decisión.** |
| Foto de perfil | `assets/ig-profile.png` 320×320: símbolo ≠ del nuevo logo en `#A51F28` sobre `#F2F0EA`, 12% de margen, sin texto. |
| Biografía (opción A) | `Landing pages y webs a medida en Colombia. Diseño + código que convierten. Cotiza por WhatsApp 👇` |
| Biografía (opción B) | `Desarrollo web para negocios que quieren verse y vender mejor. ≠ NOT EQUAL. Cotiza aquí 👇` |
| Propuesta de valor | Webs claras, rápidas y hechas a medida, con contacto integrado. |
| CTA | `Cotiza tu web` → enlace único a `wa.me/573012787784?text=...` con mensaje prellenado. |
| Enlace principal | WhatsApp con UTM: `?utm_source=instagram&utm_medium=bio&utm_campaign=perfil` añadido al destino intermedio si se usa; si es `wa.me` directo, usar solo el mensaje. |
| Categoría | "Servicio de diseño web" o la equivalente disponible en la región ("Servicios profesionales"). Verificar en la app. |

### 5.2 Sistema gráfico reutilizable

- **Paleta:** `#111111` fondo, `#F2F0EA` texto, `#A51F28` acento sobre claro, `#FF5A55` acento sobre oscuro, `#303030` marcos, `#B8F23B` solo para estados/éxito.
- **Tipografías:** mismas del sitio. Space Grotesk para titulares, IBM Plex Mono para etiquetas `(001)`, Inter para cuerpo de carrusel.
- **Formatos base:** 1080×1350 (feed 4:5), 1080×1080 (cuadrado), 1080×1920 (historias/reels), con 64 px de margen seguro.
- **Estructura de carrusel:** portada con índice `(001)` + titular de 6–8 palabras; 3–5 slides internos con una idea por slide; cierre con CTA y símbolo ≠.
- **Portadas de reels:** mismo titular que el gancho hablado, contraste alto, sin texto pequeño en la zona de la UI de Instagram.
- **Historias:** plantilla de 3 capas (contexto → prueba real → CTA), barra de progreso visible en la zona segura.
- **Capturas de web:** marco `#303030`, recorte a la zona relevante, una anotación en `#A51F28`, difuminar datos sensibles, pie con nombre del proyecto.
- **Entregables:** 6 plantillas SVG editables en `brand/` + exportaciones PNG listas para publicar. No hace falta Figma para mantenerlas.

### 5.3 Pilares y calendario inicial (sin publicación diaria)

| Pilar | Frecuencia sugerida |
|---|---|
| 1. Servicios | 1 publicación / semana |
| 2. Educación | 1 / semana |
| 3. Autoridad técnica | 1 / quincena |
| 4. Soluciones para negocios | 1 / semana |
| 5. Identidad / proceso | 1 / quincena |
| 6. Comercial / cómo contratar | 1 / quincena |

**Calendario de arranque (12 piezas en 4 semanas, 3 por semana):**

| Semana | Piezas |
|---|---|
| 1 | Carrusel "Qué incluye una landing page de Kael Core" · Reel "3 errores que hacen lenta tu web" · Post "Tengo negocio pero no tengo web" |
| 2 | Carrusel "Por qué diseñar móvil primero" · Post "Crear sin fórmulas: qué significa ≠" · Historias + post "Cómo cotizar en 3 pasos" |
| 3 | Carrusel "Web completa vs landing: cuál necesitas" · Reel "Formulario o WhatsApp: cuándo usar cada uno" · Post "Mi web no aparece en Google" |
| 4 | Carrusel "Car Films: del brief a la entrega" (captura real) · Carrusel "Checklist antes de publicar" · Post "Qué incluye el mantenimiento mensual" |

### 5.4 Historias destacadas

| Portada | Contenido real mínimo antes de crearla |
|---|---|
| Servicios | 3 historias: principal, complementarios, entregables |
| Proceso | 3 historias: consulta → propuesta → entrega |
| FAQ | 4 preguntas reales respondidas (las mismas del sitio) |
| Contacto | 1 historia con WhatsApp + 1 con horario/área de atención |
| Kael Core | Manifiesto + base Colombia/remoto + enlace al sitio |
| Precios | Rangos aprobados + qué incluye + qué no |

**Regla:** no crear destacadas vacías. Si no hay contenido real, publicar solo las que estén completas; el perfil se ve más profesional con 3 completas que con 6 vacías.

---

## 6. Conversión y captación de clientes (Etapas 3–4)

### 6.1 Recorrido y optimización por etapa

| Etapa | Fricción actual | Optimización |
|---|---|---|
| Instagram / búsqueda → sitio | Bio no dice claramente qué ofrece; handle dudoso. | Bio comercial + CTA único + enlace con mensaje prellenado. |
| Sitio → servicio | El `h1` es la marca, no la propuesta. | `h1` con "Landing pages y webs a medida para negocios en Colombia". |
| Servicio → cotización | No hay entregables ni precios claros. | Tarjetas con "Qué incluye" y rango; FAQ; botón "Cotizar este servicio". |
| Cotización → conversación | Un solo mensaje genérico. | `wa.me` con texto distinto por servicio y por origen (web/IG). |
| Conversación → presupuesto | Sin guion; se pierde información. | Guion de 3 preguntas + plantilla de propuesta. |
| Presupuesto → anticipo | Sin condiciones por escrito. | Condiciones de la sección 4.5 en la propuesta. |
| Anticipo → desarrollo | Sin hito visible. | Wireframe aprobado + hito intermedio. |
| Desarrollo → entrega | Sin garantía explicada. | 7 días de garantía + documento de uso. |

### 6.2 Mensajes `wa.me` prellenados

Todos parten de `https://wa.me/573012787784?text=` + `encodeURIComponent(texto)`.

| Destino | Texto sugerido |
|---|---|
| Hero | `Hola Kael Core, quiero cotizar una landing page para mi negocio.` |
| Servicio web | `Hola, me interesa el servicio de desarrollo web. ¿Me puedes pasar los precios y plazos?` |
| Servicio UI/UX | `Hola, necesito diseño UI/UX. ¿Cómo trabajan y cuánto cuesta?` |
| Pack 2 landings | `Hola, me interesa el Pack 2 Landing Pages. ¿Qué incluye y cuál es el plazo?` |
| Mantenimiento | `Hola, tengo una web y quiero un plan de mantenimiento. ¿Qué incluye?` |
| Instagram bio | `Hola, vengo desde Instagram. Quiero una web para mi negocio.` |
| FAQ | `Hola, tengo una duda sobre [tema de la FAQ]. ¿Me ayudan?` |

### 6.3 Guiones comerciales

**1. Primer contacto**
> "Hola 👋 soy Kael Core. Gracias por escribir. Para darte un precio real necesito tres datos: (1) qué quieres lograr con la web, (2) si ya tienes dominio y hosting, (3) en qué fecha te gustaría publicar. Con eso te paso una propuesta clara en máximo 1 día hábil."

**2. Respuesta a consultas**
> "Lo que describes se puede resolver con [servicio]. En pocas palabras: [beneficio en una frase]. El alcance incluye [entregables] y el plazo estimado es [plazo], sujeto a disponibilidad. ¿Quieres que te envíe la propuesta escrita con precio y condiciones?"

**3. Envío de presupuesto**
> "Te adjunto la propuesta para [proyecto]. Incluye: [alcance]. No incluye: [exclusiones]. Honorarios: [valor] COP (50% anticipo / 50% entrega). Dominio y hosting se facturan aparte. Plazo: [días] días hábiles después del anticipo y de recibir los textos. Revisiones: 2 rondas. Quedo atento a tus comentarios."

**4. Seguimiento (48–72 h)**
> "Hola [nombre], solo para saber si la propuesta quedó clara o si hay algo que quieras ajustar. Si prefieres otro alcance, lo rearmamos sin compromiso."

**5. Negociación de alcance**
> "Podemos ajustar el alcance sin bajar la calidad. Si quitamos [elemento], el valor pasa a [valor] y el plazo baja a [días]. Si lo mantenemos, el precio se conserva. ¿Cuál opción se ajusta mejor a tu prioridad?"

**6. Confirmación de contratación**
> "Listo, [nombre]. Confirmado [nombre del proyecto] por [valor] COP con entrega estimada el [fecha]. Para iniciar necesito: el 50% del anticipo, los textos/logos en [formato] y el acceso al dominio/hosting (si aplica). Te envío el detalle por escrito y empezamos con el wireframe."

### 6.4 Formulario: decisión condicionada

- **Fase actual (recomendada):** WhatsApp estructurado + FAQ + proceso. Cero backend, cero datos que gestionar, sin política de privacidad obligatoria por formulario.
- **Fase 2 (solo con aprobación):** formulario con nombre, correo, tipo de proyecto, presupuesto y consentimiento explícito. Requiere elegir endpoint (Formspree/Getform/correo propio) y publicar `privacidad.html` + `aviso-legal.html` antes de activarlo. Añadir ambos a `sitemap.xml`.
- **Nunca:** formulario que prometa envío sin proveerlo, ni recolección de datos sin aviso.

### 6.5 Medición sin inventar métricas

- UTM en enlaces de Instagram y en los `wa.me` donde sea posible.
- Planilla mensual simple (fecha, origen, servicio, estado, valor cerrado) llevada por el dueño.
- Lighthouse antes/después en local y en la URL pública; se reportan solo números medidos.
- No se publican "clientes felices", "ventas aumentadas" ni porcentajes sin evidencia.

---

## 7. Requisitos técnicos y metodología (Etapas 4–7)

### 7.1 Inventario

| Capa | Estado |
|---|---|
| Hosting | GitHub Pages, `CNAME` → `kaelcore143.com` |
| Build | Ninguno; HTML/CSS/JS estáticos |
| Dependencias | Google Fonts (3 familias) y Font Awesome 6.6 desde CDN |
| Contenido | `config.js` (fuente editable) + HTML estático espejo |
| Interacciones | `main.js`: render, carrusel, menú, reveal, barra de progreso |
| Imágenes | WebP en `captures/`, PNG sin usar en raíz, SVG placeholder |
| SEO | canonical, robots, sitemap, OG/Twitter, JSON-LD |

**Reglas:** no reescribir el sitio; no introducir frameworks; no añadir dependencias innecesarias; cada sprint termina en un commit reversible; el HTML debe seguir funcionando sin JS.

### 7.2 Etapas y puertas de aprobación

| Etapa | Entregable | Puerta |
|---|---|---|
| 1. Auditoría | Este documento + `AUDITORIA-SEO.md` actualizado | Sin cambios en código |
| 2. Diagnóstico y priorización | Tabla P0–P3 accepted | Aprobación de prioridades |
| 3. Propuesta visual + comercial | Tokens, assets del logo, paquetes y precios | **Aprobación obligatoria antes de CSS** |
| 4. Implementación | Sprints A–E, uno por commit | Aprobación por sprint si es estructural |
| 5. Pruebas | Matriz de dispositivos/navegadores + Lighthouse | Sin errores bloqueantes |
| 6. Correcciones | Ajustes derivados de pruebas | — |
| 7. Evaluación final | Checklist + línea base de métricas medidas | Cierre |

### 7.3 Fichas de cambio (qué, por qué, dónde, resultado esperado)

**Sprint A — Contenido y confianza (sin cambios de estilos)**

| Campo | Detalle |
|---|---|
| Problema | Mensaje videojuego-first, placeholder visible, precios contradictorios, sin FAQ/proceso. |
| Por qué | Es lo que más frena la contratación y cuesta menos corregir. |
| Archivos | `index.html` (nuevas secciones `#process`, `#faq`, reorden de índices), `config.js` (hero, servicios, oferta, FAQ, proceso), `sitemap.xml` si se añaden páginas. |
| Resultado esperado | Un visitante entiende en 5 segundos qué hace Kael Core, ve entregables, precios coherentes y sabe cómo contratar. Sin texto provisional. |

**Sprint B — Sistema del logo (estructural, requiere aprobación)**

| Campo | Detalle |
|---|---|
| Problema | El logo nuevo no está en el sitio y su rojo no es legible sobre el fondo actual. |
| Por qué | Toda la identidad debe derivar de un solo símbolo con variantes accesibles. |
| Archivos | `assets/*` (nuevos), `index.html` (logo del header, `rel=icon`, `og:image`, `twitter:image`), `styles.css` (tamaño/contendor del logo), `config.js` si se reference. `logo.png` se conserva como fallback. |
| Resultado esperado | Mismo símbolo en web, favicon, OG e Instagram; contraste AA en todos los fondos; sin dependencia del archivo de descarga. |

**Sprint C — Tokens, movimiento y rendimiento (estructural, requiere aprobación)**

| Campo | Detalle |
|---|---|
| Problema | Tres rojos activos, `prefers-reduced-motion` reactivado, re-render a los 400 ms, Font Awesome externo. |
| Por qué | Consistencia, accesibilidad real y carga predecible. |
| Archivos | `styles.css` (tokens, botones, tarjetas, media query de movimiento), `main.js` (`LOADING_DELAY`, sprite de iconos, `Escape` en el menú), `index.html` ( etiquetas `<link>`/`<script>` si cambia el sprite). |
| Resultado esperado | Un solo par rojo funcional, animaciones detenidas cuando se pide, contenido visible desde el primer frame, una dependencia externa menos. |

**Sprint D — Contacto y conversión**

| Campo | Detalle |
|---|---|
| Problema | Un solo mensaje genérico de WhatsApp y CTA desordenado. |
| Por qué | Cada origen y servicio merece un mensaje contextual. |
| Archivos | `config.js` (textos de `wa.me` por servicio), `index.html` (CTA del hero y de cada tarjeta), `main.js` (helper `waLink` ya existente). |
| Resultado esperado | Mensajes prellenados por servicio/origen y CTA jerárquico: entender → cotizar. |

**Sprint E — Instagram y plantillas (fuera del sitio)**

| Campo | Detalle |
|---|---|
| Problema | Perfil sin copia comercial definida y sin sistema reutilizable. |
| Por qué | El canal debe parecer extensión del sitio sin trabajo diario. |
| Archivos | `assets/ig-profile.png`, `brand/*.svg`, `PLAN-KAEL-CORE.md` (checklist de publicación). |
| Resultado esperado | Perfil listo para publicar con 12 piezas planificadas y 6 plantillas editables. |

### 7.4 Matriz de pruebas

| Prueba | Qué verificar |
|---|---|
| Responsive | 360, 390, 768, 1024, 1280 px; sin scroll horizontal; CTA flotante no tapa contenido. |
| Navegadores | Chrome, Firefox, Safari, Edge: `backdrop-filter`, `mask-image`, `clip-path`, `100svh`, WebP, animación 3D. |
| Accesibilidad | Lighthouse ≥ 95; navegación por teclado; menú cierra con `Escape`; foco visible; `prefers-reduced-motion` detiene cubo y marquee. |
| Rendimiento | Lighthouse Performance antes/después; sin recursos > 200 KB innecesarios; `LOADING_DELAY = 0`. |
| Enlaces | Todos los `wa.me`, proyectos e Instagram responden; `rel="noopener"` presente; sin `href="#"` funcionales. |
| SEO | `robots.txt` y `sitemap.xml` 200; canonical; OG 1200×630; JSON-LD válido; un solo `h1`. |
| Contenido | Cero `[COMPLETAR`, cero precios contradictorios, cero cifras/testimonios sin confirmar. |
| Consola | Sin errores ni warnings propios. |
| Rollback | Cada sprint reversible con `git revert` sin dejar referencias rotas. |

---

## 8. Resultado esperado — checklist final

- [x] Sitio web con propuesta web-first y mensaje claro en el `h1`.
- [x] Servicios ordenados por prioridad comercial, con entregables y precios coherentes.
- [x] Cero textos provisionales, marcadores internos o urgency falsa.
- [x] FAQ, proceso de trabajo y condiciones de pago publicados.
- [x] Contacto visible: WhatsApp contextual; sin formulario porque no hay backend ni privacidad publicada.
- [x] Logo nuevo aplicado de forma consistente en web, favicon, OG y assets de Instagram (publicación del perfil queda externa).
- [x] Paleta unificada con contraste AA verificado en cada fondo.
- [x] Perfil de Instagram completo, con biografía comercial y enlace único.
- [x] 6 plantillas gráficas reutilizables y calendario inicial de 12 publicaciones.
- [x] Destacadas planificadas solo con contenido real.
- [x] Recorrido Instagram → web → cotización → anticipo → entrega documentado.
- [x] 6 guiones comerciales listos para usar.
- [ ] Pruebas de responsive, accesibilidad, navegadores y SEO ejecutadas con resultados medidos.
- [ ] `AUDITORIA-SEO.md` actualizado con lo que cambió y lo que se conservó.

---

## 9. Decisiones aprobadas (2026-11-27)

Las cinco decisiones fueron respondidas por el dueño antes de aplicar los sprints A y B:

1. **Logo sobre fondo oscuro.** Aprobado: variante clara del `≠` en navbar y reserva de `#A51F28` para fondos claros.
2. **Oferta de 2 landings.** Aprobado: pack permanente a `$600.000` COP, sin urgencia artificial ni precio contradictorio.
3. **Instagram.** Aprobado: conservar `@kaelcore143` en sitio, metadatos y biografía.
4. **Datos y prueba social.** Aprobado: quitar cifras no verificadas y la cita no autorizada; dejar solo «Quedo muy bien» de CarFilms.
5. **Formulario.** Aprobado: fase actual solo WhatsApp con mensajes prellenados; sin backend ni datos que gestionar.

**Estado de aprobaciones:** Sprint B quedó autorizado explícitamente y fue ejecutado. Del Sprint C se aplicaron tokens, movimiento y carga; el sprite local de Font Awesome sigue pendiente. Los sprints D y E quedaron completos en el repositorio; su publicación y medición son acciones externas.

---

*Documento vivo: cada aprobación se registra aquí y dispara el sprint correspondiente. Ningún cambio se aplica en silencio.*
