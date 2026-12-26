import type { Metadata } from "next";
import Link from "next/link";
import { Mascot } from "@/components/brand";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <section className="page-hero page-hero--404" aria-label="Página no encontrada">
      <div className="section-inner">
        <Mascot size={150} className="notfound-mascot" label="Mascota de Kael Core saludando" />
        <span className="section-index">(404) — Ruta no encontrada</span>
        <h1 className="page-title">
          Esta página <span className="accent">≠ existe</span>
        </h1>
        <p className="page-lead">Puede que el enlace haya cambiado. Estas rutas sí funcionan:</p>
        <div className="section-actions">
          <Link href="/" className="btn btn-primary">
            Ir al inicio
          </Link>
          <Link href="/paquetes/" className="btn btn-ghost">
            Paquetes <Icon name="arrow-right" />
          </Link>
          <Link href="/proyectos/" className="btn btn-ghost">
            Proyectos <Icon name="arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
