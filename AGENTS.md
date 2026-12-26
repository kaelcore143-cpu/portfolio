# AGENTS.md

Portafolio de KAEL CORE® en **Next.js (App Router) + TypeScript estricto + Tailwind CSS v4**, exportado como HTML estático (`output: "export"`) y publicado en GitHub Pages (`kaelcore143.com`). El contenido y la documentación están en **español**: mantén los textos nuevos en español.

## Comandos

```bash
npm install
npm run dev         # http://localhost:3000
npm run lint
npm run typecheck
npm run build       # genera out/
```

Antes de entregar cualquier cambio deben pasar `lint`, `typecheck` y `build`. CI (`.github/workflows/deploy.yml`) ejecuta los tres en cada push/PR y publica en Pages solo en push a `main`. No hay tests.

## Arquitectura (lo que es fácil pasar por alto)

- **El contenido editable vive en `src/content/*.ts`** (tipado en `types.ts`): marca, menú, contacto y mensajes de WhatsApp, servicios, paquetes y tabla comparativa, proceso, FAQ, proyectos y testimonios. No escribir textos de contenido directamente en los componentes.
- **Export estático:** nada de API routes, middleware, Server Actions, `headers()`/`cookies()` ni imágenes optimizadas por servidor (`images.unoptimized`). Las rutas dinámicas necesitan `generateStaticParams` y `dynamicParams = false`. `trailingSlash: true`: los enlaces internos terminan en `/`.
- **Rutas de assets:** el contenido guarda rutas relativas (`captures/x.webp?v=…`). Pásalas siempre por `asset()` de `src/lib/asset.ts`; sin la barra inicial se rompen en páginas anidadas.
- **Resiliencia (antes `guard()`):** los componentes visuales de cliente van dentro de `SafeBoundary`; si fallan, desaparecen solo ellos. `AsciiLava` atrapa sus propios errores dentro del bucle de animación. Las animaciones `.reveal` solo ocultan contenido mientras `<html>` tenga `js-reveal` (ver `src/lib/reveal-boot.ts`): sin JS todo debe seguir visible. No añadir estados de carga ni skeletons.
- **Sin CDNs:** fuentes autoalojadas con `next/font/local` en `src/app/fonts/` (OFL) e iconos SVG con `react-icons` mapeados en `src/components/Icon.tsx`. No volver a Google Fonts ni Font Awesome.
- **SEO:** metadatos por página con `pageMetadata()` de `src/lib/seo.ts` (repite Open Graph completo porque Next lo combina de forma superficial). JSON-LD en `src/lib/seo.ts`. El sitemap se genera desde `src/app/sitemap.ts`: si agregas una ruta, agrégala ahí.

## Reglas de negocio

- **Precios aproximados:** se muestran siempre como "Desde · aprox." con `≈`. En JSON-LD van como `PriceSpecification.minPrice`, nunca como precio cerrado. Cambiar `price` y `priceValue` juntos en `offers.ts`.
- **Dominio y hosting:** todos los paquetes incluyen hosting y el dominio gestionado el primer año; la renovación desde el segundo año la paga el cliente. No volver a "dominio y hosting aparte".
- **Testimonios, cifras y métricas:** solo con autorización escrita. No inventar.
- Si falta `contact.whatsapp`, los botones quedan con `aria-disabled` (lo hace `src/lib/whatsapp.ts`).

## Caché de imágenes

Las capturas llevan `?v=YYYYMMDDx` solo en `src/content/projects.ts`. Al reemplazar una imagen, conserva el nombre de archivo y sube el token.

## Diseño

