import Link from "next/link";
import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

type CyberButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  href?: string;
  /** Overrides the default rel of new-tab links ("noopener noreferrer"). */
  rel?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick">;

function variantClass(variant: Variant): string {
  if (variant === "primary") {
    return "btn-primary border border-signal bg-signal text-[#031014] hover:bg-[#62f6ff] hover:shadow-[0_10px_34px_-8px_rgba(0,240,255,0.55)]";
  }
  if (variant === "secondary") {
    return "border border-signal/55 bg-signal/[0.03] text-signal hover:border-signal hover:bg-signal/10";
  }
  return "border border-border bg-transparent text-foreground hover:border-signal/60 hover:text-signal";
}

/** The arrow says where the link goes: another page, further down, or another site. */
function Arrow({ href }: { href: string }) {
  if (href.startsWith("tel:") || href.startsWith("mailto:")) return null;
  if (href.startsWith("#")) {
    return (
      <span aria-hidden="true" className="btn-arrow btn-arrow-down">
        ↓
      </span>
    );
  }
  return (
    <span aria-hidden="true" className="btn-arrow">
      {href.startsWith("http") ? "↗" : "→"}
    </span>
  );
}

export function CyberButton({
  children,
  className,
  variant = "primary",
  href,
  rel,
  type = "button",
  onClick,
  ...rest
}: CyberButtonProps) {
  const styles = cn(
    "btn inline-flex items-center justify-center gap-2.5 px-5 py-3 sm:whitespace-nowrap font-mono text-[0.72rem] font-medium tracking-[0.16em] uppercase transition-[background-color,border-color,color,box-shadow] duration-200 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60",
    variantClass(variant),
    className,
  );

  if (href) {
    const hash = href.startsWith("#");
    const external =
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:") ||
      hash;
    if (external) {
      const newTab = href.startsWith("http");
      return (
        <a
          href={href}
          className={styles}
          onClick={onClick}
          aria-describedby={rest["aria-describedby"]}
          {...(newTab
            ? { target: "_blank", rel: rel ?? "noopener noreferrer" }
            : {})}
        >
          {children}
          <Arrow href={href} />
        </a>
      );
    }
    return (
      <Link href={href} scroll className={styles} onClick={onClick}>
        {children}
        <Arrow href={href} />
      </Link>
    );
  }

  return (
    <button type={type} className={styles} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
