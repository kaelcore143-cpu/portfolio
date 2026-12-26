import Link from "next/link";
import { Mascot } from "@/components/brand";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { FaqList, PageHero, ProcessGrid, SectionHeading } from "@/components/ui";
import { WaLink } from "@/components/WaLink";
import { contact, faq, process } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contacto",
  description:
    "Cotiza tu landing page o sitio web con Kael Core por WhatsApp o Instagram. Respuesta en máximo 1 día hábil con una propuesta clara de alcance, precio y plazo.",
  path: "/contacto/",
});

export default function ContactoPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contacto", path: "/contacto/" }])} />
      <PageHero
        index="(001) — Contacto"
        title="Hablemos de"
        accent="tu web"
        lead="Escríbeme por WhatsApp y respondo en máximo 1 día hábil con tres preguntas: objetivo, plazo y presupuesto. Desde ahí te paso una propuesta por escrito."
        crumbs={[{ label: "Contacto" }]}
        pose="laptop"
      />

      <section className="section section--tight" aria-label="Canales de contacto">
        <div className="section-inner">
          <div className="contact-grid">
            <article className="contact-card contact-card--primary fx-spot reveal">
              <Mascot size={120} className="contact-mascot" />
              <span className="mono contact-kicker">Canal principal</span>
              <h2 className="contact-title">
                <Icon name="whatsapp" /> WhatsApp
              </h2>
              <p>La forma más rápida de cotizar. El mensaje ya va redactado; solo agrega qué hace tu negocio.</p>
              <WaLink message={contact.messages.contacto} className="btn btn-primary">
                <Icon name="whatsapp" /> Escribir por WhatsApp
              </WaLink>
            </article>
            <article className="contact-card fx-spot reveal">
              <span className="mono contact-kicker">También</span>
              <h2 className="contact-title">
                <Icon name="instagram" /> Instagram
              </h2>
              <p>Avances, procesos y proyectos publicados. También puedes escribirme por mensaje directo.</p>
              <a href={contact.instagram} target="_blank" rel="noopener" className="btn btn-ghost">
                <Icon name="instagram" /> @kaelcore143
              </a>
            </article>
          </div>
          <dl className="case-facts reveal">
            <div>
              <dt>Base</dt>
              <dd>Colombia · Remoto</dd>
            </div>
            <div>
              <dt>Respuesta</dt>
              <dd>Máximo 1 día hábil</dd>
            </div>
            <div>
              <dt>Antes de escribir</dt>
              <dd>
                <Link href="/paquetes/">Mira los paquetes</Link> o <Link href="/#faq">las preguntas frecuentes</Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" aria-label="Qué pasa después">
        <div className="section-inner">
          <SectionHeading index="(002) — Qué pasa después" title="De la consulta" accent="a la entrega" pose="leyendo" />
          <ProcessGrid steps={process} />
        </div>
      </section>

      <section id="preguntas" className="section section--alt" aria-label="Preguntas frecuentes">
        <div className="section-inner">
          <SectionHeading index="(003) — Preguntas frecuentes" title="Antes de" accent="escribirme" pose="pensando" />
          <FaqList items={faq} />
        </div>
      </section>
    </>
  );
}
