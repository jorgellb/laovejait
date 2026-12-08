import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
};

/** Section label with a status light that switches on as it scrolls in. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("tech-label flex items-center gap-3", className)}>
      <span aria-hidden="true" className="port reveal-port" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}
    >
      {eyebrow ? (
        <Eyebrow className={cn("mb-5", align === "center" && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2 id={id} className="display-section reveal text-foreground">
        {title}
      </h2>
      {description ? (
        <p
          className="lead reveal mt-6"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
