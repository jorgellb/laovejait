import { cn } from "@/lib/utils";

/** Lámina blanca sobre la porcelana: borde fino, esquinas suaves y sombra larga. */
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
        "relative rounded-[1.25rem] border border-border bg-background-panel shadow-(--shadow-soft)",
        className,
      )}
    >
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
