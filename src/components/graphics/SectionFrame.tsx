import { MotionGate } from "@/components/graphics/MotionGate";
import { cn } from "@/lib/utils";

/** cabinet: chapa del armario; panel: banda de chapa clara alterna. */
type Tone = "cabinet" | "panel";

export function SectionFrame({
  children,
  id,
  aliasId,
  className,
  tone = "cabinet",
}: {
  children: React.ReactNode;
  id?: string;
  aliasId?: string;
  className?: string;
  tone?: Tone;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-clip scroll-mt-28",
        tone === "panel" && "bg-background-secondary",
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
      <span aria-hidden="true" className="section-seam" />
      <span aria-hidden="true" className="section-jack">
        <span className="section-jack-led" />
      </span>
      <div className="relative px-4 py-24 sm:px-6 lg:py-28">{children}</div>
    </section>
  );
}
