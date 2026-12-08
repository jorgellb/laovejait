import { MotionGate } from "@/components/graphics/MotionGate";
import { cn } from "@/lib/utils";

type Tone = "cyan" | "violet" | "neutral";

const seamColor: Record<Tone, string> = {
  cyan: "rgba(0, 240, 255, 0.34)",
  violet: "rgba(191, 0, 255, 0.34)",
  neutral: "rgba(148, 163, 184, 0.24)",
};

export function SectionFrame({
  children,
  id,
  aliasId,
  className,
  tone = "neutral",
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
        tone === "cyan" && "section-veil-cyan",
        tone === "violet" && "section-veil-violet",
        tone === "neutral" && "section-veil-neutral",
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
      <span
        aria-hidden="true"
        className="section-seam"
        style={{ "--seam": seamColor[tone] } as React.CSSProperties}
      />
      <div className="relative px-4 py-24 sm:px-6 lg:py-28">{children}</div>
    </section>
  );
}
