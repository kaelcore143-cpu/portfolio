"use client";

import { useRef, useState } from "react";
import type { Testimonial } from "@/content/types";
import { Icon } from "./Icon";

/** Carrusel accesible: flechas, puntos, teclado (← →) y swipe táctil. */
export function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);

  if (!items.length) {
    return (
      <div className="state" role="status">
        <div className="state-icon">
          <Icon name="inbox" />
        </div>
        <div className="state-title">Sin contenido</div>
        <p className="state-text">Aún no hay testimonios.</p>
      </div>
    );
  }

  const go = (i: number) => setIndex(Math.max(0, Math.min(i, items.length - 1)));
  const current = items[index];

  return (
    <div
      className="carousel"
      aria-roledescription="carrusel"
      aria-label="Testimonios de clientes"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(index - 1);
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(index + 1);
        }
      }}
      onTouchStart={(e) => {
        startX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (startX.current === null) return;
        const diff = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(diff) > 50) go(index + (diff < 0 ? 1 : -1));
        startX.current = null;
      }}
    >
      <div className="carousel-viewport">
        <div className="carousel-track" id="carouselTrack" style={{ transform: `translateX(-${index * 100}%)` }}>
          {items.map((t, i) => (
            <article
              key={`${t.author}-${i}`}
              className="testi-card carousel-slide"
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${items.length}`}
              aria-hidden={i !== index}
            >
              <p className="testi-text">&ldquo;{t.quote}&rdquo;</p>
              <div className="testi-author">
                <div className="testi-avatar" aria-hidden="true">
                  {(t.author || "·").charAt(0)}
                </div>
                <div className="testi-info">
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <button
          type="button"
          className="carousel-arrow"
          aria-label="Testimonio anterior"
          aria-controls="carouselTrack"
          disabled={index === 0}
          onClick={() => go(index - 1)}
        >
          <Icon name="arrow-left" />
        </button>
        <div className="carousel-dots" role="tablist" aria-label="Seleccionar testimonio">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              className="carousel-dot"
              role="tab"
              aria-label={`Ir al testimonio ${i + 1}`}
              aria-selected={i === index}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className="carousel-arrow"
          aria-label="Siguiente testimonio"
          aria-controls="carouselTrack"
          disabled={index === items.length - 1}
          onClick={() => go(index + 1)}
        >
          <Icon name="arrow-right" />
        </button>
      </div>
      <p className="visually-hidden" role="status" aria-live="polite">
        {`Testimonio ${index + 1} de ${items.length}: ${current.author}`}
      </p>
    </div>
  );
}
