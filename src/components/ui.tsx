import Link from "next/link";
import type { ReactNode } from "react";
import { brand, contact, marquee as marqueeItems } from "@/content/site";
import type { Faq, MascotPose, ProcessStep } from "@/content/types";
import { Mascot, Pose } from "./brand";
import { Icon } from "./Icon";
import { WaLink } from "./WaLink";

/* Piezas de interfaz compartidas (componentes de servidor, sin JS en el cliente). */

/** Encabezado de sección: índice "(00x) — …" + título con acento. */
export function SectionHeading({
  index,
  title,
  accent,
  as: Tag = "h2",
  pose,
  children,
}: {
  index: string;
  title: string;
  accent?: string;
  as?: "h1" | "h2";
  /** Pose de la mascota que acompaña la sección. */
  pose?: MascotPose;
  children?: ReactNode;
}) {
  return (
    <header className={pose ? "section-head section-head--pose reveal" : "section-head reveal"}>
      {pose ? <Pose name={pose} className="section-pose" /> : null}
      <span className="section-index">{index}</span>
      <Tag className="section-title">
        {title}
        {accent ? (
          <>
            {" "}
            <span className="accent">{accent}</span>
          </>
        ) : null}
      </Tag>
      {children}
    </header>
  );
}

/** Cabecera de páginas internas (sin animación ASCII). */
export function PageHero({
  index,
  title,
  accent,
  lead,
  crumbs,
  pose,
  children,
}: {
  index: string;
  title: string;
  accent?: string;
  lead?: string;
  crumbs?: { label: string; href?: string }[];
  /** Pose de la mascota a la derecha del encabezado. */
  pose?: MascotPose;
  children?: ReactNode;
}) {
  return (
    <section className={pose ? "page-hero page-hero--pose" : "page-hero"} aria-label="Encabezado">
      {pose ? <Pose name={pose} className="page-hero-pose" eager /> : null}
      <div className="section-inner">
        {crumbs?.length ? (
          <nav className="breadcrumbs mono" aria-label="Ruta de navegación">
            <ol>
              <li>
                <Link href="/">Inicio</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label}>
                  {c.href ? (
                    <Link href={c.href}>{c.label}</Link>
                  ) : (
                    <span aria-current="page">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <span className="section-index">{index}</span>
        <h1 className="page-title">
          {title}
          {accent ? (
            <>
              {" "}
              <span className="accent">{accent}</span>
            </>
          ) : null}
        </h1>
        {lead ? <p className="page-lead">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}

/** Cinta animada con el símbolo de marca entre frases. */
export function Marquee({ items = marqueeItems }: { items?: string[] }) {
  const list = items.length ? items : ["NOT EQUAL"];
  const group = (key: string) => (
    <div className="marquee-group" key={key}>
      {list.map((t, i) => (
        <span key={i} className="marquee-pair">
          <span>{t}</span>
          <span className="symbol">{brand.symbol}</span>
        </span>
      ))}
    </div>
  );
  // Dos grupos idénticos: al desplazar -50% el segundo ocupa el lugar del primero sin salto.
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">{[group("a"), group("b")]}</div>
    </div>
  );
}

export function ProcessGrid({ steps }: { steps: ProcessStep[] }) {
  return (
    <div className="process-grid">
      {steps.map((p) => (
        <article className="process-step reveal" key={p.number}>
          <span className="process-number">{p.number}</span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </article>
      ))}
    </div>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq-list">
      {items.map((f, i) => (
        <details className="faq-item reveal" key={f.q} open={i === 0}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Banda roja de cierre con CTA a WhatsApp e Instagram. */
export function CtaBand({
  title = "¿Listo para tener tu web?",
  text = "Cuéntame qué hace tu negocio y te paso una propuesta clara con alcance, precio y plazo.",
  message = contact.whatsappText,
  secondary,
}: {
  title?: string;
  text?: string;
  message?: string;
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="cta-band" aria-label="Contacto">
      <Mascot size={150} className="cta-mascot" label="Mascota de Kael Core saludando" />
      <div className="section-inner">
        <h2 className="section-title reveal">{title}</h2>
        <p className="reveal">{text}</p>
        <div className="cta-btns reveal">
          <WaLink message={message} className="btn btn-primary">
            <Icon name="whatsapp" /> WhatsApp
          </WaLink>
          {secondary ? (
            <Link href={secondary.href} className="btn btn-ghost">
              {secondary.label}
            </Link>
          ) : (
            <a href={contact.instagram} target="_blank" rel="noopener" className="btn btn-ghost">
              <Icon name="instagram" /> Instagram
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

/** Estado vacío ("Sin contenido"), como en el sitio anterior. */
export function EmptyState({ text }: { text: string }) {
  return (
    <div className="state" role="status">
      <div className="state-icon">
        <Icon name="inbox" />
      </div>
      <div className="state-title">Sin contenido</div>
      <p className="state-text">{text}</p>
    </div>
  );
}
