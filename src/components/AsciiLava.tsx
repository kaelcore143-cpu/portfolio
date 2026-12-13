"use client";

import { useEffect, useRef } from "react";

/* ============================================================
   Lámpara de lava ASCII (fondo del hero). Portado de ascii-lava.js.
   · Canvas sin dependencias: "metaballs" dibujadas con caracteres
     ASCII en verde de marca.
   · Se pausa fuera de pantalla y con la pestaña oculta.
   · Con prefers-reduced-motion sigue activa al 45% de velocidad.
     Es intencional (decisión de diseño): no cambiarlo a parada total.
   · Si algo falla, se detiene en silencio: el hero sigue legible.
   ============================================================ */

const RAMP = " .:-=+*#%@";
const FONT = 13;
const CELL_W = 7.8;
const CELL_H = 13;
const REDUCED_SPEED = 0.45;

interface Blob {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  pulse: number;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

export function AsciiLava() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !hero || !ctx) return;

    const reduceQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)") ?? null;
    let reduce = !!reduceQuery?.matches;

    const monoFamily =
      getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() ||
      '"IBM Plex Mono", ui-monospace, monospace';
    const font = `${FONT}px ${monoFamily}`;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let blobs: Blob[] = [];
    let raf = 0;
    let lastDraw = 0;
    let startTime = 0;
    let visible = true;
    let broken = false;

    function buildBlobs() {
      const count = clamp(Math.round(cols / 16), 4, 8);
      blobs = [];
      for (let i = 0; i < count; i++) {
        blobs.push({
          x: rand(0.12, 0.88),
          y: rand(-0.15, 1.15),
          r: rand(0.07, 0.15),
          vy: rand(0.05, 0.12) * (i % 2 ? 1 : -1),
          sway: rand(0.25, 0.7),
          phase: rand(0, Math.PI * 2),
          pulse: rand(0.5, 1.2),
        });
      }
    }

    function render(t: number) {
      ctx!.clearRect(0, 0, width, height);
      ctx!.font = font;
      ctx!.textBaseline = "top";

      const buckets: number[][] = Array.from({ length: RAMP.length }, () => []);

      for (let gy = 0; gy < rows; gy++) {
        const py = (gy + 0.5) * CELL_H;
        for (let gx = 0; gx < cols; gx++) {
          const px = (gx + 0.5) * CELL_W;
          let field = 0;
          for (const b of blobs) {
            const bx = (b.x + Math.sin(t * b.sway + b.phase) * 0.07) * width;
            const by = b.y * height;
            const rr = b.r * width * (1 + 0.12 * Math.sin(t * b.pulse + b.phase));
            const dx = px - bx;
            const dy = py - by;
            field += (rr * rr) / (dx * dx + dy * dy + 1);
          }
          if (field < 0.85) continue;
          const idx = clamp(Math.floor(((field - 0.85) / 1.6) * (RAMP.length - 1)), 1, RAMP.length - 1);
          buckets[idx].push(px, py);
        }
      }

      for (let i = 1; i < RAMP.length; i++) {
        const list = buckets[i];
        if (!list.length) continue;
        const alpha = 0.18 + (i / (RAMP.length - 1)) * 0.55;
        ctx!.fillStyle = `rgba(184, 242, 59, ${alpha.toFixed(2)})`;
        const ch = RAMP.charAt(i);
        for (let k = 0; k < list.length; k += 2) ctx!.fillText(ch, list[k], list[k + 1]);
      }
    }

    function safely(fn: () => void) {
      if (broken) return;
      try {
        fn();
      } catch (err) {
        broken = true;
        pause();
        console.error(err);
      }
    }

    const elapsed = () => (startTime ? performance.now() / 1000 - startTime : 0);

    function resize() {
      safely(() => {
        const rect = hero!.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas!.width = Math.round(width * dpr);
        canvas!.height = Math.round(height * dpr);
        ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
        cols = Math.ceil(width / CELL_W);
        rows = Math.ceil(height / CELL_H);
        buildBlobs();
        render(elapsed());
      });
    }

    function step(now: number) {
      safely(() => {
        if (!startTime) startTime = now / 1000;
        const dt = Math.min(0.05, (now - lastDraw) / 1000 || 0);
        const speed = reduce ? REDUCED_SPEED : 1;
        for (const b of blobs) {
          b.y += b.vy * speed * dt;
          if (b.y > 1.2) b.y = -0.2;
          if (b.y < -0.2) b.y = 1.2;
        }
        lastDraw = now;
        render(now / 1000 - startTime);
        raf = window.requestAnimationFrame(step);
      });
    }

    function play() {
      if (raf || broken || !visible || document.hidden) return;
      lastDraw = 0;
      raf = window.requestAnimationFrame(step);
    }

    function pause() {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function sync() {
      if (!visible || document.hidden) {
        pause();
        safely(() => render(elapsed()));
        return;
      }
      play();
    }

    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              visible = entries[0].isIntersecting;
              sync();
            },
            { threshold: 0 },
          )
        : null;
    io?.observe(hero);

    const onMotionChange = () => {
      reduce = !!reduceQuery?.matches;
      sync();
    };
    reduceQuery?.addEventListener?.("change", onMotionChange);
    document.addEventListener("visibilitychange", sync);

    const ro = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(hero);
    else window.addEventListener("resize", resize);

    resize();
    sync();

    return () => {
      pause();
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener("resize", resize);
      reduceQuery?.removeEventListener?.("change", onMotionChange);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <canvas ref={ref} className="hero-ascii" aria-hidden="true" />;
}
