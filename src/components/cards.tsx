import Link from "next/link";
import type { Pack, Project, Service } from "@/content/types";
import { Icon } from "./Icon";
import { ProjectImage } from "./ProjectImage";
import { WaLink } from "./WaLink";

export function serviceMessage(s: Service) {
  return `Hola, me interesa: ${s.title}. ¿Me pasas precios y plazos?`;
}

/** Tarjeta de servicio. `detailed` muestra entregables y botón Cotizar. */
export function ServiceCard({ service: s, detailed = false }: { service: Service; detailed?: boolean }) {
  return (
    <article className="service-card reveal" id={detailed ? `servicio-${s.number}` : undefined}>
      <span className="service-number">{s.number} /</span>
      <div className="service-icon">
        <Icon name={s.icon} />
      </div>
      <h3>{s.title}</h3>
      <p>{s.description}</p>
      {detailed && s.deliverables.length ? (
        <ul className="service-list" aria-label={`Entregables de ${s.title}`}>
          {s.deliverables.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      ) : null}
      {detailed ? (
        <WaLink message={serviceMessage(s)} className="service-link">
          Cotizar <Icon name="arrow-right" />
        </WaLink>
      ) : null}
    </article>
  );
}

/** Tarjeta de proyecto (masonry). Enlaza a la página del caso. */
export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="masonry-item project-card reveal">
      <Link href={`/proyectos/${p.slug}/`} className="masonry-media" tabIndex={-1} aria-hidden="true">
        <ProjectImage src={p.image} alt={p.alt} aspect="16/10" />
      </Link>
      <div className="project-body">
        <div className="project-meta">
          <span className="num">/{p.number}</span>
          <span>{p.tags[0] ?? "Proyecto"}</span>
        </div>
        <h3>
          <Link href={`/proyectos/${p.slug}/`} className="card-title-link">
            {p.title}
          </Link>
        </h3>
        <p>{p.description}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        <div className="project-links">
          <Link href={`/proyectos/${p.slug}/`} className="project-link">
            Ver caso <Icon name="arrow-right" />
          </Link>
          {p.link ? (
            <a href={p.link} target="_blank" rel="noopener" className="project-link project-link--muted">
              {p.linkLabel ?? "Ver sitio"} <span className="visually-hidden">de {p.title} (abre en otra pestaña)</span>
              <Icon name="arrow-right" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/** Precio con la marca de "aproximado" siempre visible. */
export function PackPrice({ pack, size = "lg" }: { pack: Pack; size?: "lg" | "sm" }) {
  return (
    <div className={`pack-price pack-price--${size}`}>
      <span className="pack-price-label mono">Desde · aprox.</span>
      <span className="pack-price-value">
        <span className="pack-approx" aria-hidden="true">≈</span>
        {pack.price}
        <span className="currency"> {pack.currency}</span>
      </span>
    </div>
  );
}

export function PackCard({ pack, featured = false }: { pack: Pack; featured?: boolean }) {
  return (
    <article className={featured ? "pack-card pack-card--featured reveal" : "pack-card reveal"} id={pack.id}>
      {featured ? <span className="pack-flag mono">Recomendado</span> : null}
      <span className="pack-number mono">{pack.number} /</span>
      <h3 className="pack-name">{pack.name}</h3>
      <p className="pack-tagline">{pack.tagline}</p>
      <PackPrice pack={pack} />
      <p className="pack-ideal">
        <span className="mono">Ideal para</span> {pack.idealFor}
      </p>
      <ul className="offer-features pack-features">
        {pack.features.map((f) => (
          <li key={f}>
            <Icon name="check" /> {f}
          </li>
        ))}
      </ul>
      <WaLink message={pack.waMessage} className={featured ? "btn btn-primary pack-cta" : "btn btn-ghost pack-cta"}>
        <Icon name="whatsapp" /> {pack.ctaLabel}
      </WaLink>
    </article>
  );
}
