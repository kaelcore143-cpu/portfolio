"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { brand, contact, nav } from "@/content/site";
import { waLink, waProps } from "@/lib/whatsapp";

/** Barra de navegación fija con menú móvil (Escape y clic fuera cierran). */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const burgerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Cerrar el menú al cambiar de ruta.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!burgerRef.current?.contains(t) && !listRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <nav className="site-nav" aria-label="Navegación principal">
      <Link href="/" className="nav-logo">
        <img src="/assets/logo-kael-core-light.svg" alt="" width={34} height={34} aria-hidden="true" />
        <span>{brand.name}</span>
      </Link>
      <ul ref={listRef} id="navLinks" className={open ? "nav-links open" : "nav-links"}>
        {nav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          </li>
        ))}
        <li>
          <a className="nav-cta" {...waProps(waLink(contact.whatsappText))} onClick={() => setOpen(false)}>
            Contactar
          </a>
        </li>
      </ul>
      <button
        ref={burgerRef}
        className="hamburger"
        type="button"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="navLinks"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
