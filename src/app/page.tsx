import Link from "next/link";
// import { AsciiLava } from "@/components/AsciiLava"; // MODO BOCETO
import { ProjectCard, PackPrice } from "@/components/cards";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SafeBoundary } from "@/components/SafeBoundary";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { CtaBand, EmptyState, FaqList, Marquee, ProcessGrid, SectionHeading } from "@/components/ui";
import { ProjectImage } from "@/components/ProjectImage";
import { WaLink } from "@/components/WaLink";
import { packs } from "@/content/offers";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { brand, contact, faq, process, testimonials } from "@/content/site";
import { faqJsonLd } from "@/lib/seo";

// Preguntas que se muestran en la home; el resto vive en /contacto/#preguntas.
const HOME_FAQ = ["¿Cuánto cuesta una landing page?", "¿Cuánto tarda la entrega?", "¿Necesito dominio y hosting?"];
const homeFaq = faq.filter((f) => HOME_FAQ.includes(f.q));

// Proyectos destacados en la home (los primeros de projects.ts) y captura del hero.
const featuredProjects = projects.slice(0, 3);
const heroProject = projects[0];

const heroMeta = [
  { label: "Base", value: "Colombia · Remoto" },
  { label: "Estado", value: "Disponible", dot: true },
  { label: "Modo", value: "Freelance" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />

      {/* ══════════ 001 · HERO ══════════ */}
      <section id="hero" className="hero hero--split" aria-label="Presentación">
        {/* MODO BOCETO: animación ASCII desactivada mientras se reorganiza la distribución.
        <SafeBoundary>
          <AsciiLava />
        </SafeBoundary> */}
        <div className="hero-inner">
          <div className="hero-main">
            <p className="hero-kicker mono">
              {brand.kicker} <span className="symbol">{brand.symbol}</span>
            </p>
            <h1 className="hero-title">
              {brand.headline} <span className="accent">{brand.headlineAccent}</span>
            </h1>
            <p className="hero-desc">{brand.description}</p>
            <div className="hero-btns">
              <WaLink message={contact.messages.hero} className="btn btn-primary">
                <Icon name="whatsapp" /> Cotizar mi web
              </WaLink>
              <Link href="/paquetes/" className="btn btn-ghost">
                Ver paquetes y precios
              </Link>
            </div>
            <dl className="hero-meta hero-meta--inline">
              {heroMeta.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>
                    {m.dot ? <span className="dot">● </span> : null}
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          {heroProject ? (
            <figure className="hero-visual">
              <Link href={`/proyectos/${heroProject.slug}/`} className="hero-visual-link">
                <ProjectImage src={heroProject.image} alt={heroProject.alt} eager />
              </Link>
              <figcaption className="mono">
                Proyecto reciente · <Link href={`/proyectos/${heroProject.slug}/`}>{heroProject.title}</Link>
              </figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      <Marquee />

      {/* ══════════ 002 · PROYECTOS ══════════ */}
      <section id="projects" className="section" aria-label="Proyectos">
        <div className="section-inner">
          <SectionHeading index="(002) — Trabajo reciente" title="Proyectos" accent="seleccionados" />
          {featuredProjects.length ? (
            <div className="project-grid">
              {featuredProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          ) : (
            <EmptyState text="No hay proyectos para mostrar todavía." />
          )}
          <p className="section-more reveal">
            <Link href="/proyectos/" className="project-link">
              Ver los {projects.length} proyectos <Icon name="arrow-right" />
            </Link>
          </p>
        </div>
      </section>

      {/* ══════════ 003 · SERVICIOS ══════════ */}
      <section id="services" className="section section--alt section--compact" aria-label="Servicios">
        <div className="section-inner">
          <div className="services-compact-head reveal">
            <div>
              <span className="section-index">(003) — Lo que hago</span>
              <h2 className="section-title">Servicios</h2>
            </div>
            <Link href="/servicios/" className="project-link">
              Ver qué incluye cada uno <Icon name="arrow-right" />
            </Link>
          </div>
          {services.length ? (
            <ul className="service-mini-list reveal">
              {services.map((s) => (
                <li key={s.number}>
                  <Link href={`/servicios/#servicio-${s.number}`} className="service-mini">
                    <Icon name={s.icon} />
                    <span>{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState text="No hay servicios publicados todavía." />
          )}
        </div>
      </section>

      {/* ══════════ 004 · PAQUETES ══════════ */}
      <section id="offer" className="section" aria-label="Paquetes">
        <div className="section-inner">
          <SectionHeading index="(004) — Paquetes" title="Elige un punto" accent="de partida">
            <p className="section-lead">
              Cuatro combos con precio aproximado. Todos incluyen dominio el primer año y hosting.
            </p>
          </SectionHeading>
          <div className="pack-strip">
            {packs.map((p) => (
              <Link
                key={p.id}
                href={`/paquetes/#${p.id}`}
                className={p.featured ? "pack-mini pack-mini--featured reveal" : "pack-mini reveal"}
              >
                <span className="pack-number mono">
                  {p.number} /{p.featured ? " Recomendado" : ""}
                </span>
                <span className="pack-mini-name">{p.name}</span>
                <span className="pack-mini-tagline">{p.tagline}</span>
                <PackPrice pack={p} size="sm" />
              </Link>
            ))}
          </div>
          <div className="section-actions reveal">
            <Link href="/paquetes/" className="btn btn-primary">
              Comparar paquetes
            </Link>
            <WaLink message={contact.messages.paquetes} className="btn btn-ghost">
              <Icon name="whatsapp" /> Preguntar por WhatsApp
            </WaLink>
          </div>
        </div>
      </section>

      {/* ══════════ 005 · PROCESO ══════════ */}
      <section id="process" className="section section--alt" aria-label="Proceso de contratación">
        <div className="section-inner">
          <SectionHeading index="(005) — Cómo trabajamos" title="De la consulta" accent="a la entrega" />
          <ProcessGrid steps={process} />
        </div>
      </section>

      {/* ══════════ 006 · TESTIMONIOS + PREGUNTAS ══════════ */}
      <section id="faq" className="section" aria-label="Testimonios y preguntas frecuentes">
        <div className="section-inner">
          <SectionHeading index="(006) — Antes de escribirme" title="Lo que dicen" accent="y lo que preguntan" />
          <div className="duo">
            <div id="testimonials" className="duo-col">
              <h3 className="duo-title mono">Testimonios</h3>
              <SafeBoundary>
                <TestimonialsCarousel items={testimonials} />
              </SafeBoundary>
            </div>
            <div className="duo-col">
              <h3 className="duo-title mono">Preguntas frecuentes</h3>
              <FaqList items={homeFaq} />
              <p className="faq-cta">
                <Link href="/contacto/#preguntas">Ver todas las preguntas</Link> ·{" "}
                <WaLink message={contact.messages.faq}>Escribir por WhatsApp</WaLink>
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
