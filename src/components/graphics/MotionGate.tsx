"use client";

import { useEffect, useRef } from "react";

/**
 * Pausa las animaciones CSS del elemento padre mientras está fuera de pantalla:
 * marca al padre con `data-motion="paused"` y globals.css detiene
 * `animation-play-state` en todo su subárbol.
 */
export function MotionGate() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const parent = markerRef.current?.parentElement;
    if (!parent || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.isIntersecting) parent.removeAttribute("data-motion");
        else parent.setAttribute("data-motion", "paused");
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(parent);

    return () => {
      observer.disconnect();
      parent.removeAttribute("data-motion");
    };
  }, []);

  return <span ref={markerRef} hidden aria-hidden="true" />;
}
