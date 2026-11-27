# KAEL CORE® — Portfolio

Sitio personal de **Kael Core** — *desarrollo web freelance*.
Identidad: **Industrial Cyber Brutalism** · Concepto: **NOT EQUAL** · Símbolo: **≠**.

## Estructura

| Archivo | Qué contiene |
|---|---|
| `index.html` | Esqueleto semántico y contenido inicial indexable |
| `styles.css` | Diseño: tokens, paleta, tipografía, secciones, responsive |
| `config.js` | **✏️ Todo el contenido editable**: marcas, oferta, servicios, proceso, FAQ, proyectos, testimonios y contacto |
| `main.js` | Renderiza `config.js` + menú, carrusel, progreso y reveal |
| `ascii-lava.js` | Fondo ASCII animado del hero (canvas, sin dependencias) |
| `assets/` | Logo en SVG, variantes accesibles, favicon e imagen OG |
| `brand/` | Plantillas SVG de Instagram, exportadores y guiones comerciales |
| `captures/`, `game-*.png`, `project-placeholder.svg` | Recursos visuales |

## Editar el contenido

Abre `config.js`. No hace falta tocar HTML ni JS.

- `brand` — nombre, titular, descripción, manifiesto y principios.
- `nav` — enlaces del menú.
- `contact` — WhatsApp, Instagram y mensajes prellenados por origen.
- `commitments` — compromisos en vez de cifras no verificadas.
- `services` — tarjetas con `number`, `icon`, `title`, `description` y `deliverables`.
- `offer` — paquete, precio, notas, features y CTA.
- `process` — pasos de contratación.
- `faq` — preguntas y respuestas.
- `projects` — proyectos del masonry (`title`, `image`, `tags`, `link`, `aspect`).
- `testimonials` — **solo testimonios autorizados** (`quote`, `author`, `role`).

### Precio del paquete

```js
offer: {
  badge: "PAQUETE",
  title: "Pack 2 Landing Pages",
  price: "$600.000",
  currency: "COP",
  note: "Diseño a medida · responsive · WhatsApp · SEO básico. Dominio y hosting aparte.",
  features: [ "...", "..." ],
  ctaLabel: "Quiero el Pack 2 Landing Pages",
},
```

Dominio, hosting y mantenimiento se presentan como conceptos separados en la FAQ; no se incluyen en el precio del paquete.

## Logo y assets de marca

El símbolo es un `≠` con trazo rojo profundo `#A51F28` sobre fondo claro.

- `assets/logo-kael-core.svg` — rojo profundo, solo sobre fondos claros.
- `assets/logo-kael-core-light.svg` — crema `#F2F0EA`, para fondos oscuros como la navbar.
- `assets/logo-kael-core-red-on-dark.svg` — rojo accesible `#FF5A55`, alternativa sobre fondo oscuro.
- `assets/favicon.svg`, `assets/favicon-32.png`, `assets/favicon-192.png`, `assets/apple-touch-icon.png`.
- `assets/og-image.png` — tarjeta social de 1200×630.
- `assets/ig-profile.png` — imagen cuadrada de 320×320 para Instagram.

Para regenerar los PNG:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File brand\export-assets.ps1
```

## Instagram

- `brand/CALENDARIO-INSTAGRAM.md`: perfil, biografía, 12 piezas y destacadas.
- `brand/GUIONES-COMERCIALES.md`: 6 guiones de WhatsApp con placeholders.
- `brand/ig-*.svg`: 6 plantillas editables (feed 4:5, cuadrado, reels e historias).
- `brand/export-ig.html`: abre en local y descarga cada plantilla como PNG.

El handle confirmado es `@kaelcore143`. No se publican cifras ni testimonios sin autorización escrita.

## Hero

El fondo es una lámpara de lava ASCII dibujada en canvas con caracteres `.:-=+*#%@` en verde `#B8F23B`, bajo un velo oscuro que mantiene legibles el titular y los labels. Se pausa fuera de pantalla y con la pestaña oculta; con `prefers-reduced-motion` sigue animando al 45% de velocidad porque el movimiento es parte del diseño solicitado.

## Diseño y estados

- **Tokens**: colores, tipografías, espaciados, bordes y movimiento en `:root` de `styles.css`.
- **Contraste**: `#A51F28` se usa solo sobre fondos claros (6,52:1); para texto sobre oscuro se usa `#FF5A55`.
- **Carga**: el HTML ya trae el contenido real; `LOADING_DELAY = 0` y no hay skeletons.
- **Sin datos**: las listas vacías muestran un estado “Sin contenido” cuando aplica.
- **Errores**: cada sección está protegida; si falla el render, permanece el HTML estático.
- **Enlaces**: si falta `contact.whatsapp`, los botones se deshabilitan con `aria-disabled`.

## Accesibilidad

- Skip link, navegación por teclado y cierre del menú con `Escape`.
- Imágenes decorativas con `aria-hidden` y botones con nombres accesibles.
- FAQ con `<details>` nativo.
- Contraste AA en textos sobre fondo oscuro.

## Ver el sitio en local

```bash
python -m http.server 8123
# abre http://localhost:8123
```

## Despliegue

GitHub Pages con dominio personalizado (`CNAME` → `kaelcore143.com`). `robots.txt` referencia `sitemap.xml`.
