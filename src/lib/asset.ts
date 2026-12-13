/** Dominio público del sitio (canonical, Open Graph, JSON-LD, sitemap). */
export const SITE_URL = "https://kaelcore143.com";

/** Imagen de respaldo cuando una captura no carga. */
export const PLACEHOLDER = "/project-placeholder.svg";

/**
 * Normaliza una ruta de `public/` a ruta absoluta.
 * El contenido guarda rutas como "captures/x.webp"; sin la barra inicial
 * se romperían en páginas anidadas como /proyectos/slug/.
 * Conserva el sufijo de caché `?v=` si lo tiene.
 */
export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return "/" + path.replace(/^\/+/, "");
}

/** URL absoluta (para JSON-LD y metadatos). */
export function absoluteUrl(path: string): string {
  return SITE_URL + asset(path);
}
