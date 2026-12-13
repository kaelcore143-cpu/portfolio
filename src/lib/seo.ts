import type { Metadata } from "next";
import { packs } from "@/content/offers";
import { brand, contact, faq } from "@/content/site";
import { services } from "@/content/services";
import { SITE_URL } from "./asset";

export const DEFAULT_TITLE = "Desarrollo web y landing pages a medida | Kael Core®";
export const DEFAULT_DESCRIPTION =
  "Kael Core diseña y desarrolla landing pages y webs a medida para negocios en Colombia. Responsive, SEO básico y cotización por WhatsApp. NOT EQUAL.";

const OG_IMAGE = {
  url: "/assets/og-image.png",
  width: 1200,
  height: 630,
  alt: "Kael Core: landing pages y webs a medida",
};

/**
 * Metadatos por página. Next combina Open Graph de forma superficial,
 * así que cada página repite la imagen y el resto de campos aquí.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | Kael Core®` : DEFAULT_TITLE;
  return {
    title: title ?? { absolute: DEFAULT_TITLE },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: "es_CO",
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
    },
  };
}

/* ── JSON-LD ───────────────────────────────────────────────── */

const PERSON_ID = `${SITE_URL}/#person`;

/** Grafo base (todas las páginas): sitio, persona y servicios. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: brand.name,
        description: "Diseño y desarrollo de landing pages y webs a medida para negocios en Colombia.",
        inLanguage: "es",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: brand.name,
        url: `${SITE_URL}/`,
        jobTitle: brand.role,
        sameAs: [contact.instagram],
      },
      ...services.map((s) => ({
        "@type": "Service",
        "@id": `${SITE_URL}/servicios/#servicio-${s.number}`,
        name: s.title,
        description: s.description,
        provider: { "@id": PERSON_ID },
        areaServed: "CO",
      })),
    ],
  };
}

/**
 * Catálogo de paquetes. Los precios son APROXIMADOS: se publican como
 * precio mínimo ("desde") con PriceSpecification.minPrice, nunca como
 * precio cerrado.
 */
export function packsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${SITE_URL}/paquetes/#catalogo`,
    name: "Paquetes de desarrollo web Kael Core",
    url: `${SITE_URL}/paquetes/`,
    itemListElement: packs.map((p) => ({
      "@type": "Offer",
      name: `Paquete ${p.name}`,
      description: `${p.tagline} Precio aproximado desde ${p.price} ${p.currency}; el valor final depende de la complejidad. Incluye dominio gestionado el primer año y hosting.`,
      url: `${SITE_URL}/paquetes/#${p.id}`,
      seller: { "@id": PERSON_ID },
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: Number(p.priceValue),
        priceCurrency: p.currency,
      },
      itemOffered: {
        "@type": "Service",
        name: p.name,
        description: p.features.join(" · "),
        provider: { "@id": PERSON_ID },
      },
    })),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Inicio", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: SITE_URL + it.path,
    })),
  };
}
