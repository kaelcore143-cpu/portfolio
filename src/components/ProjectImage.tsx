"use client";

import { useEffect, useRef } from "react";
import { asset, PLACEHOLDER } from "@/lib/asset";

/** Captura de proyecto con respaldo si el archivo no carga. */
export function ProjectImage({
  src,
  alt,
  aspect = "16/10",
  eager = false,
  className,
}: {
  src: string;
  alt: string;
  aspect?: string;
  eager?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLImageElement>(null);

  const fallback = (img: HTMLImageElement) => {
    if (img.dataset.fallback) return;
    img.dataset.fallback = "1";
    img.src = PLACEHOLDER;
    img.alt = "Imagen no disponible";
  };

  // Si la imagen falló antes de hidratar, onError ya no se dispara.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) fallback(img);
  }, []);

  return (
    <img
      ref={ref}
      src={asset(src)}
      alt={alt}
      width={1280}
      height={800}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
      style={{ aspectRatio: aspect }}
      onError={(e) => fallback(e.currentTarget)}
    />
  );
}
