# AGENTS.md

Static single-page site (KAEL CORE® portfolio). No build, no dependencies, no lint, no tests — `npm test` fails by design and `package.json` is vestigial. Content and docs are written in **Spanish**; keep new text in Spanish to match.

## Run locally

```bash
python -m http.server 8123   # http://localhost:8123
```

There is nothing to compile or bundle. Deployment is GitHub Pages (`CNAME` → `kaelcore143.com`); no CI workflows exist.

## Architecture (the parts that are easy to miss)

- **`config.js` is the single source of editable content** (brand, nav, offer, services, process, FAQ, projects, testimonials, contact). Edit content there, not in `index.html`.
- **`index.html` carries real static content too** — it must stay in sync with `config.js` so the page remains complete and indexable without JavaScript. In particular the five project cards are duplicated: changing a project in `config.js` requires the matching static card update in `index.html`.
- **Scripts are classic non-module scripts** loaded in order: `config.js` (global `const CONFIG`) → `main.js` → `ascii-lava.js`. Don't introduce `import`/`export` or `type="module"`.
- **Every render in `main.js` is wrapped in `guard()`**: on error the static HTML stays visible and nothing is shown to the visitor. Preserve this pattern — never let a render failure blank a section.
- `ascii-lava.js` is a dependency-free canvas animation for the hero background. `LOADING_DELAY = 0` and no skeletons on purpose; don't add loading states.

## Cache busting (required when replacing assets)

Asset URLs carry a `?v=YYYYMMDDx` token (e.g. `?v=20261130d`) in **both** `index.html` and `config.js`. When you replace any image/CSS/JS, bump the token in **both files**, in the same commit.

## Design constraints (verified in README/code)

- Tokens, colors, typography live in `:root` of `styles.css`; hero headline size is `--text-hero`.
- Contrast rule: `#A51F28` only on light backgrounds; use `#FF5A55` for text on dark backgrounds.
- The hero animation runs at 45% speed even under `prefers-reduced-motion` — intentional, motion is part of the design brief. Don't "fix" it to full stop.
- Empty lists show a "Sin contenido" state; buttons without `contact.whatsapp` get `aria-disabled`.

## Brand assets

- Logo variants in `assets/` (deep red on light, cream `#F2F0EA` on dark navbar, `#FF5A55` red-on-dark).
- Regenerating PNGs requires PowerShell (documented in README): `powershell -NoProfile -ExecutionPolicy Bypass -File brand/export-assets.ps1`.
- Project screenshots are WebP 1280×800 in `captures/`; keep the filename when replacing.
- No figures, metrics, or testimonials may be published without written authorization.

## Other docs

- `README.md` — full content-editing guide (authoritative for structure).
- `PLAN-KAEL-CORE.md`, `AUDITORIA-SEO.md` — historical planning/audit records, not instructions.
- `brand/` — Instagram templates and commercial scripts (marketing material, separate from the site).
