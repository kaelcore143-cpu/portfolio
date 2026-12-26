import Link from "next/link";
import type { Pack, Project, Service } from "@/content/types";
import { asset } from "@/lib/asset";
import { Pose } from "./brand";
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
      {detailed && s.art ? (
        <div className="service-art" aria-hidden="true">
          <img src={asset(s.art.image)} alt="" width={s.art.w} height={s.art.h} loading="lazy" decoding="async" className="service-art-screen" />
          <Pose name={s.art.pose} className="service-art-pose" />
        </div>
      ) : null}
    </article>
  );
}

/** Tarjeta de proyecto (masonry). Enlaza a la página del caso. */
export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="masonry-item project-card fx-spot fx-tilt reveal">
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

/** Medidor de poder del paquete: 4 segmentos, uno por nivel. */
export function PowerMeter({ pack }: { pack: Pack }) {
  return (
    <span className="power" role="img" aria-label={`Nivel de poder ${pack.level} de 4`}>
      <span className="power-label mono" aria-hidden="true">
        Poder {pack.level}/4
      </span>
      <span className="power-bar" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <i key={n} className={n <= pack.level ? "is-on" : undefined} />
        ))}
      </span>
    </span>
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
    <article className={featured ? "pack-card pack-card--featured fx-spot reveal" : "pack-card fx-spot reveal"} id={pack.id} data-pack={pack.id}>
      {featured ? <span className="pack-flag mono">Recomendado</span> : null}
      <Pose name={pack.pose} className="pack-pose" />
      <PowerMeter pack={pack} />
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
      <Link href={`/paquetes/${pack.id}/`} className={featured ? "btn btn-primary pack-cta" : "btn btn-ghost pack-cta"}>
        Ver y probar ejemplo <Icon name="arrow-right" />
      </Link>
    </article>
  );
}

/** Tarjeta de paquete para la home: precio arriba, 3 puntos clave,
    toda la tarjeta enlaza a la página del paquete. */
export function PackTeaser({ pack }: { pack: Pack }) {
  return (
    <Link
      href={`/paquetes/${pack.id}/`}
      className={pack.featured ? "pack-teaser pack-teaser--featured fx-spot fx-tilt reveal" : "pack-teaser fx-spot fx-tilt reveal"}
      data-pack={pack.id}
    >
      {pack.featured ? <span className="pack-flag mono">Recomendado</span> : null}
      <Pose name={pack.pose} className="pack-pose" />
      <PowerMeter pack={pack} />
      <PackPrice pack={pack} />
      <span className="pack-teaser-name">{pack.name}</span>
      <span className="pack-teaser-tagline">{pack.tagline}</span>
      <ul className="pack-teaser-list">
        {pack.highlights.map((h) => (
          <li key={h}>
            <Icon name="check" /> {h}
          </li>
        ))}
      </ul>
      <span className="pack-teaser-more mono">
        Ver paquete y ejemplo <Icon name="arrow-right" />
      </span>
    </Link>
  );
}

/** Franja "Todos incluyen: …". */
export function PackIncludesStrip({ items }: { items: string[] }) {
  return (
    <div className="pack-includes-strip reveal">
      <span className="mono">Todos incluyen</span>
      <ul>
        {items.map((i) => (
          <li key={i}>
            <Icon name="check" /> {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
