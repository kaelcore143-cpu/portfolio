import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages: exportamos HTML estático a out/ (sin SSR en producción).
  output: "export",
  // GitHub Pages sirve directorios con barra final (/proyectos/slug/ → slug/index.html).
  trailingSlash: true,
  images: { unoptimized: true },
  // AGENTS.md es nuestro: que `next dev` no lo reescriba (si no, git pull falla por "cambios locales").
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
