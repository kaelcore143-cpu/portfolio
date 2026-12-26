"use client";

import { useEffect, useRef } from "react";

/**
 * Efectos de interacción ("juice"), todos opcionales:
 *  · .fx-spot  → luz que sigue al puntero dentro de la tarjeta (--mx/--my).
 *  · .fx-tilt  → inclinación 3D leve según el puntero (--rx/--ry).
 *  · Halo carmesí que sigue al cursor por la página.
 *    Los tres solo con mouse (hover + puntero fino); en celular no corren.
 *  · Ráfaga de "≠" al pulsar botones principales y WhatsApp (también en táctil).
 * Con prefers-reduced-motion no se activa nada.
 * Un solo listener delegado: no hay que registrar cada tarjeta.
 */
export function Juice() {
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const finePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    const halo = haloRef.current;

    let raf = 0;
    let lastEvent: PointerEvent | null = null;
    let tilted: HTMLElement | null = null;

    const resetTilt = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    };

    const frame = () => {
      raf = 0;
      const e = lastEvent;
      if (!e) return;
      if (halo) halo.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

      const target = e.target instanceof Element ? e.target : null;
      const spot = target?.closest<HTMLElement>(".fx-spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      const tilt = target?.closest<HTMLElement>(".fx-tilt") ?? null;
      if (tilt !== tilted) {
        resetTilt(tilted);
        tilted = tilt;
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.setProperty("--rx", `${(-py * 6).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${(px * 6).toFixed(2)}deg`);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      lastEvent = e;
      if (!raf) raf = window.requestAnimationFrame(frame);
    };
    const onLeaveWindow = () => {
      resetTilt(tilted);
      tilted = null;
      halo?.classList.remove("is-on");
    };
    const onEnterWindow = () => halo?.classList.add("is-on");

    if (finePointer) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeaveWindow);
      document.documentElement.addEventListener("mouseenter", onEnterWindow);
      halo?.classList.add("is-on");
    }

    // Ráfaga de ≠ al pulsar
    const onDown = (e: PointerEvent) => {
      const btn = e.target instanceof Element ? e.target.closest(".btn-primary, .wa-float, .nav-cta") : null;
      if (!btn) return;
      burst(e.clientX, e.clientY);
    };
    document.addEventListener("pointerdown", onDown, { passive: true });

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
      document.documentElement.removeEventListener("mouseenter", onEnterWindow);
    };
  }, []);

  return <div ref={haloRef} className="cursor-halo" aria-hidden="true" />;
}

const BURST_COLORS = ["#B8F23B", "#FF5A55", "#F2F0EA", "#C42A3A"];

function burst(x: number, y: number) {
  const layer = document.createElement("div");
  layer.className = "burst";
  layer.setAttribute("aria-hidden", "true");
  layer.style.left = `${x}px`;
  layer.style.top = `${y}px`;
  const n = 9;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    const angle = (Math.PI * 2 * i) / n + Math.random() * 0.5;
    const dist = 38 + Math.random() * 34;
    s.textContent = "≠";
    s.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    s.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    s.style.setProperty("--rot", `${(Math.random() - 0.5) * 220}deg`);
    s.style.color = BURST_COLORS[i % BURST_COLORS.length];
    layer.appendChild(s);
  }
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 750);
}
