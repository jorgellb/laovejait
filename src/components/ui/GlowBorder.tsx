import { Screws } from "@/components/ui/Screws";
import { cn } from "@/lib/utils";

/** Panel de chapa clara atornillado al armario. */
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
        "relative border border-border bg-background-panel shadow-[0_1px_0_rgba(255,255,255,0.55)_inset,0_18px_36px_-28px_rgba(18,20,22,0.45)]",
        className,
      )}
    >
      <Screws />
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
