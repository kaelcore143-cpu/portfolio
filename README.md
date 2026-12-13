# KAEL CORE® — Portfolio

Sitio personal y comercial de **Kael Core**: *desarrollo web freelance*.
Identidad: **Industrial Cyber Brutalism** · Concepto: **NOT EQUAL** · Símbolo: **≠**.

> **Rama `next-portfolio`:** versión multipágina en Next.js (en desarrollo).
> El sitio en producción sigue saliendo de `main` (estático) hasta el corte de la Fase 7.
> Los archivos `index.html`, `styles.css`, `config.js`, `main.js` y `ascii-lava.js` de la raíz
> pertenecen a esa versión y se eliminan en la Fase 7. No editarlos en esta rama.

## Stack

- **Next.js (App Router) + TypeScript estricto + Tailwind CSS v4.**
- **Export estático** (`output: "export"`) a `out/`, publicado en **GitHub Pages** con el dominio `kaelcore143.com` (`public/CNAME`).
- Sin CDNs: tipografías autoalojadas con `next/font/local` (Space Grotesk, Inter, IBM Plex Mono; licencia OFL) e iconos SVG con `react-icons`.

## Comandos

```bash
npm install         # primera vez
npm run dev         # http://localhost:3000
npm run lint
npm run typecheck
npm run build       # genera out/ (HTML estático listo para Pages)
```

Para revisar el build tal cual se publica: `npx serve out` (o `python -m http.server -d out 8123`).

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Hero ASCII, servicios, manifiesto, proyectos, proceso, resumen de paquetes, FAQ, testimonios. Anchors: `#services`, `#projects`, `#process`, `#offer`, `#faq`, `#testimonials` |
| `/servicios/` | Los 7 servicios con entregables y botón "Cotizar" por WhatsApp |
| `/proyectos/` | Listado de proyectos |
| `/proyectos/[slug]/` | Caso de cada proyecto (se genera uno por proyecto de `projects.ts`) |
| `/paquetes/` | 4 paquetes, tabla comparativa, nota de precios y FAQ de pagos |
| `/contacto/` | WhatsApp, Instagram y proceso |
| `/sitemap.xml` | Generado en el build desde `src/app/sitemap.ts` |

## Editar el contenido

Todo el contenido vive en **`src/content/`** (TypeScript tipado: si falta un campo obligatorio, el build falla en vez de publicar una página rota).

| Archivo | Qué contiene |
|---|---|
| `site.ts` | Marca, menú, contacto y mensajes de WhatsApp por origen, compromisos, cinta, proceso, FAQ y testimonios |
| `services.ts` | Servicios (`number`, `icon`, `title`, `description`, `deliverables`) |
| `offers.ts` | Paquetes, nota de precios (`priceNote`) y filas de la tabla comparativa (`comparisonRows`) |
| `projects.ts` | Proyectos (`slug`, `image`, `tags`, `link`…) |
| `types.ts` | Tipos de todo lo anterior |

- **Testimonios:** solo autorizados por escrito. No se publican cifras ni métricas inventadas.
- **Iconos de servicios:** usa las claves de `src/components/Icon.tsx` (`fa-code`, `fa-gamepad`…). Para uno nuevo, agrégalo allí.
- **WhatsApp:** el número está en `contact.whatsapp`. Si se deja vacío, todos los botones quedan deshabilitados con `aria-disabled`.

### Paquetes y precios

Los precios son **aproximados** y se muestran siempre como "Desde · aprox." con `≈`. Para cambiar uno, edita `price` (texto mostrado) y `priceValue` (solo dígitos, se usa en el JSON-LD) en `src/content/offers.ts`.

| Paquete | Precio aprox. |
|---|---:|
| Emprendedor | $350.000 COP |
| Impulso (recomendado) | $500.000 COP |
| Catálogo | $850.000 COP |
| Web Completa | $1.200.000 COP |

**Dominio y hosting:** todos los paquetes incluyen **hosting** y el **dominio gestionado el primer año**. La renovación anual del dominio (aprox. USD 12–15) queda a cargo del cliente. No volver al texto antiguo de "dominio y hosting aparte".

En los datos estructurados los precios se publican como `PriceSpecification.minPrice` (precio "desde"), nunca como precio cerrado.

### Proyectos publicados

