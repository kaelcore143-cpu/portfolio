# Plan de migración: portafolio KAEL CORE® → Next.js (handoff para Claude)

> **Propósito de este documento:** dejar todo el contexto, decisiones, plan completo y estado real del trabajo para que otro agente (Claude) pueda continuar sin perder información.
>
> **Fecha de corte:** 2026-12-12  
> **Repo:** `/home/robert/Escritorio/Proyectos/portfolio`  
> **Rama de trabajo:** `next-portfolio` (creada desde `main`)  
> **Rama de producción actual (sitio vivo):** `main` (GitHub Pages, dominio `kaelcore143.com`)  
> **Autor del estado:** agente OpenCode (sesión previa) + verificación directa sobre el filesystem

---

## 1) Objetivo

Migrar el sitio estático de KAEL CORE® (single-page, sin build) a un sitio multipágina más grande y profesional, manteniendo el hosting en **GitHub Pages** (export estático), para:

- Mostrar mejor los servicios y paquetes (con precios orientativos).
- Tener páginas reales por proyecto (`/proyectos/[slug]`).
- Agregar una vitrina técnica (`/lab`) de proyectos no-web.
- Integrar una mascota ilustrada (generada con IA) para dar personalidad.
- Mejorar la presentación profesional para postulación a trabajos.
- Mantener el contenido en **español** (salvo acentos puntuales como "TECH STACK").

## 2) Alcance inmediato acordado (LO QUE SE PIDIÓ HACER AHORA)

El usuario pidió explícitamente:

> **"aplica la fase 1 a 3 y paras"**

Por lo tanto, el trabajo inmediato es **solo Fases 1–3**. No avanzar a Fase 4+ salvo que el usuario lo pida después.

---

## 3) Decisiones acordadas (no cambiar sin consultar)

### Stack / despliegue
- **Next.js (App Router) + TypeScript estricto + Tailwind CSS**.
- **Export estático** para GitHub Pages: `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`.
- **Hosting:** GitHub Pages (NO Vercel). Dominio `kaelcore143.com` (CNAME) se mantiene.
- El sitio actual en `main` sigue en vivo hasta el corte final (Fase 7). La migración se hace en `next-portfolio`.

### Contenido / idioma / marca
- Contenido y docs en **español** (coherente con el repo). Se permite "TECH STACK" como etiqueta/acento en inglés.
- No publicar cifras, métricas ni testimonios sin autorización escrita (regla existente del repo).
- `#A51F28` solo sobre fondos claros; usar `#FF5A55` para texto sobre fondos oscuros (regla de contraste del proyecto).
- La animación ASCII del hero corre al 45% de velocidad incluso con `prefers-reduced-motion` — **intencional**, no "arreglarla" a parada total.

### Paquetes / precios (valores iniciales APROXIMADOS, editables)
Precios en COP, marcados como **aprox**. El usuario dijo: "coloca los que dijiste y más adelante hacemos los cambios".

| Paquete | Precio aprox | Resumen |
|---|---:|---|
| Emprendedor | $350.000 COP | Landing 1 página + SEO básico + WhatsApp |
| **Impulso** | $500.000 COP | Landing + enlaces a todas las redes sociales |
| Catálogo | $850.000 COP | Catálogo con categorías/búsqueda/pedidos por WhatsApp |
| Web Completa | $1.200.000 COP | Sitio 3–5 páginas, varias secciones |

- El antiguo "Pack 2 Landing Pages $600.000" se **reemplaza** por estos combos.
- Los precios deben mostrarse como aproximados y con nota de que escalan según complejidad.

### Dominio / hosting (copy comercial)
- **Dominio gestionado + incluido el primer año** (la renovación anual queda a cargo del cliente, aprox. USD 12–15).
- **Hosting incluido** (gratis vía GitHub Pages).
- Hay que actualizar el copy que hoy dice "Dominio y hosting aparte" en FAQ / README / JSON-LD.

### Servicio de videojuegos
- Motor: **Godot** (NO GDevelop). Actualizar donde corresponda (ya actualizado en `src/content/services.ts`).

