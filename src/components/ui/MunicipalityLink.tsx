import Link from "next/link";
import { municipalityHref } from "@/data/municipalities";
import { cn } from "@/lib/utils";

export function MunicipalityLink({
  slug,
  name,
  className,
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  return (
    <Link
      href={municipalityHref(slug)}
      scroll
      className={cn(
        "rounded-full border border-border bg-background-panel px-3.5 py-2 text-sm text-foreground transition-colors duration-300 hover:border-foreground hover:bg-background-secondary",
        className,
      )}
    >
      Informático en {name}
    </Link>
  );
}
