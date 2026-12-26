import type { ReactNode } from "react";
import {
  POSES,
  type Arm,
  type MascotPoseName,
  type MascotProp,
  type PoseDef,
} from "./poses";

/* ============================================================
   K-01 — mascota de Kael Core en SVG articulado.
   Basada en brand/mascota/Hoja_de_diseno_K-01.png: cabeza redonda sin
   rostro, cuerpo crema, contorno negro grueso y bufanda carmesí.
   Componente de servidor: no usa JS en el navegador.
   ============================================================ */

const C = {
  body: "#EEE1DD",
  line: "#141414",
  scarf: "#6F1420",
  scarfDark: "#4A0C15",
  scarfLight: "#8E1D2C",
  green: "#B8F23B",
  red: "#FF5A55",
};
const STROKE = 5;

// Esqueleto (unidades del viewBox 200×300)
const HEAD = { x: 100, y: 52, r: 40 };
const NECK = { x: 100, y: 96 };
const SHOULDER = { L: { x: 77, y: 114 }, R: { x: 123, y: 114 } };
const UPPER = 50;
const FORE = 46;
const ARM_W = 21;

const BODY_PATH =
  "M77 104 C66 120 64 160 66 196 L58 292 L96 292 L99 214 L101 214 L104 292 L142 292 L134 196 C136 160 134 120 123 104 Q100 95 77 104 Z";

