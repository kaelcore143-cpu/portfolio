import type { CSSProperties } from "react";
import type { MascotPose } from "@/content/types";

/* ============================================================
   Piezas de marca: símbolo ≠ con estilo glitch, wordmark y mascota.
   Todo es SVG/CSS: nítido en cualquier tamaño y sin JS.
   Referencias originales en brand/logo-glitch/ y brand/mascota/.
   ============================================================ */

/** Símbolo ≠ con "líneas de velocidad" (redibujo vectorial del logo glitch). */
export function GlitchMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      className={className ? `glitch-mark ${className}` : "glitch-mark"}
      viewBox="0 0 160 100"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {/* líneas de velocidad (izquierda / derecha) */}
      <g className="gm-lines" fill="currentColor">
        <rect x="6" y="30" width="26" height="2.2" opacity=".55" />
        <rect x="14" y="38" width="18" height="1.6" opacity=".35" />
        <rect x="2" y="57" width="34" height="2.2" opacity=".6" />
        <rect x="18" y="66" width="16" height="1.6" opacity=".35" />
        <rect x="126" y="24" width="22" height="1.6" opacity=".4" />
        <rect x="124" y="44" width="30" height="2.2" opacity=".55" />
        <rect x="128" y="63" width="20" height="1.6" opacity=".4" />
        <rect x="120" y="74" width="12" height="2.2" opacity=".5" />
      </g>
      {/* barras del = */}
      <g className="gm-bars" fill="currentColor">
        <rect x="40" y="33" width="80" height="10" />
        <rect x="40" y="57" width="80" height="10" />
        {/* cortes glitch */}
        <rect className="gm-slice" x="44" y="35" width="22" height="2" fill="var(--gm-cut, #111)" />
        <rect className="gm-slice" x="92" y="61" width="18" height="2" fill="var(--gm-cut, #111)" />
      </g>
      {/* barra diagonal */}
      <polygon className="gm-slash" points="96,6 106,6 64,94 54,94" fill="currentColor" />
    </svg>
  );
}

/** Wordmark "Kael ≠ Core". */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className ? `wordmark ${className}` : "wordmark"}>
      <span>Kael</span>
      <GlitchMark className="wordmark-mark" />
      <span>Core</span>
    </span>
  );
}

/**
 * Mascota de Kael Core saludando (sprite de 9 cuadros, animado con CSS).
 * `wave`: saluda en bucle; si es false se queda quieta.
 * Con prefers-reduced-motion se queda en el primer cuadro.
 */
export function Mascot({
  size = 140,
  wave = true,
  label = "Mascota de Kael Core saludando",
  className,
  style,
}: {
  size?: number;
  wave?: boolean;
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const cls = ["mascot", wave ? "mascot--wave" : "", className ?? ""].filter(Boolean).join(" ");
  return <span className={cls} role="img" aria-label={label} style={{ ["--mascot-h" as string]: `${size}px`, ...style }} />;
}

/** Tamaño real de cada pose (px), para reservar espacio y evitar saltos. */
const POSE_SIZE: Record<MascotPose, [number, number]> = {
  durmiendo: [198, 148],
  espalda: [130, 304],
  frente: [143, 304],
  laptop: [212, 165],
  leyendo: [193, 196],
  pensando: [157, 162],
  perfil: [107, 304],
  relajado: [176, 167],
  saludo: [198, 196],
};

/**
 * Mascota K-01 en una pose fija (recortada de brand/mascota/Hoja_de_diseno_K-01.png).
 * Decorativa: el texto de la sección ya dice lo mismo, así que no se anuncia.
 */
export function Pose({ name, className, eager = false }: { name: MascotPose; className?: string; eager?: boolean }) {
  const [w, h] = POSE_SIZE[name];
  return (
    <img
      src={`/assets/mascota/poses/${name}.webp`}
      alt=""
      aria-hidden="true"
      width={w}
      height={h}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={["pose", `pose--${name}`, className ?? ""].filter(Boolean).join(" ")}
    />
  );
}
