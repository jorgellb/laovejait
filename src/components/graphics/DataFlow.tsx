import { cn } from "@/lib/utils";

/** Boot order: when set, the element powers on at that step of the hero sequence. */
const bootStyle = (boot?: number) =>
  boot === undefined ? undefined : ({ "--d": boot } as React.CSSProperties);

type FlowPathProps = {
  d: string;
  className?: string;
  delay?: string;
  boot?: number;
};

export function FlowPath({ d, className, delay = "0s", boot }: FlowPathProps) {
  const booting = boot !== undefined;
  return (
    <g className={className} aria-hidden="true">
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.22"
        pathLength={booting ? 100 : undefined}
        className={booting ? "boot-draw" : undefined}
        style={bootStyle(boot)}
      />
      <g
        className={booting ? "boot-fade" : undefined}
        style={bootStyle(boot === undefined ? undefined : boot + 1)}
      >
        <path
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          className="flow-line-slow"
          style={{ animationDelay: delay }}
          opacity="0.7"
        />
      </g>
    </g>
  );
}

export function FlowNode({
  x,
  y,
  label,
  sub,
  accent = false,
  hub = false,
  boot,
}: {
  x: number;
  y: number;
  label: string;
  sub?: string;
  accent?: boolean;
  hub?: boolean;
  boot?: number;
}) {
  const r = hub ? 22 : 11;
  return (
    <g
      transform={`translate(${x} ${y})`}
      className={accent ? "text-spark" : "text-signal"}
    >
      <g
        className={boot === undefined ? undefined : "boot-node"}
        style={bootStyle(boot)}
      >
        {hub ? (
          <circle
            r="34"
            fill="none"
            stroke="currentColor"
            className="node-ring"
            opacity="0.35"
          />
        ) : null}
        <circle
          className="fill-background"
          r={r}

          stroke="currentColor"
          strokeWidth={hub ? 1.8 : 1.1}
        />
        {hub ? (
          <circle r="6" className="pulse-dot" fill="currentColor" />
        ) : (
          <circle r="3" fill="currentColor" />
        )}
        <text
          className="fill-foreground"
          y={hub ? 48 : 26}
          textAnchor="middle"

          fontSize={hub ? 11 : 9}
          fontFamily="ui-monospace, monospace"
          letterSpacing="0.12em"
        >
          {label}
        </text>
        {sub ? (
          <text
            className="fill-muted"
            y={hub ? 62 : 38}
            textAnchor="middle"

            fontSize="8"
            fontFamily="ui-monospace, monospace"
            letterSpacing="0.08em"
          >
            {sub}
          </text>
        ) : null}
      </g>
    </g>
  );
}

export function DataFlow({ className, d }: { className?: string; d: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("overflow-visible", className)}
      viewBox="0 0 100 12"
    >
      <FlowPath d={d} />
    </svg>
  );
}
