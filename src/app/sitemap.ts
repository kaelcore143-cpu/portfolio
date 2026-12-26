import type { MetadataRoute } from "next";
import { packs } from "@/content/offers";
import { projects } from "@/content/projects";
import { SITE_URL } from "@/lib/asset";

// Export estático: el sitemap se genera en el build (out/sitemap.xml).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/servicios/", priority: 0.8 },
    { path: "/paquetes/", priority: 0.9 },
    ...packs.map((p) => ({ path: `/paquetes/${p.id}/`, priority: 0.8 })),
    { path: "/proyectos/", priority: 0.8 },
    { path: "/contacto/", priority: 0.7 },
    ...projects.map((p) => ({ path: `/proyectos/${p.slug}/`, priority: 0.6 })),
  ];
  return pages.map((p) => ({ url: SITE_URL + p.path, changeFrequency: "monthly", priority: p.priority }));
}
