import type { ReactNode } from "react";
import { waLink, waProps } from "@/lib/whatsapp";

/** Enlace a WhatsApp con mensaje prellenado.
    Si falta el número en site.ts, queda deshabilitado (aria-disabled). */
export function WaLink({
  message,
  className,
  children,
  ariaLabel,
}: {
  message: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a className={className} aria-label={ariaLabel} {...waProps(waLink(message))}>
      {children}
    </a>
  );
}
