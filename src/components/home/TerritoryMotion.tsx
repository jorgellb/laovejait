"use client";

import { useEffect, useRef, useState } from "react";
import { MotionGate } from "@/components/graphics/MotionGate";
import { cn } from "@/lib/utils";

/**
 * Envoltorio interactivo de la carta: las planchas siguen al puntero con un
 * desplazamiento mínimo (como un registro que se mueve) y un botón pausa los
 * paquetes y el pulso de la oficina, que se repiten sin fin.
 */
export function TerritoryMotion({
  children,
  caption,
  className,
}: {
  children: React.ReactNode;
  caption: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function place(x: number, y: number) {
    const element = ref.current;
    if (!element) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      element.style.setProperty("--px", x.toFixed(3));
      element.style.setProperty("--py", y.toFixed(3));
    });
  }

  function onPointerMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    place(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      ((event.clientY - rect.top) / rect.height) * 2 - 1,
    );
  }

  return (
    <figure
      ref={ref}
      data-paused={paused ? "" : undefined}
      onPointerMove={onPointerMove}
      onPointerLeave={() => place(0, 0)}
      className={cn("territory", className)}
    >
      <MotionGate />
      {children}
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-2">
        {caption}
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="tc-pause inline-flex items-center gap-2 rounded-full border border-border bg-background-panel px-3 py-1.5 font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase transition-colors hover:border-border-lit hover:text-foreground"
        >
          <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
          {paused ? "Reanudar animación" : "Pausar animación"}
        </button>
      </figcaption>
    </figure>
  );
}
