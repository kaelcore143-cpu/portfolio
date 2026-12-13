import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages: exportamos HTML estático a out/ (sin SSR en producción).
  output: "export",
  // GitHub Pages sirve directorios con barra final (/proyectos/slug/ → slug/index.html).
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
