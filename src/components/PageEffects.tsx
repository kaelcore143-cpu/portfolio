"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Efectos globales y opcionales:
 *  · Barra de progreso de lectura.
 *  · Entrada "reveal" de bloques al hacer scroll.
 *
 * Resiliencia: los bloques .reveal solo se ocultan mientras <html> tenga la
 * clase `js-reveal`. Un script mínimo en <head> (src/lib/reveal-boot.ts) la pone antes
 * del primer pintado para evitar parpadeos, y la retira a los 3 s si este
 * componente no llegó a activarse. Sin JS, o si algo falla, todo queda visible.
 */

export function PageEffects() {
  const progressRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Progreso de lectura
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    let ticking = false;
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? doc.scrollTop / max : 0;
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Reveal (se vuelve a escanear en cada ruta)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.visible)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    try {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              io.unobserve(e.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
      );
      els.forEach((el) => io.observe(el));
      document.documentElement.classList.add("js-reveal");
      (window as unknown as { __kcReveal?: boolean }).__kcReveal = true;
      return () => io.disconnect();
    } catch (err) {
      document.documentElement.classList.remove("js-reveal");
      console.error(err);
    }
  }, [pathname]);

  return <div ref={progressRef} className="scroll-progress" aria-hidden="true" />;
}
