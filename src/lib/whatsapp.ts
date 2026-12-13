import { contact } from "@/content/site";

/** URL de WhatsApp con mensaje prellenado. null si falta el número
    (los botones se deshabilitan con aria-disabled en ese caso). */
export function waLink(text: string): string | null {
  if (!contact.whatsapp) return null;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Props para renderizar un enlace WhatsApp deshabilitado si no hay número. */
export function waProps(url: string | null): {
  href?: string;
  target?: "_blank";
  rel?: "noopener";
  "aria-disabled"?: true;
  title?: string;
} {
  if (url) return { href: url, target: "_blank", rel: "noopener" };
  return { "aria-disabled": true, title: "Contacto no disponible" };
}