| Proyecto | Tipo | Enlace |
|---|---|---|
| Salupi Crochet | Catálogo artesanal con pedidos por WhatsApp | [salupicrochet.com](https://salupicrochet.com) |
| Car Films | Landing page de estética vehicular | [steticavehicularcarfilms.com](https://steticavehicularcarfilms.com) |
| Café Nōva | Sitio para cafetería artesanal | [Caf-N-va](https://kaelcore143-cpu.github.io/Caf-N-va/) |
| Polarlux Detailing | Landing page de polarizado y PPF en Medellín | [POLARLUX_DETAILING](https://kaelcore143-cpu.github.io/POLARLUX_DETAILING/) |
| Polarisound | Landing page de polarizado para autos y hogares en Medellín | [Polarisound](https://kaelcore143-cpu.github.io/Polarisound/) |

Las capturas viven en `public/captures/` en WebP de 1280×800. Al reemplazar una, conserva el nombre y sube el sufijo `?v=` en `projects.ts` (único lugar donde se referencian). Las rutas se escriben sin barra inicial (`captures/x.webp`); `src/lib/asset.ts` las normaliza para que funcionen en páginas anidadas. Si una captura no carga, se muestra `public/project-placeholder.svg`.

## Estructura del código

```text
src/
  app/            # rutas, layout, globals.css, fuentes, sitemap
  components/     # Header, Footer, tarjetas, tabla, carrusel, animación ASCII…
  content/        # contenido editable (ver arriba)
  lib/            # whatsapp, rutas de assets, SEO/JSON-LD
public/           # assets, capturas, CNAME, robots.txt
```

## Diseño

- **Tokens** (color, tipografía, espaciado, movimiento) en `:root` de `src/app/globals.css`, portado de `styles.css`. También se exponen como utilidades de Tailwind (`bg-obsidian`, `text-brand-red-text`…).
- **Contraste:** `#A51F28` solo sobre fondos claros (6,52:1); para texto sobre oscuro, `#FF5A55`.
- **Hero:** lámpara de lava ASCII en canvas (`src/components/AsciiLava.tsx`), con caracteres `.:-=+*#%@` en verde `#B8F23B`. Se pausa fuera de pantalla y con la pestaña oculta. Con `prefers-reduced-motion` **sigue animando al 45%**: es intencional.
- **Resiliencia** (equivalente al `guard()` anterior): los efectos visuales van dentro de `SafeBoundary`; si fallan, se ocultan solo ellos. Las animaciones de entrada (`.reveal`) solo ocultan contenido mientras `<html>` tenga `js-reveal`; sin JS todo queda visible.

## Accesibilidad

- Skip link, navegación por teclado, menú móvil que se cierra con `Escape` o clic fuera.
- Migas de pan en páginas internas, `aria-current` en el menú.
- FAQ con `<details>` nativo; carrusel con flechas, puntos, teclado y swipe.
- Tabla comparativa con encabezados de fila/columna y texto oculto "Incluido / No incluido".

## SEO

- Metadatos, Open Graph y Twitter por página (`src/lib/seo.ts` → `pageMetadata`).
- JSON-LD: WebSite + Person + Service (todas las páginas), FAQPage (home), OfferCatalog (paquetes), BreadcrumbList y CreativeWork (proyectos).
- `sitemap.xml` generado en el build; `public/robots.txt` lo referencia.

## Despliegue

`.github/workflows/deploy.yml`:

- En cada push o PR: `npm ci` → lint → typecheck → build.
- En push a `main`: además publica `out/` en GitHub Pages.

**Antes del corte (Fase 7):** en GitHub, *Settings → Pages → Build and deployment → Source*, elegir **GitHub Actions**. Mientras siga en "Deploy from a branch", `main` sirve el sitio estático viejo.

- Dominio: https://kaelcore143.com/

## Logo, assets e Instagram

- `public/assets/logo-kael-core*.svg` — variantes del logo (rojo profundo sobre claro, crema sobre oscuro, `#FF5A55` sobre oscuro); favicons, `og-image.png` (1200×630) e `ig-profile.png`.
- Regenerar PNG: `powershell -NoProfile -ExecutionPolicy Bypass -File brand\export-assets.ps1` (escribe en `public/assets/`).
- `brand/`: plantillas SVG de Instagram, calendario y guiones comerciales. El handle es `@kaelcore143`.
