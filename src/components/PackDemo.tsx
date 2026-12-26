"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { Icon } from "./Icon";

const PC_WIDTH = 1200;
type Device = "pc" | "cel";

/**
 * Visor del sitio de ejemplo de un paquete (public/ejemplos/<id>/).
 * Es la página real dentro de un iframe: en PC se dibuja a 1200 px y se
 * escala al ancho disponible; en celular se muestra a tamaño natural.
 */
export function PackDemo({ id, name, tryIt }: { id: string; name: string; tryIt: string[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [choice, setChoice] = useState<Device | null>(null);
  // Con index.html explícito: `next dev` no resuelve carpetas de public/.
  const src = asset(`/ejemplos/${id}/index.html`);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Sin elección del visitante: celular en pantallas angostas, PC en el resto.
  const device: Device = choice ?? (width && width < 700 ? "cel" : "pc");
  const pc = device === "pc";
  const inner = pc ? width - 2 : Math.min(width, 391) - 24;
  const scale = pc ? Math.min(1, inner / PC_WIDTH) : 1;
  const height = pc ? Math.max(260, Math.min(660, inner * 0.58)) : 660;

  return (
    <div className="demo">
      <div className="demo-bar">
        <p className="demo-try">
          <strong>Pruébalo:</strong>
          {tryIt.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
        <div className="demo-toggle" role="group" aria-label="Ver el ejemplo en">
          <button type="button" aria-pressed={pc} onClick={() => setChoice("pc")}>
            PC
          </button>
          <button type="button" aria-pressed={!pc} onClick={() => setChoice("cel")}>
            Celular
          </button>
        </div>
      </div>
      <div ref={stageRef} className="demo-stage">
        <div className={`demo-frame demo-frame--${device}`}>
          {pc ? (
            <div className="demo-url" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>Ejemplo · {name}</span>
            </div>
          ) : null}
          <div className="demo-view" style={{ height }}>
            {width ? (
              <iframe
                src={src}
                title={`Sitio de ejemplo: ${name} (negocio ficticio)`}
                loading="lazy"
                style={{
                  width: pc ? Math.max(PC_WIDTH, inner) : inner,
                  height: height / scale,
                  transform: scale < 1 ? `scale(${scale})` : undefined,
                }}
              />
            ) : null}
          </div>
        </div>
      </div>
      <p className="demo-foot">
        <a href={src} target="_blank" rel="noopener" className="project-link">
          Abrir el ejemplo en pantalla completa <Icon name="arrow-right" />
        </a>
      </p>
    </div>
  );
}
