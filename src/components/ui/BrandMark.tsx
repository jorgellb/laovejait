import { cn } from "@/lib/utils";

/**
 * La oveja: cuatro planchas pastel sobreimpresas forman el vellón, una por
 * capa de servicio; la cabeza y las patas van en tinta.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 32"
      className={cn("h-8 w-10 flex-none", className)}
    >
      <g className="brand-fleece">
        <circle cx="12" cy="14" r="7.5" className="fill-calima" />
        <circle cx="20" cy="10.5" r="7.5" className="fill-vidrio" />
        <circle cx="27" cy="15" r="7.5" className="fill-amatista" />
        <circle cx="18.5" cy="18.5" r="7.5" className="fill-salina" />
      </g>
      <g fill="currentColor">
        <ellipse cx="34.2" cy="18" rx="3.3" ry="4.2" />
        <rect x="13.4" y="24.5" width="1.8" height="5.5" rx="0.9" />
        <rect x="22.6" y="24.5" width="1.8" height="5.5" rx="0.9" />
      </g>
    </svg>
  );
}
