import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GlitchMark, Mascot } from "@/components/brand";
import { PackIncludesStrip, PackPrice } from "@/components/cards";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero } from "@/components/ui";
import { WaLink } from "@/components/WaLink";
import { getPack, packIncludesAll, packs, priceNote } from "@/content/offers";
import { asset, SITE_URL } from "@/lib/asset";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

// Export estático: una página por paquete de offers.ts.
export const dynamicParams = false;

export function generateStaticParams() {
  return packs.map((p) => ({ id: p.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = getPack(id);
  if (!p) return {};
  return pageMetadata({
    title: `Paquete ${p.name} — desde ${p.price} ${p.currency} aprox.`,
    description: `${p.tagline} Ideal para: ${p.idealFor.toLowerCase()}. Incluye ${p.features
      .slice(0, 3)
      .join(", ")
      .toLowerCase()}. Precio aproximado desde ${p.price} ${p.currency}.`,
    path: `/paquetes/${p.id}/`,
  });
}

export default async function PaquetePage({ params }: Props) {
  const { id } = await params;
  const p = getPack(id);
  if (!p) notFound();

  const i = packs.findIndex((x) => x.id === p.id);
  const prev = packs[(i - 1 + packs.length) % packs.length];
  const next = packs[(i + 1) % packs.length];
  const path = `/paquetes/${p.id}/`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Paquetes", path: "/paquetes/" },
            { name: p.name, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Paquete ${p.name}`,
            description: p.tagline,
            url: SITE_URL + path,
            provider: { "@id": `${SITE_URL}/#person` },
            areaServed: "CO",
            offers: {
              "@type": "Offer",
              url: SITE_URL + path,
              description: `Precio aproximado desde ${p.price} ${p.currency}; el valor final depende de la complejidad.`,
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: Number(p.priceValue),
                priceCurrency: p.currency,
              },
            },
          },
        ]}
      />

      <PageHero
        index={`(${p.number}) — Paquete${p.featured ? " · Recomendado" : ""}`}
        title={p.name}
        lead={p.tagline}
        crumbs={[{ label: "Paquetes", href: "/paquetes/" }, { label: p.name }]}
      >
        <div className="pack-hero-price">
          <PackPrice pack={p} />
        </div>
      </PageHero>

      <section className="section section--tight pack-detail-section" data-pack={p.id} aria-label={`Detalle del paquete ${p.name}`}>
        <div className="section-inner pack-detail">
          {/* Espacio del personaje: representa los privilegios del paquete (Fase 4). */}
          <figure className="character-slot reveal" data-pack={p.id}>
            <div className="character-stage">
              <div className="character-aura" aria-hidden="true" />
              <GlitchMark className="character-mark" />
              {p.character ? (
                <img src={asset(p.character.src)} alt={p.character.alt} width={800} height={1000} className="character-img" />
              ) : (
                <Mascot size={300} className="character-mascot" label={`Mascota de Kael Core: paquete ${p.name}`} />
              )}
              <ul className="character-badges" aria-label={`Privilegios destacados de ${p.name}`}>
                {p.highlights.map((h, n) => (
                  <li key={h} className={`badge badge--${n + 1}`}>
                    <Icon name="check" /> {h}
                  </li>
                ))}
              </ul>
            </div>
            <figcaption className="mono">
              <span className="character-tier">{p.number}</span> Nivel {p.name}
            </figcaption>
          </figure>

          <div className="pack-detail-body">
            <div className="pack-detail-block reveal">
              <h2 className="pack-detail-title mono">Ideal para</h2>
              <p className="pack-detail-ideal">{p.idealFor}</p>
            </div>

            <div className="pack-detail-block reveal">
              <h2 className="pack-detail-title mono">Privilegios del paquete</h2>
              <ul className="pack-privileges">
                {p.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pack-detail-actions reveal">
              <WaLink message={p.waMessage} className="btn btn-primary">
                <Icon name="whatsapp" /> {p.ctaLabel}
              </WaLink>
              <Link href="/paquetes/" className="btn btn-ghost">
                Comparar con los demás
              </Link>
            </div>

            <p className="price-note reveal">{priceNote}</p>
          </div>
        </div>

        <div className="section-inner">
          <PackIncludesStrip items={packIncludesAll} />

          <nav className="case-nav reveal" aria-label="Otros paquetes">
            <Link href={`/paquetes/${prev.id}/`} className="case-nav-link fx-spot">
              <span className="mono">
                <Icon name="arrow-left" /> Anterior
              </span>
              <span className="case-nav-title">{prev.name}</span>
            </Link>
            <Link href={`/paquetes/${next.id}/`} className="case-nav-link case-nav-link--next fx-spot">
              <span className="mono">
                Siguiente <Icon name="arrow-right" />
              </span>
              <span className="case-nav-title">{next.name}</span>
            </Link>
          </nav>
        </div>
      </section>

      <CtaBand
        title={`¿Empezamos con ${p.name}?`}
        text="Escríbeme qué hace tu negocio y te confirmo por escrito el precio final, el plazo y lo que incluye."
        message={p.waMessage}
        secondary={{ label: "Ver proyectos", href: "/proyectos/" }}
      />
    </>
  );
}
