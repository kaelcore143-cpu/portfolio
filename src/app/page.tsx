import Link from "next/link";
// import { AsciiLava } from "@/components/AsciiLava"; // MODO BOCETO
import { ProjectCard, PackPrice, ServiceCard } from "@/components/cards";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SafeBoundary } from "@/components/SafeBoundary";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { CtaBand, EmptyState, FaqList, Marquee, ProcessGrid, SectionHeading } from "@/components/ui";
import { WaLink } from "@/components/WaLink";
import { packs, priceNote } from "@/content/offers";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { brand, commitments, contact, faq, process, testimonials } from "@/content/site";
import { faqJsonLd } from "@/lib/seo";

const heroMeta = [
  { label: "Rol", value: brand.role },
  { label: "Base", value: "Colombia · Remoto" },
  { label: "Estado", value: "Disponible", dot: true },
  { label: "Modo", value: "Freelance" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />

      {/* ══════════ HERO ══════════ */}
      <section id="hero" className="hero" aria-label="Presentación">
        {/* MODO BOCETO: animación ASCII desactivada mientras se reorganiza la distribución.
        <SafeBoundary>
          <AsciiLava />
        </SafeBoundary> */}
        <div className="hero-veil" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-main">
            <p className="hero-kicker mono">
              {brand.kicker} <span className="symbol">{brand.symbol}</span>
            </p>
            <h1 className="hero-title">
              {brand.headline} <span className="accent">{brand.headlineAccent}</span>
            </h1>
            <p className="hero-tagline">
              <span className="symbol">{brand.symbol}</span> {brand.tagline}
            </p>
            <p className="hero-desc">{brand.description}</p>
            <div className="hero-btns">
              <Link href="/#services" className="btn btn-primary">
                Ver servicios
              </Link>
              <WaLink message={contact.messages.hero} className="btn btn-ghost">
                <Icon name="whatsapp" /> Cotizar mi web
              </WaLink>
            </div>
          </div>
          <aside className="hero-side">
            <dl className="hero-meta">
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
          </aside>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span>(Scroll)</span>
          <span className="bar" />
          <span>002 ↓</span>
        </div>
      </section>

      <Marquee />

      {/* ══════════ COMPROMISOS (sin cifras no verificadas) ══════════ */}
      <section id="commitments" className="section commitments" aria-label="Compromisos">
        <div className="section-inner">
          <div className="stats-grid">
            {commitments.map((c) => (
              <div className="stat-item reveal" key={c.value}>
                <div className="stat-value stat-value--word">{c.value}</div>
                <div className="stat-label">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ SERVICIOS ══════════ */}
      <section id="services" className="section" aria-label="Servicios">
        <div className="section-inner">
          <SectionHeading index="(002) — Lo que hago" title="Servicios" accent="≠ convencionales" />
          {services.length ? (
            <div className="services-grid">
              {services.map((s) => (
                <ServiceCard key={s.number} service={s} />
              ))}
            </div>
          ) : (
            <EmptyState text="No hay servicios publicados todavía." />
          )}
          <p className="section-more reveal">
            <Link href="/servicios/" className="project-link">
              Ver entregables de cada servicio <Icon name="arrow-right" />
            </Link>
          </p>
        </div>
      </section>

      {/* ══════════ MANIFIESTO ══════════ */}
      <section id="manifesto" className="split" aria-label="Manifiesto">
        <div className="split-left">
          <span className="section-index">(003) — Manifiesto</span>
          <h2 className="section-title">{brand.manifestoTitle}</h2>
          <p>{brand.manifesto}</p>
          <ul className="split-principles">
            {brand.principles.map((p) => (
              <li key={p}>
                <span className="symbol">{brand.symbol}</span> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="split-right">
          <div className="split-symbol" aria-hidden="true">
            {brand.symbol}
          </div>
          <p className="split-caption">
            {brand.tagline} — {brand.role}
          </p>
        </div>
      </section>

      {/* ══════════ PROYECTOS ══════════ */}
      <section id="projects" className="section" aria-label="Proyectos">
        <div className="section-inner">
          <SectionHeading index="(004) — Trabajo reciente" title="Proyectos" accent="seleccionados" />
          {projects.length ? (
            <div className="masonry">
              {projects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          ) : (
            <EmptyState text="No hay proyectos para mostrar todavía." />
          )}
        </div>
      </section>

      {/* ══════════ PROCESO ══════════ */}
      <section id="process" className="section" aria-label="Proceso de contratación">
        <div className="section-inner">
          <SectionHeading index="(005) — Cómo trabajamos" title="De la consulta" accent="a la entrega" />
          <ProcessGrid steps={process} />
        </div>
      </section>

      {/* ══════════ PAQUETES (resumen) ══════════ */}
      <section id="offer" className="section offer-band" aria-label="Paquetes">
        <div className="section-inner">
          <SectionHeading index="(006) — Paquetes" title="Elige un punto" accent="de partida">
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
          <p className="price-note reveal">{priceNote}</p>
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

      {/* ══════════ FAQ ══════════ */}
      <section id="faq" className="section" aria-label="Preguntas frecuentes">
        <div className="section-inner">
          <SectionHeading index="(007) — Antes de escribirme" title="Preguntas" accent="frecuentes" />
          <FaqList items={faq} />
          <p className="faq-cta">
            ¿Quedó alguna duda? <WaLink message={contact.messages.faq}>Escríbeme por WhatsApp</WaLink>
          </p>
        </div>
      </section>

      {/* ══════════ TESTIMONIOS ══════════ */}
      <section id="testimonials" className="section" aria-label="Testimonios">
        <div className="section-inner">
          <SectionHeading index="(008) — Lo que dicen" title="Testimonios" />
          <SafeBoundary>
            <TestimonialsCarousel items={testimonials} />
          </SafeBoundary>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