### Mascota (Fase 4, NO en alcance actual)
- Ilustraciones generadas con IA, estilo bloqueado por prompt (paleta `#A51F28` / `#FF5A55` / `#F2F0EA`, coherente con la marca).
- Poses previstas: **saludo / señalando / trabajando / pensando / invitando / despidiéndose**.

### Sección Tech Stack (Fase 6, NO en alcance actual)
- Etiqueta en español con acento "TECH STACK".
- Categorías: Frontend, Backend, Bases de datos, IA y tiempo real, 3D y juegos (Three.js, Godot), Herramientas (incl. GitHub Actions).
- Clasificación por **niveles de uso** (sin porcentajes).

### `/lab` — vitrina técnica (Fase 5, NO en alcance actual)
- Tarjetas sin links por ahora (repos privados).
- Usar `public/project-placeholder.svg` como imagen.
- 5 proyectos: **A.R.C.O, R.O.Y CRM, R.O.Y Assistant, lobo-vivo-kopo, configurador Firpol**.

### Otros ajustes acordados (distribuidos en fases)
- Corregir numeración de secciones (hoy aparece `(002)` después de `(003)`, etc.).
- Unificar marquee en inglés a español.
- Quitar CDNs (Font Awesome → iconos inline/SVG; Google Fonts → `next/font`).

---

## 4) Plan completo por fases (con estado)

### Fase 1 — Scaffold + base técnica + home portada  (**HECHA** — ver §12)
**Objetivo:** proyecto Next.js funcionando, export estático, tokens de diseño migrados, home renderizando con los anchors existentes.

