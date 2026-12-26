/* Generado por brand/mascota/generador/construir_k01.py — no editar a mano. */

/** Poses de la mascota K-01: nombre, texto y tamaño del SVG (public/assets/mascota/k01/<pose>.svg). */
export const K01_POSES = {
  saludo: { label: "Saludando", w: 399, h: 394 },
  frente: { label: "De frente", w: 266, h: 611 },
  perfil: { label: "De perfil", w: 201, h: 611 },
  espalda: { label: "De espalda", w: 237, h: 611 },
  sentado: { label: "Sentada", w: 1004, h: 1606 },
  laptop: { label: "En la laptop", w: 426, h: 330 },
  pensando: { label: "Pensando", w: 321, h: 322 },
  relajado: { label: "Relajada", w: 362, h: 331 },
  leyendo: { label: "Leyendo", w: 389, h: 394 },
  durmiendo: { label: "Durmiendo", w: 372, h: 289 },
  celebrar: { label: "Celebrando", w: 477, h: 395 },
  senalar: { label: "Señalando", w: 421, h: 394 },
  idea: { label: "¡Idea!", w: 406, h: 394 },
  pulgar: { label: "Pulgar arriba", w: 391, h: 394 },
  encogido: { label: "¿Y ahora?", w: 444, h: 394 },
  cruzado: { label: "Brazos cruzados", w: 312, h: 394 },
  corazon: { label: "Con cariño", w: 317, h: 394 },
  cafe: { label: "Con café", w: 320, h: 394 },
  celular: { label: "En el celular", w: 333, h: 394 },
  gamer: { label: "Jugando", w: 327, h: 394 },
  lapiz: { label: "Diseñando", w: 373, h: 394 },
  lupa: { label: "Investigando", w: 403, h: 394 },
  llave: { label: "Reparando", w: 397, h: 395 },
  carta: { label: "Con el QR", w: 333, h: 394 },
  nivel1: { label: "Nivel 1 · Chispa", w: 720, h: 780 },
  nivel2: { label: "Nivel 2 · Impulso", w: 720, h: 780 },
  nivel3: { label: "Nivel 3 · Órbita", w: 720, h: 780 },
  nivel4: { label: "Nivel 4 · Poder total", w: 720, h: 780 },
} as const;

export type MascotPose = keyof typeof K01_POSES;
