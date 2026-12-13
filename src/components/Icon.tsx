import type { IconType } from "react-icons";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaCircle,
  FaCode,
  FaGamepad,
  FaGaugeHigh,
  FaInbox,
  FaInstagram,
  FaList,
  FaMinus,
  FaPenRuler,
  FaRotate,
  FaWhatsapp,
  FaWindowMaximize,
} from "react-icons/fa6";

/* Iconos como SVG inline (sin CDN de Font Awesome).
   Las claves conservan los nombres de Font Awesome que usa el contenido
   (p. ej. `icon: "fa-code"` en src/content/services.ts). */
const ICONS: Record<string, IconType> = {
  "fa-code": FaCode,
  "fa-window-maximize": FaWindowMaximize,
  "fa-pen-ruler": FaPenRuler,
  "fa-gauge-high": FaGaugeHigh,
  "fa-list": FaList,
  "fa-rotate": FaRotate,
  "fa-gamepad": FaGamepad,
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
  "arrow-right": FaArrowRight,
  "arrow-left": FaArrowLeft,
  check: FaCheck,
  minus: FaMinus,
  inbox: FaInbox,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = ICONS[name] ?? FaCircle;
  return <Cmp className={className ? `icon ${className}` : "icon"} aria-hidden="true" focusable="false" />;
}