**Estado:** PARCIAL.
- [x] Rama `next-portfolio` creada.
- [x] Scaffold de config escrito (`package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, `.gitignore`).
- [x] Dependencias instaladas (`npm install` completado; `node_modules` presente).
- [x] Assets estáticos movidos a `public/` (`assets/`, `captures/`, `CNAME`, `project-placeholder.svg`, `robots.txt`, `sitemap.xml`).
- [ ] Crear `src/app/layout.tsx` (metadata, fuentes con `next/font`, estructura HTML base).
- [ ] Crear `src/app/globals.css` (o equivalente) migrando tokens de `styles.css` (`:root`) a CSS variables / tema Tailwind v4.
- [ ] Portar la home a `src/app/page.tsx` con los anchors existentes intactos (`#services`, `#projects`, `#faq`, `#process`, `#contact`/contacto según markup final).
- [ ] Portar la animación `ascii-lava.js` como componente cliente (`"use client"`), respetando 45% bajo `prefers-reduced-motion`.
- [ ] Portar interacciones de `main.js` (menú móvil, reveal, carrusel, progreso) como componentes cliente; preservar el patrón de resiliencia (no romper la página si falla un efecto).
- [ ] Crear workflow de GitHub Actions (lint → typecheck → build → upload/deploy Pages). **No existe `.github/` todavía.**
- [ ] Verificar `npm run lint`, `npm run typecheck`, `npm run build` (export a `out/`).

### Fase 2 — Contenido tipado + páginas internas  (**HECHA** — ver §12)
**Objetivo:** `config.js` migrado a módulos TS tipados; páginas `/servicios`, `/proyectos`, `/proyectos/[slug]`, `/contacto`; sin CDNs.

**Estado:** PARCIAL (adelantado el modelo de contenido; faltan páginas/componentes).
- [x] Tipos de contenido: `src/content/types.ts`.
- [x] Contenido de sitio: `src/content/site.ts` (brand, nav, contact, commitments, marquee, process, faq, testimonials). **Ya incluye copy de dominio/hosting actualizado y FAQ de precios/paquetes actualizada.**
- [x] Servicios: `src/content/services.ts` (7 servicios; **GDevelop → Godot** ya aplicado).
- [x] Paquetes/ofertas: `src/content/offers.ts` (4 combos con precios aprox + `priceNote`).
- [x] Proyectos: `src/content/projects.ts` (5 proyectos + `getProject(slug)`).
- [x] Utilidad WhatsApp: `src/lib/whatsapp.ts` (`waLink`, `waProps`).
- [ ] Página `/servicios` (lista de servicios).
- [ ] Página `/proyectos` (listado).
- [ ] Página `/proyectos/[slug]` con `generateStaticParams()`.
- [ ] Página `/contacto`.
- [ ] Reemplazar Font Awesome (CDN en el sitio viejo) por iconos inline/SVG o `react-icons` (ya instalado) usados como componentes.
- [ ] Reemplazar Google Fonts por `next/font` (Space Grotesk, Inter, IBM Plex Mono).
- [ ] Componentes UI base (Header/Nav, Footer, SectionHeading, ProjectCard, ServiceCard, PackCard, WhatsApp CTA, etc.).

### Fase 3 — Paquetes + precios + copy dominio/hosting  (**HECHA** — ver §12)
**Objetivo:** página `/paquetes` con 4 combos, tabla comparativa, precios "aprox" visibles, y copy de dominio/hosting coherente.

**Estado:** PARCIAL (datos listos; falta UI/página y updates de docs/JSON-LD).
- [x] Datos de paquetes definidos en `src/content/offers.ts` (4 combos, `price`/`priceValue`/`idealFor`/`features`/`waMessage`).
- [x] FAQ actualizada en contenido TS para reflejar paquetes + dominio/hosting incluido.
- [ ] Crear página `/paquetes` con las 4 tarjetas + tabla comparativa + nota de escalado (`priceNote`).
- [ ] Mostrar claramente "precio aproximado / desde" (no presentar como precio cerrado).
- [ ] Actualizar `README.md` (hoy describe el sitio estático viejo: `config.js`, `main.js`, `python -m http.server`, etc.) para reflejar el nuevo flujo Next.js y la política de dominio/hosting/precios.
- [ ] Portar JSON-LD (Organization/ProfessionalService/FAQ/Offers según corresponda) al `layout`/páginas de Next, con copy de dominio/hosting correcto.
- [ ] **Parar y reportar** al completar Fase 3.

### Fase 4 — Mascota (ilustraciones IA)  (**PENDIENTE, fuera de alcance actual**)
- Generar/definir set de ilustraciones de la mascota con prompt de estilo bloqueado (paleta `#A51F28/#FF5A55/#F2F0EA`).
- Poses: saludo, señalando, trabajando, pensando, invitando, despidiéndose.
- Integrar en home/paquetes/contacto/404 (según diseño).
- Optimizar assets (SVG/WEBP) y ubicarlos en `public/`.

### Fase 5 — `/lab` vitrina técnica  (**PENDIENTE**)
- Crear página `/lab` con tarjetas de: A.R.C.O, R.O.Y CRM, R.O.Y Assistant, lobo-vivo-kopo, configurador Firpol.
- Sin links externos (repos privados) por ahora.
- Imagen: `project-placeholder.svg` (o capturas cuando existan).
- Copy breve por proyecto (problema/qué hace/stack), sin métricas inventadas.

### Fase 6 — Profesionalización / empleo  (**PENDIENTE**)
- Sección "TECH STACK" (español + acento): Frontend, Backend, Bases de datos, IA y tiempo real, 3D y juegos (Three.js, Godot), Herramientas (incl. GitHub Actions). Niveles de uso, sin porcentajes.
- Corregir numeración de secciones (`(00x)` consistente).
- Unificar marquee a español.
- Revisar accesibilidad/SEO/metadata/OG.
- Pulir copy para perfil profesional (sin inventar experiencia/cifras).

### Fase 7 — Cutover / limpieza  (**PENDIENTE**)
- Configurar GitHub Pages para desplegar desde GitHub Actions (branch/workflow) y validar `CNAME`/dominio.
- Merge de `next-portfolio` a `main` (o cambiar rama de Pages) cuando esté validado.
- Eliminar archivos estáticos viejos del root (`index.html`, `styles.css`, `config.js`, `main.js`, `ascii-lava.js`) y assets sueltos obsoletos cuando ya no se usen.
- Actualizar `AGENTS.md` para reflejar el nuevo stack/comandos/arquitectura.
- Actualizar `README.md` final.

---

## 5) Estado real verificado (filesystem / git)

### Git
- Rama actual: `next-portfolio`.
- `git status --short` muestra:
  - `D` (staged/unstaged deletions en working tree vs index según estado) para assets movidos a `public/`: `CNAME`, `assets/*`, `captures/*`, `project-placeholder.svg`, `robots.txt`, `sitemap.xml`.
  - `??` sin rastrear: `.gitignore`, `AGENTS.md`, `eslint.config.mjs`, `next.config.ts`, `package-lock.json`, `package.json`, `postcss.config.mjs`, `public/`, `src/`, `tsconfig.json`.
- **No hay commits nuevos** en esta rama respecto del arranque de la migración (todo está sin commitear).
- Archivos legacy rastreados que siguen en root (intactos): `index.html`, `styles.css`, `config.js`, `main.js`, `ascii-lava.js`, `README.md`, `PLAN-KAEL-CORE.md`, `AUDITORIA-SEO.md`, `brand/`, `game-crazy-intense.png`, `game-dinoruta.png`, `logo.png`.

### Estructura nueva creada
```text
src/
  content/
    types.ts        # tipos de contenido
    site.ts         # brand/nav/contact/commitments/marquee/process/faq/testimonials
    services.ts     # 7 servicios (Godot)
    offers.ts       # 4 paquetes (precios aprox) + priceNote
    projects.ts     # 5 proyectos + getProject()
  lib/
    whatsapp.ts     # waLink() + waProps()
public/
  assets/*          # logos/favicons/og movidos
  captures/*        # capturas webp movidas
  CNAME
  project-placeholder.svg
  robots.txt
  sitemap.xml
```

### Archivos de config creados
- `package.json` (scripts: `dev`, `build`, `lint`, `typecheck`; deps next/react/react-dom/react-icons; devDeps TS/tailwind/eslint/typescript-eslint).
- `next.config.ts` (export estático, trailingSlash, images unoptimized).
- `tsconfig.json` (strict, `@/* -> ./src/*`).
- `postcss.config.mjs` (`@tailwindcss/postcss`).
- `eslint.config.mjs` (typescript-eslint flat config, ignores `.next/out/node_modules/public/next-env.d.ts`).
- `.gitignore`.

### Lo que NO existe aún (importante)
- `src/app/` (no hay `layout.tsx`, `page.tsx`, `globals.css`).
- `src/components/`.
- `.github/workflows/*` (no CI/deploy).
- Páginas `/servicios`, `/proyectos`, `/proyectos/[slug]`, `/contacto`, `/paquetes`, `/lab`.
- Ninguna migración de estilos/componentes/interacciones del sitio viejo a React.

---

## 6) Contenido ya modelado (decisiones incorporadas en los TS)

- **Godot** en servicios (`src/content/services.ts`, servicio 07 "Videojuegos Web").
- **4 paquetes** con precios aprox y `priceValue` numérico para JSON-LD (`src/content/offers.ts`): Emprendedor 350000, Impulso 500000, Catálogo 850000, Web Completa 1200000.
- **Dominio/hosting incluido** reflejado en FAQ (`src/content/site.ts`): "dominio gestionado el primer año y hosting"; renovación anual dominio aprox USD 12–15 a cargo del cliente.
- **FAQ de precios** actualizada a rango de paquetes (no el texto viejo de "$250.000–$450.000 landing genérica").
- **Marquee en español** en el contenido (`NOT EQUAL`, `DISEÑO CLARO`, `CÓDIGO PRECISO`, `WEB QUE CONVIERTE`).
- **Nav** apunta a rutas nuevas + anchors de home: `/servicios/`, `/proyectos/`, `/paquetes/`, `/#process`, `/#faq`.
- **Proyectos** conservan los 5 del sitio actual con `slug`, `image` bajo `captures/...` (rutas relativas al `public/`), y metadatos.
- **Contact** centraliza mensajes de WhatsApp por origen (hero/servicios/faq/paquetes/contacto/instagram).

## 7) Reglas y restricciones a respetar (del repo + del acuerdo)

1. **Solo Fases 1–3 por ahora.** Parar y reportar al terminar Fase 3.
2. **No borrar** los archivos estáticos viejos del root hasta Fase 7.
3. **No inventar** cifras, métricas ni testimonios.
4. **Español** en contenido/UI/docs nuevos.
5. **Contraste:** `#A51F28` solo en fondos claros; `#FF5A55` en fondos oscuros.
6. **Hero ASCII:** 45% de velocidad incluso con `prefers-reduced-motion` (intencional).
7. **Accesibilidad/resiliencia:** si se porta el patrón de `guard()`/resiliencia, una falla de animación/componente no debe dejar la página en blanco.
8. **Precios "aprox"** visibles; nunca presentarlos como cerrados.
9. **Godot**, no GDevelop.
10. **Dominio/hosting:** incluido (dominio 1er año gestionado; hosting incluido). No volver al copy "dominio y hosting aparte".
11. **Cache-bust `?v=`**: la regla legacy aplica a assets estáticos referenciados manualmente; en Next, al mover a `public/` y referenciar desde contenido TS, mantener el versionado donde ya exista (p. ej. capturas con `?v=20261130d`) y ser consistente.
12. **GitHub Pages**: export estático, sin features que requieran servidor (no SSR runtime, no API routes runtime, no image optimization server-side).

## 8) Checklist concreto para completar Fases 1–3 (siguiente agente)

### Fase 1 (terminar)
- [ ] Crear `src/app/globals.css` con tokens migrados de `styles.css` (`:root`: colores, tipografías, espaciado, motion). Mantener la identidad visual.
- [ ] Configurar Tailwind v4 (tema/tokens) acorde a los tokens existentes.
- [ ] Crear `src/app/layout.tsx`:
  - metadata/OG/Twitter/robots con base en `index.html` actual.
  - `next/font` para Space Grotesk, Inter, IBM Plex Mono.
  - `<html lang="es">`.
  - JSON-LD (Organization/ProfessionalService + FAQ/Offers) con copy actualizado (dominio incluido 1er año, hosting incluido; precios aprox).
- [ ] Crear `src/app/page.tsx` (home) portando la estructura de `index.html` y usando datos de `src/content/*`.
- [ ] Componentes cliente necesarios: hero ASCII (`ascii-lava` portado), menú móvil, reveal/animaciones de entrada, carrusel de proyectos, barra de progreso/indicadores si aplica.
- [ ] Asegurar anchors de home: `#services`, `#projects`, `#process`, `#faq`, `#contact` (o el id que se defina; mantener compatibilidad con nav).
- [ ] Workflow `.github/workflows/deploy.yml` (o similar): install → lint → typecheck → build → configure/upload/deploy Pages. Incluir `CNAME` en `public/` (ya está).
- [ ] `npm run lint && npm run typecheck && npm run build` en verde.

### Fase 2 (completar)
- [ ] Componentes compartidos: Header, Footer, CTA WhatsApp, cards (servicio/proyecto/paquete), sección heading.
- [ ] `/servicios` (page).
- [ ] `/proyectos` (listado).
- [ ] `/proyectos/[slug]` con `generateStaticParams()` desde `projects`.
- [ ] `/contacto` (con CTA WhatsApp/Instagram, mensajes de `contact.messages`).
- [ ] Reemplazar Font Awesome por iconos (React Icons / SVG inline). Mapear los iconos usados: code, window-maximize, pen-ruler, gauge-high, list, rotate, gamepad, whatsapp, instagram, arrow-right, bars/x, etc.
- [ ] Confirmar que no quedan CDNs de fonts/icons.

### Fase 3 (completar y parar)
- [ ] `/paquetes` con 4 cards + tabla comparativa + `priceNote` + CTA por paquete (WhatsApp con mensaje del pack).
- [ ] Etiquetar precios como "aprox." / "desde" de forma visible.
- [ ] Actualizar `README.md` al nuevo stack (Next.js, comandos, estructura `src/content`, deploy GH Actions, regla de precios/dominio).
- [ ] Revisar JSON-LD/precios/copy dominio en layout.
- [ ] Ejecutar lint/typecheck/build. Reportar resultado y detenerse.

## 9) Comandos útiles

```bash
# instalar (ya hecho, pero por si acaso)
npm install

# desarrollo
npm run dev

# validación
npm run lint
npm run typecheck
npm run build   # genera out/ (export estático)
```

> Nota: el `package.json` viejo del sitio estático tenía `npm test` fallando por diseño; en esta rama fue reemplazado por el `package.json` de Next. No usar el flujo viejo (`python -m http.server`) para validar la nueva versión.

## 10) Riesgos / notas para el siguiente agente

- **Tailwind v4** está instalado (`@tailwindcss/postcss` + `tailwindcss@^4`). La configuración de tema en v4 se hace principalmente por CSS (`@theme`) y no por `tailwind.config.js` clásico; confirmar el enfoque antes de crear archivos innecesarios.
- **Next 16 / React 19 / TS 6 / ESLint 10** son versiones recientes (según `package.json`). Ajustar configs si hay incompatibilidades menores.
- Hay archivos en root que son legacy rastreados (`game-crazy-intense.png`, `game-dinoruta.png`, `logo.png`) además de los movidos a `public/`; no borrarlos en Fases 1–3.
- `public/` fue creado moviendo assets; el git status los muestra como deletions + untracked `public/`. Conviene hacer un commit atómico más adelante, pero **no commitear** sin que el usuario lo pida.
- El `index.html` viejo contiene JSON-LD, meta OG/Twitter y markup de referencia; usarlo como fuente para portar metadata/estructura.
- `styles.css` (1010 líneas) es la fuente de verdad visual: tokens, layout, componentes, responsive, motion. Portarlo con cuidado para no perder la identidad.
- `ascii-lava.js` y `main.js` contienen comportamiento que debe pasar a componentes cliente; mantener la regla de no romper el render si algo falla.
- Los proyectos/capturas ya referencian rutas tipo `captures/...` (sin `/` inicial en el contenido actual). Al renderizar en Next, normalizar a `/captures/...` o usar un helper para evitar rutas rotas.
- El copy de FAQ en `site.ts` ya fue actualizado para Fase 3 (dominio/hosting incluido, precios de paquetes). El `README.md` **todavía** tiene el copy viejo y debe actualizarse en Fase 3.

## 11) Definición de "hecho" para el alcance actual

Se considera completado el pedido actual cuando:

1. Fases 1–3 implementadas.
2. `npm run lint`, `npm run typecheck`, `npm run build` pasan.
3. Existen rutas: `/`, `/servicios/`, `/proyectos/`, `/proyectos/[slug]/`, `/paquetes/`, `/contacto/`.
4. Home conserva anchors (`#services`, `#projects`, `#process`, `#faq`).
5. Precios mostrados como aproximados; dominio/hosting copy actualizado (FAQ/README/JSON-LD).
6. Sin CDNs de Font Awesome/Google Fonts.
7. El agente se detiene y reporta (no inicia Fase 4).

---

## 12) Estado tras la sesión de Claude (2026-12-12) — Fases 1–3 completadas

Verificado: `npm run lint`, `npm run typecheck` y `npm run build` en verde desde cero; 13 páginas exportadas a `out/`
(incluye `/`, `/servicios/`, `/proyectos/`, 5 × `/proyectos/[slug]/`, `/paquetes/`, `/contacto/`, `404`, `sitemap.xml`).
Revisión visual en 1440 px y 390 px sin errores de consola. Sin CDNs (cero referencias a Google Fonts / Font Awesome).

### Qué se hizo
- `src/app/globals.css`: `styles.css` portado (tokens, componentes, responsive, motion) + `@theme` de Tailwind v4 con los colores de marca + estilos de las piezas nuevas.
- Fuentes con `next/font/local` (archivos OFL de Fontsource en `src/app/fonts/`, con subconjunto latin-ext para la "ō"). Se eligió local en vez de `next/font/google` para que el build no dependa de la red.
- `layout.tsx`: metadata/OG/Twitter/robots/iconos, `lang="es"`, JSON-LD base (WebSite, Person, 7 Service).
- Home con todos los anchors (`#services`, `#projects`, `#process`, `#offer`, `#faq`, `#testimonials`) y numeración de secciones corregida y consecutiva (001–008).
- Componentes cliente: `AsciiLava` (45% con reduced-motion, se detiene en silencio si falla), `SiteHeader` (menú móvil), `PageEffects` (progreso + reveal), `TestimonialsCarousel`, `ProjectImage` (respaldo al placeholder). `SafeBoundary` reemplaza a `guard()`.
- Reveal resiliente: solo oculta contenido si `<html>` tiene `js-reveal` (script mínimo en `<head>`, que se retira a los 3 s si React no montó).
- Páginas `/servicios/`, `/proyectos/`, `/proyectos/[slug]/` (`generateStaticParams` + `dynamicParams = false`), `/contacto/`, `/paquetes/`, `not-found`.
- `/paquetes/`: 4 tarjetas ("Desde · aprox." + `≈`), Impulso como recomendado, tabla comparativa (`comparisonRows` en `offers.ts`), `priceNote`, FAQ de precios/pagos.
- JSON-LD: OfferCatalog con `PriceSpecification.minPrice` (precio "desde", no cerrado), FAQPage, BreadcrumbList, CreativeWork.
- `src/app/sitemap.ts` reemplaza a `public/sitemap.xml` (incluye todas las rutas).
- `.github/workflows/deploy.yml`: CI en todo push/PR; deploy a Pages solo en push a `main`.
- `eslint.config.mjs`: ignora los archivos legacy de la raíz (si no, el lint fallaba por `config.js`).
- README reescrito para el nuevo flujo. `public/.nojekyll` agregado.

### Cambios menores respecto del sitio viejo (a propósito)
- Varios bordes del CSS viejo estaban escritos como `border: var(--color-border-soft)` (solo color) y no se pintaban; ahora son `1px solid` (separadores de FAQ, compromisos, tarjetas de proyecto).
- El menú móvil desplegado tenía fondo transparente; ahora es opaco.
- Las tarjetas de proyecto enlazan a su página de caso y además al sitio en vivo.

### Pendiente de decisión del usuario
- Tabla comparativa: dos filas son supuestos (marcados con "(supuesto)" en `offers.ts`): que Catálogo y Web Completa también incluyen "enlaces a todas tus redes", y que Web Completa incluye "testimonios o galería".
- Diferenciación Emprendedor vs Impulso (+$150.000 solo por enlaces a redes y una sección de testimonios/galería).
- `AGENTS.md` sigue describiendo el sitio estático; se actualiza en la Fase 7 según el plan.
- Nada está commiteado: entregado como parche/zip para que el usuario revise y haga el commit.

### Siguiente: Fase 4 (mascota) — NO iniciada, a la espera de instrucción.

---

## 13) Fase 7 — corte (preparado 2026-12-13)

- Usuario ya cambió *Settings → Pages → Source* a **GitHub Actions**.
- Eliminados de la raíz: `index.html`, `styles.css`, `config.js`, `main.js`, `ascii-lava.js` (quedan en el historial de git).
- `game-crazy-intense.png`, `game-dinoruta.png`, `logo.png` movidos a `brand/legacy/` (no los usa el sitio; los de juegos sirven para la Fase 5).
- `eslint.config.mjs` ya no ignora archivos legacy. `AGENTS.md` y `README.md` reescritos para Next.
- Pendiente: merge `next-portfolio` → `main` (el workflow publica) y verificación en producción.
- Fases 4 (mascota) y 5 (juegos) quedan para después del corte.