- Tokens en `:root` de `src/app/globals.css` (portado del `styles.css` original); colores también expuestos como utilidades de Tailwind en `@theme`.
- Contraste: `#A51F28` solo sobre fondos claros; texto sobre oscuro con `#FF5A55`.
- El hero ASCII anima al 45% de velocidad incluso con `prefers-reduced-motion`: es intencional, no "arreglarlo" a parada total.
- Paleta v2: obsidiana, gris máquina, rojo (`#FF5A55` / `#A51F28`), carmesí de la bufanda (`--crimson: #6F1420`, `--crimson-bright`) y verde ácido. Cada paquete tiene su color vía `data-pack` (`--pack`, `--pack-glow`).
- Marca en `src/components/brand.tsx`: `GlitchMark` (≠ vectorial), `Wordmark` y `Pose` (mascota K-01 en SVG). La mascota acompaña cada sección vía la prop `pose` de `SectionHeading` y `PageHero`; cada paquete define su `pose` en `offers.ts`.
- Mascota K-01 en SVG: `<Pose name="saludo" />` (`src/components/brand.tsx`) carga `public/assets/mascota/k01/<pose>.svg`. Son 28 poses: 10 vectorizadas de la hoja original, 14 nuevas armadas con las mismas piezas y 4 niveles de poder (`nivel1`…`nivel4`), uno por paquete; cada archivo incluye su animación CSS y respeta `prefers-reduced-motion`. Los SVG y `src/components/mascot/k01-data.ts` se generan con `brand/mascota/generador/construir_k01.py` (instrucciones al inicio del script): no editarlos a mano. Hoja de poses en `/mascota/` (sin indexar, fuera del sitemap).
- Paquetes = niveles de poder: `level` (1–4) en `offers.ts` llena el `PowerMeter` y la K-01 gana energía con cada nivel. Si cambia el orden de los paquetes, cambiar `level` y `pose` juntos.
- Sitios de ejemplo por paquete en `public/ejemplos/<id>/index.html` (HTML propio, sin Next), mostrados con `PackDemo`. Son negocios ficticios y lo dicen en su pie; llevan `noindex` y sus botones solo muestran un aviso. Cada ejemplo muestra únicamente lo que incluye su paquete: si cambia el alcance en `offers.ts`, actualizar el ejemplo. Fuentes locales con licencia OFL en `public/ejemplos/fonts/`.
- Tarjetas de `/servicios/`: cada servicio tiene su escena animada (campo `art` en `services.ts`: imagen + pose), una tarjeta por fila y alternando de lado. Solo se ven en PC (≥861 px); en celular no se muestran ni se descargan. Se generan con `brand/mascota/generador/escenas_servicios.py` (videojuegos: `escena_videojuegos.py`).
- Hero: el protagonista es el título; no volver a poner un párrafo debajo. `brand.description` queda solo para metadatos.
- Poses `eager`: llevan `fetchPriority="low"` para que React no las precargue en todas las páginas (aviso "preloaded but not used").
- Glitch: sin cortes automáticos en bucle (se percibían como errores). Solo el ≠ estático y transiciones suaves.
- Efectos con mouse (spotlight `.fx-spot`, inclinación `.fx-tilt`, halo del cursor) y ráfaga de ≠ al pulsar viven en `src/components/Juice.tsx`; en táctil solo corre la ráfaga. Con movimiento reducido se apagan todos los bucles (sección 28 de `globals.css`).

## Assets de marca

- Logos, favicons y OG en `public/assets/`; capturas WebP 1280×800 en `public/captures/`.
- Regenerar PNG (PowerShell): `powershell -NoProfile -ExecutionPolicy Bypass -File brand/export-assets.ps1` (escribe en `public/assets/`).
- `brand/`: plantillas de Instagram y guiones comerciales (material de marketing, fuera del sitio). `brand/legacy/`: imágenes sueltas del sitio anterior (incluye capturas de juegos para la futura Fase 5).

## Otros documentos

- `README.md`: guía de edición (fuente de verdad para la estructura).
- `PLAN-MIGRACION-NEXT.md`: plan y estado de la migración.
- `PLAN-KAEL-CORE.md`, `AUDITORIA-SEO.md`: registros históricos, no instrucciones.
