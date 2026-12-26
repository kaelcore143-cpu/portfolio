import { ProjectCard } from "@/components/cards";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, EmptyState, PageHero } from "@/components/ui";
import { projects } from "@/content/projects";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Proyectos",
  description:
    "Landing pages, catálogos y sitios web reales hechos por Kael Core para negocios en Colombia: Salupi Crochet, Car Films, Café Nōva, Polarlux Detailing y Polarisound.",
  path: "/proyectos/",
});

export default function ProyectosPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Proyectos", path: "/proyectos/" }])} />
      <PageHero
        index="(001) — Trabajo reciente"
        title="Proyectos"
        accent="seleccionados"
        lead="Sitios publicados para negocios reales. Las capturas son de las portadas en producción; cada caso enlaza al sitio en vivo."
        crumbs={[{ label: "Proyectos" }]}
        pose="sentado"
      />
      <section className="section section--tight" aria-label="Lista de proyectos">
        <div className="section-inner">
          {projects.length ? (
            <div className="project-grid">
              {projects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          ) : (
            <EmptyState text="No hay proyectos para mostrar todavía." />
          )}
        </div>
      </section>
      <CtaBand title="¿Quieres algo así para tu negocio?" />
    </>
  );
}
