import Link from "next/link";
import { PackCard } from "@/components/cards";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PackComparison } from "@/components/PackComparison";
import { CtaBand, FaqList, PageHero, SectionHeading } from "@/components/ui";
import { packs, priceNote } from "@/content/offers";
import { contact, faq } from "@/content/site";
import { breadcrumbJsonLd, packsJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Paquetes y precios aproximados",
  description:
    "Cuatro paquetes de desarrollo web con precio aproximado en COP: Emprendedor, Impulso, Catálogo y Web Completa. Todos incluyen dominio el primer año y hosting.",
  path: "/paquetes/",
});

// Preguntas de la FAQ que tratan precio, pago y dominio/hosting.
const packFaq = faq.filter((f) => /cuesta|paquete|paga|dominio/i.test(f.q));

export default function PaquetesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd([{ name: "Paquetes", path: "/paquetes/" }]), packsJsonLd()]} />
      <PageHero
        index="(001) — Paquetes"
        title="Paquetes"
        accent="y precios aprox."
        lead="Cuatro puntos de partida con precio aproximado. El valor final se confirma por escrito en la propuesta, según lo que necesite tu proyecto."
        crumbs={[{ label: "Paquetes" }]}
        pose="relajado"
      >
        <ul className="pack-includes mono" aria-label="Incluido en todos los paquetes">
          <li>
            <Icon name="check" /> Dominio gestionado el primer año
          </li>
          <li>
            <Icon name="check" /> Hosting incluido
          </li>
          <li>
            <Icon name="check" /> Diseño a medida y responsive
          </li>
          <li>
            <Icon name="check" /> 2 rondas de ajustes
          </li>
        </ul>
      </PageHero>

      <section className="section section--tight" aria-label="Paquetes disponibles">
        <div className="section-inner">
          <div className="pack-grid">
            {packs.map((p) => (
              <PackCard key={p.id} pack={p} featured={p.featured} />
            ))}
          </div>
          <p className="price-note reveal">{priceNote}</p>
        </div>
      </section>

      <section className="section" aria-label="Comparación de paquetes">
        <div className="section-inner">
          <SectionHeading index="(002) — Comparar" title="Qué incluye" accent="cada paquete" />
          <PackComparison />
          <p className="price-note reveal">
            La renovación anual del dominio, desde el segundo año, queda a cargo del cliente (aprox. USD 12–15).
            El hosting sigue incluido.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Preguntas sobre precios">
        <div className="section-inner">
          <SectionHeading index="(003) — Precios y pagos" title="Antes de" accent="elegir" />
          <FaqList items={packFaq} />
          <p className="faq-cta">
            ¿No encaja ninguno? <Link href="/contacto/">Cuéntame tu caso</Link> y te armo una propuesta a medida.
          </p>
        </div>
      </section>

      <CtaBand
        title="¿Cuál paquete es para ti?"
        text="Escríbeme qué hace tu negocio y te recomiendo el paquete adecuado, con precio final, plazo y condiciones por escrito."
        message={contact.messages.paquetes}
        secondary={{ label: "Ver proyectos", href: "/proyectos/" }}
      />
    </>
  );
}
