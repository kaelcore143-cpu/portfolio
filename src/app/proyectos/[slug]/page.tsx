import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ProjectImage } from "@/components/ProjectImage";
import { CtaBand, PageHero } from "@/components/ui";
import { WaLink } from "@/components/WaLink";
import { getProject, projects } from "@/content/projects";
import { absoluteUrl } from "@/lib/asset";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

// Export estático: solo existen los slugs de projects.ts.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const meta = pageMetadata({ title: `${p.title} — Proyecto`, description: p.description, path: `/proyectos/${p.slug}/` });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, images: [{ url: p.image.replace(/\?.*$/, "").replace(/^\/?/, "/"), width: 1280, height: 800, alt: p.alt }] },
  };
}

export default async function ProyectoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const path = `/proyectos/${p.slug}/`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Proyectos", path: "/proyectos/" },
            { name: p.title, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.title,
            description: p.description,
            image: absoluteUrl(p.image.replace(/\?.*$/, "")),
            url: absoluteUrl(path),
            ...(p.link ? { sameAs: p.link } : {}),
            keywords: p.tags.join(", "),
            creator: { "@id": "https://kaelcore143.com/#person" },
            inLanguage: "es",
          },
        ]}
      />
      <PageHero
        index={`/${p.number} — ${p.tags[0] ?? "Proyecto"}`}
        title={p.title}
        lead={p.description}
        crumbs={[{ label: "Proyectos", href: "/proyectos/" }, { label: p.title }]}
        pose="laptop"
      >
        <div className="tags page-hero-tags">
          {p.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        <div className="section-actions">
          {p.link ? (
            <a href={p.link} target="_blank" rel="noopener" className="btn btn-primary">
              {p.linkLabel ?? "Ver sitio"} en vivo <Icon name="arrow-right" />
            </a>
          ) : null}
          <WaLink
            message={`Hola, vi el proyecto ${p.title} en tu portafolio y quiero algo similar para mi negocio.`}
            className="btn btn-ghost"
          >
            <Icon name="whatsapp" /> Quiero algo así
          </WaLink>
        </div>
      </PageHero>

      <section className="section section--tight" aria-label="Captura del proyecto">
        <div className="section-inner">
          <figure className="case-figure reveal">
            <ProjectImage src={p.image} alt={p.alt} aspect={p.aspect} eager />
            <figcaption className="mono">Captura real de la portada en producción</figcaption>
          </figure>

          <dl className="case-facts reveal">
            <div>
              <dt>Tipo</dt>
              <dd>{p.tags[0] ?? "Proyecto"}</dd>
            </div>
            <div>
              <dt>Etiquetas</dt>
              <dd>{p.tags.join(" · ")}</dd>
            </div>
            {p.link ? (
              <div>
                <dt>Sitio</dt>
                <dd>
                  <a href={p.link} target="_blank" rel="noopener">
                    {p.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>

          {projects.length > 1 ? (
            <nav className="case-nav reveal" aria-label="Otros proyectos">
              <Link href={`/proyectos/${prev.slug}/`} className="case-nav-link fx-spot">
                <span className="mono">
                  <Icon name="arrow-left" /> Anterior
                </span>
                <span className="case-nav-title">{prev.title}</span>
              </Link>
              <Link href={`/proyectos/${next.slug}/`} className="case-nav-link case-nav-link--next fx-spot">
                <span className="mono">
                  Siguiente <Icon name="arrow-right" />
                </span>
                <span className="case-nav-title">{next.title}</span>
              </Link>
            </nav>
          ) : null}
        </div>
      </section>

      <CtaBand
        title="¿Quieres algo así para tu negocio?"
        message={`Hola, vi el proyecto ${p.title} en tu portafolio y quiero cotizar algo similar.`}
        secondary={{ label: "Ver paquetes", href: "/paquetes/" }}
      />
    </>
  );
}
