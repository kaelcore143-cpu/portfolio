import Link from "next/link";
import { ServiceCard } from "@/components/cards";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, EmptyState, PageHero, ProcessGrid, SectionHeading } from "@/components/ui";
import { services } from "@/content/services";
import { contact, process } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Servicios de desarrollo web",
  description:
    "Landing pages, webs profesionales, catálogos digitales, diseño UI/UX, SEO técnico, mantenimiento y videojuegos web con Godot. Entregables claros y cotización por WhatsApp.",
  path: "/servicios/",
});

export default function ServiciosPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Servicios", path: "/servicios/" }])} />
      <PageHero
        index="(001) — Lo que hago"
        title="Servicios"
        accent="≠ convencionales"
        lead="Cada servicio tiene entregables definidos desde la propuesta: sabes qué recibes antes de empezar. Si no ves lo que necesitas, escríbeme y lo armamos a medida."
        crumbs={[{ label: "Servicios" }]}
        pose="pensando"
      />

      <section className="section section--tight" aria-label="Lista de servicios">
        <div className="section-inner">
          {services.length ? (
            <div className="services-grid services-grid--detailed">
              {services.map((s) => (
                <ServiceCard key={s.number} service={s} detailed />
              ))}
            </div>
          ) : (
            <EmptyState text="No hay servicios publicados todavía." />
          )}
          <div className="section-actions reveal">
            <Link href="/paquetes/" className="btn btn-primary">
              Ver paquetes y precios aprox.
            </Link>
            <Link href="/proyectos/" className="btn btn-ghost">
              Ver proyectos <Icon name="arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Proceso de contratación">
        <div className="section-inner">
          <SectionHeading index="(002) — Cómo trabajamos" title="De la consulta" accent="a la entrega" pose="leyendo" />
          <ProcessGrid steps={process} />
        </div>
      </section>

      <CtaBand message={contact.messages.services} />
    </>
  );
}
