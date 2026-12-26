import Link from "next/link";
import { brand, contact } from "@/content/site";
import { Wordmark } from "./brand";
import { Icon } from "./Icon";
import { WaLink } from "./WaLink";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Wordmark />
          <span>
            © {year} {brand.name}
            {brand.registered} · NOT EQUAL.
          </span>
        </div>
        <nav className="footer-links" aria-label="Enlaces del pie de página">
          <Link href="/servicios/">Servicios</Link>
          <Link href="/proyectos/">Proyectos</Link>
          <Link href="/paquetes/">Paquetes</Link>
          <Link href="/contacto/">Contacto</Link>
          <WaLink message={contact.whatsappText}>WhatsApp</WaLink>
          <a href={contact.instagram} target="_blank" rel="noopener">
            Instagram
          </a>
        </nav>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <WaLink message={contact.whatsappText} className="wa-float" ariaLabel="Escríbeme por WhatsApp">
      <span className="wa-tooltip">¡Escríbeme!</span>
      <Icon name="whatsapp" />
    </WaLink>
  );
}
