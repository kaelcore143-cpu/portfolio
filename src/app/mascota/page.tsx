import type { Metadata } from "next";
import { Pose } from "@/components/brand";
import { K01_POSES, type MascotPose } from "@/components/mascot/k01-data";
import { PageHero } from "@/components/ui";

/* Hoja de poses de la mascota K-01 (herramienta interna: sin indexar y fuera del sitemap). */
export const metadata: Metadata = {
  title: "Mascota K-01 — hoja de poses",
  robots: { index: false, follow: false },
};

const names = Object.keys(K01_POSES) as MascotPose[];

export default function MascotaPage() {
  return (
    <>
      <PageHero
        index="(K-01) — Mascota oficial"
        title="Hoja de"
        accent="poses"
        lead="Todas las poses en SVG. Los archivos están en public/assets/mascota/k01/ y también sirven para redes o impresión."
        pose="celebrar"
      />
      <section className="section section--tight" aria-label="Poses">
        <div className="section-inner">
          <ul className="k01-sheet">
            {names.map((name) => (
              <li key={name} className="k01-sheet-item">
                <div className="k01-sheet-stage">
                  <Pose name={name} />
                </div>
                <strong>{K01_POSES[name].label}</strong>
                <code>pose=&quot;{name}&quot;</code>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
