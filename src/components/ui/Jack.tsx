import { cn } from "@/lib/utils";

/** RJ45 socket: its connector slides in and its link LED lights when the
 * card around it is hovered or focused. Purely decorative. */
export function Jack({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("jack", className)}>
      <span className="plug" />
    </span>
  );
}
