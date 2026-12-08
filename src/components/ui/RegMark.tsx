import { cn } from "@/lib/utils";

/**
 * Marca de registro de imprenta. La plancha pastel de la capa llega algo
 * desplazada y encaja con el trazo cuando se apunta o enfoca la tarjeta.
 */
export function RegMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn("size-6 flex-none overflow-visible", className)}
    >
      <circle
        className="reg-plate fill-[var(--layer,var(--calima))]"
        cx="12"
        cy="12"
        r="7"
      />
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        <circle cx="12" cy="12" r="7" />
        <path d="M12 1.5v21M1.5 12h21" />
      </g>
    </svg>
  );
}
