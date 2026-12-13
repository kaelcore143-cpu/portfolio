import localFont from "next/font/local";

/* Tipografías autoalojadas (sin CDN de Google Fonts).
   Archivos .woff2 tomados de Fontsource (licencia SIL OFL 1.1).
   Cada familia se divide en dos subconjuntos: "latin" (español completo)
   y "latin-ext" (caracteres como la ō de "Café Nōva"). El navegador
   usa el segundo solo para los glifos que falten en el primero. */

export const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  display: "swap",
  variable: "--font-space-grotesk",
});

export const spaceGroteskExt = localFont({
  src: "./fonts/space-grotesk-latin-ext-wght-normal.woff2",
  weight: "300 700",
  display: "swap",
  preload: false,
  variable: "--font-space-grotesk-ext",
});

export const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

export const interExt = localFont({
  src: "./fonts/inter-latin-ext-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
  variable: "--font-inter-ext",
});

export const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-plex-mono",
});

export const plexMonoExt = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-ext-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-ext-500-normal.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-plex-mono-ext",
});

export const fontVariables = [
  spaceGrotesk.variable,
  spaceGroteskExt.variable,
  inter.variable,
  interExt.variable,
  plexMono.variable,
  plexMonoExt.variable,
].join(" ");
