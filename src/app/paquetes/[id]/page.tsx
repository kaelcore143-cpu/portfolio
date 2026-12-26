import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pose } from "@/components/brand";
import { PackIncludesStrip, PackPrice, PowerMeter } from "@/components/cards";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SafeBoundary } from "@/components/SafeBoundary";
import { PackDemo } from "@/components/PackDemo";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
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
          {/* La K-01 sube de nivel con cada paquete (poses nivel1…nivel4). */}
          <figure className="character-slot reveal" data-pack={p.id}>
            <div className="character-stage">
              <PowerMeter pack={p} />
              {p.character ? (
                <img src={asset(p.character.src)} alt={p.character.alt} width={800} height={1000} className="character-img" />
              ) : (
                <Pose name={p.pose} className="character-pose" eager label={`K-01 en el nivel de poder ${p.level} de 4`} />
              )}
            </div>
            <figcaption>
              <span className="mono">Poderes de este nivel</span>
              <ul className="power-list">
                {p.highlights.map((h) => (
                  <li key={h}>
                    <Icon name="check" /> {h}
                  </li>
                ))}
              </ul>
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
        </div>
      </section>

      <section id="ejemplo" className="section section--alt" aria-label={`Ejemplo de sitio ${p.name}`}>
        <div className="section-inner">
          <SectionHeading index={`(${p.number}) — Ejemplo`} title="Así podría" accent="verse">
            <p className="section-lead">
              <strong>{p.example.name}</strong> es un negocio ficticio. {p.example.intro}
            </p>
          </SectionHeading>
          <SafeBoundary>
            <PackDemo id={p.id} name={p.example.name} tryIt={p.example.tryIt} />
          </SafeBoundary>
        </div>
      </section>

      <section className="section" aria-label="Niveles">
        <div className="section-inner">
          <SectionHeading index="Niveles" title="Elige tu" accent="nivel" />
          <nav className="levels reveal" aria-label="Paquetes por nivel">
            {packs.map((x) => (
              <Link
                key={x.id}
                href={`/paquetes/${x.id}/`}
                className="level fx-spot"
                data-pack={x.id}
                aria-current={x.id === p.id ? "page" : undefined}
              >
                <Pose name={x.pose} className="level-pose" />
                <PowerMeter pack={x} />
                <span className="level-name">{x.name}</span>
                <span className="level-price">≈{x.price} {x.currency}</span>
              </Link>
            ))}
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