function ArmPass({
  side,
  arm,
  pass,
}: {
  side: "L" | "R";
  arm: Arm;
  pass: "line" | "fill";
}) {
  const s = SHOULDER[side];
  const width = pass === "line" ? ARM_W + STROKE * 2 : ARM_W;
  const color = pass === "line" ? C.line : C.body;
  const seg = (len: number) => (
    <line
      x1={0}
      y1={0}
      x2={0}
      y2={len}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
  return (
    <g transform={`translate(${s.x} ${s.y}) rotate(${arm[0]})`}>
      <g className={`k01-upper k01-upper-${side}`}>
        {seg(UPPER)}
        <g transform={`translate(0 ${UPPER}) rotate(${arm[1]})`}>
          <g className={`k01-fore k01-fore-${side}`}>{seg(FORE)}</g>
        </g>
      </g>
    </g>
  );
}

/** Un brazo completo: primero todo el contorno, luego todo el relleno (unión sin costuras). */
function ArmShape({ side, arm }: { side: "L" | "R"; arm: Arm }) {
  return (
    <g className={`k01-arm k01-arm-${side}`}>
      <ArmPass side={side} arm={arm} pass="line" />
      <ArmPass side={side} arm={arm} pass="fill" />
    </g>
  );
}

function ScarfBack({ wind }: { wind: number }) {
  // La punta trasera vuela hacia la izquierda según el viento (0–1).
  const tx = 52 - 32 * wind;
  const ty = 188 - 70 * wind;
  return (
    <path
      className="k01-scarf-back"
      d={`M80 100 C62 116 ${tx + 14} ${ty - 40} ${tx} ${ty} L${tx + 18} ${ty + 6} C${tx + 30} ${ty - 34} 78 128 90 112 Z`}
      fill={C.scarfDark}
      stroke={C.line}
      strokeWidth={STROKE}
      strokeLinejoin="round"
    />
  );
}

function ScarfFront() {
  return (
    <g className="k01-scarf-front">
      <path
        d="M80 108 C75 130 82 150 75 174 L92 172 C94 150 91 128 95 112 Z"
        fill={C.scarf}
        stroke={C.line}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <path
        d="M78 164 L92 163"
        stroke={C.scarfDark}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </g>
  );
}

function ScarfWrap() {
  return (
    <g className="k01-scarf-wrap">
      <path
        d="M61 97 C64 80 136 80 139 97 C141 110 127 118 100 118 C73 118 59 110 61 97 Z"
        fill={C.scarf}
        stroke={C.line}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <path
        d="M68 103 C84 111 116 111 132 101"
        fill="none"
        stroke={C.scarfDark}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path
        d="M72 92 C88 97 112 97 128 91"
        fill="none"
        stroke={C.scarfLight}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </g>
  );
}

function Prop({ name }: { name: MascotProp }): ReactNode {
  switch (name) {
    case "laptop":
      return (
        <g className="k01-prop k01-prop-laptop">
          <polygon
            points="54,196 72,136 158,136 144,196"
            fill="#111"
            stroke={C.body}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <rect
            x={98}
            y={158}
            width={16}
            height={13}
            fill={C.scarfLight}
            transform="skewX(-17)"
          />
          <line
            x1={36}
            y1={197}
            x2={166}
            y2={197}
            stroke={C.body}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>
      );
    case "libro":
      return (
        <g
          className="k01-prop k01-prop-libro"
          stroke={C.line}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        >
          <polygon points="62,136 100,148 100,192 60,180" fill={C.scarfLight} />
          <polygon points="100,148 140,134 142,178 100,192" fill={C.scarf} />
          <line
            x1={70}
            y1={150}
            x2={92}
            y2={157}
            stroke={C.body}
            strokeWidth={2}
            opacity={0.6}
          />
          <line
            x1={70}
            y1={160}
            x2={92}
            y2={167}
            stroke={C.body}
            strokeWidth={2}
            opacity={0.6}
          />
        </g>
      );
    case "puntos":
      return (
        <g className="k01-prop k01-prop-puntos" fill={C.body}>
          <circle cx={150} cy={18} r={4} />
          <circle cx={163} cy={18} r={4} />
          <circle cx={176} cy={18} r={4} />
        </g>
      );
    case "zzz":
      return (
        <g
          className="k01-prop k01-prop-zzz"
          fill="none"
          stroke={C.body}
          strokeWidth={4}
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M140 38 h18 l-18 20 h18" />
          <path d="M124 66 h11 l-11 12 h11" />
        </g>
      );
    case "exclamacion":
      return (
        <g
          className="k01-prop k01-prop-exclamacion"
          stroke={C.body}
          strokeWidth={5}
          strokeLinecap="round"
        >
          <line x1={150} y1={10} x2={152} y2={26} />
          <line x1={164} y1={18} x2={170} y2={30} />
          <line x1={170} y1={40} x2={182} y2={40} />
        </g>
      );
    case "pregunta":
      return (
        <g
          className="k01-prop k01-prop-pregunta"
          fill="none"
          stroke={C.green}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M148 18 C150 4 174 4 174 18 C174 28 162 28 162 40" />
          <circle cx={162} cy={52} r={2} fill={C.green} />
        </g>
      );
    case "corazon":
      return (
        <path
          className="k01-prop k01-prop-corazon"
          d="M100 176 C78 160 74 146 86 140 C94 136 100 144 100 148 C100 144 106 136 114 140 C126 146 122 160 100 176 Z"
          fill={C.red}
          stroke={C.line}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
      );
    case "rayo":
      return (
        <polygon
          className="k01-prop k01-prop-rayo"
          points="166,6 150,34 162,34 154,58 178,26 165,26 174,6"
          fill={C.green}
          stroke={C.line}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      );
  }
}

/** Accesorios que van entre el torso y los brazos delanteros (las manos los sostienen). */
const PROPS_BEHIND_HANDS: MascotProp[] = ["corazon"];

export function K01({
  pose = "frente",
  className,
  title,
  animate = true,
}: {
  pose?: MascotPoseName;
  className?: string;
  /** Texto accesible. Sin título la figura es decorativa. */
  title?: string;
  /** false = pose fija, sin animación. */
  animate?: boolean;
}) {
  const p: PoseDef = POSES[pose];
  const bust = p.crop === "bust";
  const front = p.front ?? null;
  const isFront = (s: "L" | "R") => front === "both" || front === s;
  const behindHead = !!p.armsBehindHead;
  const backArms = (["L", "R"] as const).filter(
    (s) => !isFront(s) && !behindHead,
  );
  const frontArms = (["L", "R"] as const).filter((s) => isFront(s));
  const arm = (s: "L" | "R") => (s === "L" ? p.armL : p.armR);
  const propBehindHands = p.prop && PROPS_BEHIND_HANDS.includes(p.prop);
  // Cabeza apoyada sobre los brazos (dormir): se dibuja al final, encima de todo.
  const headOnTop = (p.headDrop ?? 0) > 20;

  const head = (
    <g
      className="k01-head"
      transform={`translate(0 ${p.headDrop ?? 0}) rotate(${p.head ?? 0} ${NECK.x} ${NECK.y})`}
    >
      <circle
        cx={HEAD.x}
        cy={HEAD.y}
        r={HEAD.r}
        fill={C.body}
        stroke={C.line}
        strokeWidth={STROKE}
      />
    </g>
  );

  const cls = [
    "k01",
    `k01--${pose}`,
    bust ? "k01--bust" : "",
    animate && p.anim ? `k01--anim-${p.anim}` : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      className={cls}
      viewBox={bust ? "-10 -6 220 206" : "-10 -14 220 314"}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      preserveAspectRatio="xMidYMax meet"
    >
      {bust ? (
        <defs>
          <clipPath id={`k01-bust-${pose}`}>
            <rect x={-10} y={-40} width={220} height={240} />
          </clipPath>
        </defs>
      ) : null}
      <g clipPath={bust ? `url(#k01-bust-${pose})` : undefined}>
        <g
          className="k01-figure"
          transform={p.lean ? `rotate(${p.lean} 100 292)` : undefined}
        >
          <ScarfBack wind={p.wind ?? 0.15} />
          {backArms.map((s) => (
            <ArmShape key={s} side={s} arm={arm(s)} />
          ))}
          <path
            className="k01-body"
            d={BODY_PATH}
            fill={C.body}
            stroke={C.line}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          <path
            d="M100 214 L100 236"
            stroke={C.line}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <ScarfFront />
          {behindHead
            ? (["L", "R"] as const).map((s) => (
                <ArmShape key={s} side={s} arm={arm(s)} />
              ))
            : null}
          {headOnTop ? null : head}
          <ScarfWrap />
          {propBehindHands && p.prop ? <Prop name={p.prop} /> : null}
          {frontArms.map((s) => (
            <ArmShape key={s} side={s} arm={arm(s)} />
          ))}
          {headOnTop ? head : null}
          {!propBehindHands && p.prop ? <Prop name={p.prop} /> : null}
        </g>
      </g>
    </svg>
  );
}
