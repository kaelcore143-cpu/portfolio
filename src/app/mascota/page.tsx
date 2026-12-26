import type { Metadata } from "next";
import { K01 } from "@/components/mascot/K01";
import { POSES, POSE_NAMES } from "@/components/mascot/poses";
import { PageHero } from "@/components/ui";

/* Hoja de poses de la mascota K-01 (herramienta interna: sin indexar y fuera del sitemap). */
export const metadata: Metadata = {
  title: "Mascota K-01 — hoja de poses",
  robots: { index: false, follow: false },
};

export default function MascotaPage() {
  return (
    <>
      <PageHero
        index="(K-01) — Mascota oficial"
        title="Hoja de"
        accent="poses"
        lead="Todas las poses disponibles del componente <K01 pose=… />. Para crear una nueva, edita src/components/mascot/poses.ts."
      />
      <section className="section section--tight" aria-label="Poses">
        <div className="section-inner">
          <ul className="k01-sheet">
            {POSE_NAMES.map((name) => (
              <li key={name} className="k01-sheet-item">
                <div className="k01-sheet-stage">
                  <K01 pose={name} />
                </div>
                <strong>{POSES[name].label}</strong>
                <code>pose=&quot;{name}&quot;</code>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
