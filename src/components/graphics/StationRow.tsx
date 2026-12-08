import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Una línea de metro en HTML para pasos con texto: horizontal en pantallas
 * anchas y vertical en móvil. Con `loop`, una línea de puntos devuelve el
 * último paso al primero. La línea se tiende y las estaciones se encienden
 * con el scroll; sin movimiento, todo está ya en su sitio.
 */
export function StationRow({
  items,
  loop,
  className,
}: {
  items: readonly { name: string; body: string }[];
  loop?: string;
  className?: string;
}) {
  const n = items.length;
  return (
    <div
      className={cn("relative", loop && "md:pt-7", className)}
      style={{ "--n": n } as CSSProperties}
    >
      {loop ? (
        <div aria-hidden="true" className="station-loop hidden md:block">
          <span className="station-loop-label">{loop}</span>
        </div>
      ) : null}
      <ol className="station-row">
        {items.map((item, index) => (
          <li
            key={item.name}
            className="station"
            style={{ "--i": index } as CSSProperties}
          >
            <span aria-hidden="true" className="station-dot">
              <span />
            </span>
            <p className="font-mono text-[0.68rem] tracking-[0.14em] uppercase">
              {item.name}
            </p>
            <p className="mt-1.5 text-sm text-pretty text-muted">{item.body}</p>
          </li>
        ))}
      </ol>
      {loop ? (
        <p className="mt-4 font-mono text-[0.62rem] tracking-[0.14em] text-muted uppercase md:hidden">
          ↺ {loop}
        </p>
      ) : null}
    </div>
  );
}
