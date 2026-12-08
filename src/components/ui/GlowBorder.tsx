import { cn } from "@/lib/utils";

/**
 * Panel surface: a faint top light, a deep shadow and two corner marks
 * (the signal colour where it starts, the spark colour where it closes).
 */
export function GlowBorder({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative border border-border bg-background-panel/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_38%)]",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_30px_70px_-30px_rgba(0,0,0,0.7)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t border-l border-signal/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -bottom-px h-3 w-3 border-r border-b border-spark/60"
      />
      {children}
    </div>
  );
}

export function TechPanel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <GlowBorder className={cn("p-5 sm:p-6", className)}>{children}</GlowBorder>
  );
}
