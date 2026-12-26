/* ============================================================
   Poses de la mascota K-01 (versión SVG articulada).

   Cada pose es una lista de ángulos en grados:
   · Brazos: [hombro, codo]. 0 = colgando recto hacia abajo.
     Brazo izquierdo de la imagen (L): positivo = hacia afuera/arriba.
     Brazo derecho de la imagen (R):  negativo = hacia afuera/arriba.
     El codo gira relativo al brazo superior.
   · head: inclinación de la cabeza (positivo = hacia la derecha).
   · headDrop: baja la cabeza (px) — para dormir o asomarse.
   · lean: inclinación de todo el cuerpo desde los pies.
   · wind: cuánto vuela la bufanda (0 a 1).
   · crop "bust": solo medio cuerpo (como las expresiones de la hoja).
   · prop: accesorio (laptop, libro, puntos, zzz, "!", "?", corazón, rayo).
   · front: qué brazo se dibuja delante del torso (por defecto ninguno).
   · anim: animación opcional (saludo, respirar, celebrar, escribir).

   Para crear una pose nueva: copia una parecida, cambia los ángulos
   y mírala en /mascota/ con `npm run dev`.
   ============================================================ */

export type Arm = [shoulder: number, elbow: number];
export type MascotProp = "laptop" | "libro" | "puntos" | "zzz" | "exclamacion" | "pregunta" | "corazon" | "rayo";
export type MascotAnim = "saludo" | "respirar" | "celebrar" | "escribir";

export interface PoseDef {
  label: string;
  armL: Arm;
  armR: Arm;
  head?: number;
  headDrop?: number;
  lean?: number;
  wind?: number;
  crop?: "full" | "bust";
  prop?: MascotProp;
  front?: "L" | "R" | "both";
  /** Brazos detrás de la cabeza (pose relajada). */
  armsBehindHead?: boolean;
  anim?: MascotAnim;
}

export const POSES = {
  frente: { label: "De frente", armL: [8, 0], armR: [-8, 0], anim: "respirar" },
  saludo: { label: "Saludando", armL: [8, 0], armR: [-148, 22], head: 6, wind: 0.5, prop: "exclamacion", front: "R", anim: "saludo" },
  celebrar: { label: "Celebrando", armL: [152, -18], armR: [-152, 18], wind: 1, prop: "rayo", anim: "celebrar" },
  senalar: { label: "Señalando", armL: [10, 0], armR: [-92, -6], head: 8, wind: 0.3, front: "R" },
  pensando: { label: "Pensando", armL: [12, 0], armR: [-25, 173], head: 10, prop: "puntos", front: "R" },
  cruzado: { label: "Brazos cruzados", armL: [-6, -100], armR: [6, 100], head: -4, front: "both" },
  relajado: { label: "Relajado", armL: [145, 87], armR: [-145, -87], head: -6, armsBehindHead: true },
  encogido: { label: "¿Y ahora?", armL: [42, -112], armR: [-42, 112], head: -12, prop: "pregunta" },
  idea: { label: "¡Idea!", armL: [10, 0], armR: [-168, 0], head: 6, prop: "exclamacion", wind: 0.4, front: "R" },
  corazon: { label: "Con cariño", armL: [-14, -118], armR: [14, 118], head: 8, prop: "corazon", front: "both" },
  laptop: { label: "En la laptop", armL: [-12, -40], armR: [12, 40], head: 4, crop: "bust", prop: "laptop", anim: "escribir" },
  leyendo: { label: "Leyendo", armL: [-4, -104], armR: [4, 104], head: 10, crop: "bust", prop: "libro", front: "both" },
  durmiendo: { label: "Durmiendo", armL: [-8, -92], armR: [8, 92], headDrop: 46, head: -8, crop: "bust", prop: "zzz", front: "both", anim: "respirar" },
} satisfies Record<string, PoseDef>;

export type MascotPoseName = keyof typeof POSES;
export const POSE_NAMES = Object.keys(POSES) as MascotPoseName[];
