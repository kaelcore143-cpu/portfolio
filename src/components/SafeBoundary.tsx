"use client";

import { Component, type ReactNode } from "react";

/**
 * Equivalente React del `guard()` del sitio anterior: si un efecto visual
 * (animación, carrusel…) falla, se oculta solo esa pieza y el resto de la
 * página sigue visible. Nunca muestra el error al visitante.
 */
export class SafeBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error(error);
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
