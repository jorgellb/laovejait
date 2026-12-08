import { MotionGate } from "@/components/graphics/MotionGate";
import type { Layer } from "@/design/layers";
import { cn } from "@/lib/utils";

/**
 * paper: sobre la porcelana. plate: lámina redondeada separada del borde de
 * la ventana, en gris porcelana o en el pastel de `layer`. noche: lámina
 * oscura donde los pasteles brillan.
 */
type Tone = "paper" | "plate" | "noche";

export function SectionFrame({
  children,
  id,
  aliasId,
  className,
  tone = "paper",
  layer,
}: {
  children: React.ReactNode;
  id?: string;
  aliasId?: string;
  className?: string;
  tone?: Tone;
  layer?: Layer;
}) {
  const plated = tone !== "paper";
  return (
    <section
      id={id}
      data-layer={layer}
      className={cn(
        "relative scroll-mt-28",
        plated && "px-2 py-1.5 sm:px-3",
        className,
      )}
    >
      <MotionGate />
      {aliasId ? (
        <span
          id={aliasId}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 size-px scroll-mt-28"
        />
      ) : null}
      <div
        className={cn(
          "relative overflow-clip px-4 py-24 sm:px-6 lg:py-28",
          plated && "rounded-[1.75rem] sm:rounded-[2.25rem]",
          tone === "plate" &&
            (layer ? "plate-tinted bg-layer" : "bg-background-secondary"),
          tone === "noche" && "noche",
        )}
      >
        {children}
      </div>
    </section>
  );
}
