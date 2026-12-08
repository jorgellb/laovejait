import type { IaSector } from "@/data/ia-sectors";

export function SectorBlueprintFallback({
  sector,
  className,
  decorative = false,
}: {
  sector: IaSector;
  className?: string;
  /** Oculta el esquema a tecnologías de apoyo cuando el texto que lo rodea ya lo nombra. */
  decorative?: boolean;
}) {
  const modules = sector.solutions.slice(0, 8);
  const sources = sector.dataSources.slice(0, 6);

  return (
    <svg
      viewBox="0 0 1672 941"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : sector.alt}
      aria-hidden={decorative ? true : undefined}
      className={className}
    >
      <rect className="fill-background" width="1672" height="941" />
      <rect
        className="fill-background-panel stroke-signal/22"
        x="24"
        y="24"
        width="1624"
        height="893"
      />
      <text
        className="fill-signal"
        x="56"
        y="72"

        fontFamily="ui-monospace, monospace"
        fontSize="18"
        letterSpacing="4"
      >
        MODELO SECTORIAL // {String(sector.hubOrder).padStart(2, "0")}
      </text>
      <text
        className="fill-foreground"
        x="56"
        y="118"
        fontSize="36"
        fontWeight="600"
      >
        {sector.name}
      </text>
      <text className="fill-muted" x="56" y="156" fontSize="18">
        Datos → IA → decisión supervisada → acción en sistemas existentes
      </text>

      {sources.map((source, index) => (
        <g key={source} transform={`translate(56 ${198 + index * 44})`}>
          <rect
            className="fill-background-secondary"
            width="280"
            height="36"

            stroke="rgba(148,163,184,0.2)"
          />
          <text className="fill-muted" x="14" y="24" fontSize="14">
            {source}
          </text>
        </g>
      ))}

      <rect
        className="fill-background-secondary stroke-signal"
        x="686"
        y="330"
        width="300"
        height="220"
      />
      <text
        className="fill-signal"
        x="836"
        y="420"
        textAnchor="middle"

        fontFamily="ui-monospace, monospace"
        fontSize="18"
        letterSpacing="6"
      >
        CAPA IA
      </text>
      <text
        className="fill-foreground"
        x="836"
        y="468"
        textAnchor="middle"

        fontSize="28"
        fontWeight="600"
      >
        Analiza · propone
      </text>
      <text
        className="fill-muted"
        x="836"
        y="504"
        textAnchor="middle"
        fontSize="16"
      >
        Una persona aprueba
      </text>

      {modules.map((module, index) => {
        const column = index < 4 ? 0 : 1;
        const row = index % 4;
        const x = column === 0 ? 380 : 1030;
        const y = 210 + row * 118;
        return (
          <g key={module.title} transform={`translate(${x} ${y})`}>
            <rect
              className="fill-background-secondary stroke-signal/20"
              width="260"
              height="96"
            />
            <text
              className="fill-signal"
              x="16"
              y="34"

              fontFamily="ui-monospace, monospace"
              fontSize="13"
            >
              {String(index + 1).padStart(2, "0")}
            </text>
            <text className="fill-foreground" x="16" y="64" fontSize="18">
              {module.title}
            </text>
          </g>
        );
      })}

      {["DATOS", "IA", "DECISIÓN", "ACCIÓN", "RESULTADO"].map((step, index) => (
        <g key={step} transform={`translate(${56 + index * 318} 820)`}>
          <rect
            className="fill-background-secondary stroke-spark/28"
            width="300"
            height="64"
          />
          <text
            className="fill-signal"
            x="20"
            y="40"

            fontFamily="ui-monospace, monospace"
            fontSize="16"
            letterSpacing="3"
          >
            {step}
          </text>
        </g>
      ))}
    </svg>
  );
}
