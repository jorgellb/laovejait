"use client";

import { motion, useReducedMotion, type Transition } from "framer-motion";
import type { ReactNode } from "react";
import type { MunicipalityLayout } from "@/data/municipalities";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const view = { once: true, margin: "40px 0px 40px 0px", amount: 0 } as const;

/**
 * `useReducedMotion()` is null on the server. Treat only an explicit
 * `true` as reduced so server and client render the same initial styles.
 * The reduced-motion stylesheet forces the settled state before paint.
 */
function useQuietMotion() {
  return useReducedMotion() === true;
}

function settle(reduce: boolean, delay = 0, duration = 0.55): Transition {
  if (reduce) return { duration: 0, delay: 0 };
  return { duration, delay, ease };
}

function played(
  reduce: boolean,
  play: "load" | "view",
  shown: {
    opacity?: number;
    x?: number;
    y?: number;
    scale?: number;
    scaleX?: number;
    scaleY?: number;
    rotate?: number;
    clipPath?: string;
  },
  delay: number,
  duration: number,
) {
  return {
    transition: settle(reduce, delay, duration),
    ...(play === "load"
      ? { animate: shown }
      : { whileInView: shown, viewport: view }),
  };
}

const officeStep: Record<MunicipalityLayout, number> = {
  "vera-hub": 0.045,
  "mojacar-season": 0.07,
  "garrucha-watch": 0.038,
  "huercal-stack": 0.055,
  "cuevas-span": 0.042,
  "pulpi-twin": 0.032,
  "carboneras-dual": 0.06,
  "antas-baseline": 0.08,
  "turre-profiles": 0.05,
  "bedar-scan": 0.04,
  "lubrin-letter": 0.09,
  "gallardos-corridor": 0.036,
};

const phaseScale = {
  office: 1,
  maintenance: 1.5,
  note: 0.75,
} as const;

export function SoftItem({
  children,
  index = 0,
  layout,
  phase = "office",
  className,
  as = "div",
}: {
  children: ReactNode;
  index?: number;
  layout: MunicipalityLayout;
  phase?: keyof typeof phaseScale;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const reduce = useQuietMotion();
  const Comp =
    as === "li" ? motion.li : as === "article" ? motion.article : motion.div;
  return (
    <Comp
      className={cn("dossier-motion", className)}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={view}
      transition={settle(
        reduce,
        index * officeStep[layout] * phaseScale[phase],
        0.38,
      )}
    >
      {children}
    </Comp>
  );
}

export function HubBlock({
  children,
  delay,
  fade = true,
}: {
  children: ReactNode;
  delay: number;
  fade?: boolean;
}) {
  const reduce = useQuietMotion();
  return (
    <motion.div
      className="dossier-motion"
      initial={fade ? { opacity: 0, y: 14 } : { opacity: 1, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={settle(reduce, delay, fade ? 0.46 : 0.58)}
    >
      {children}
    </motion.div>
  );
}

export function HubStill({ children }: { children: ReactNode }) {
  const reduce = useQuietMotion();
  return (
    <motion.div
      className="dossier-motion min-w-0"
      initial={{ opacity: 1, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={settle(reduce, 0.14, 0.68)}
    >
      {children}
    </motion.div>
  );
}

export function StillSweep() {
  const reduce = useQuietMotion();
  return (
    <motion.span
      aria-hidden
      className="dossier-motion-fx pointer-events-none absolute inset-x-3 top-0 h-14 bg-gradient-to-b from-transparent via-signal/30 to-transparent sm:inset-x-4"
      initial={{ y: "8%", opacity: 0 }}
      animate={{ y: ["8%", "210%", "560%"], opacity: [0, 0.9, 0] }}
      transition={
        reduce
          ? { duration: 0 }
          : {
              duration: 1.15,
              delay: 0.32,
              ease: "easeInOut",
              times: [0, 0.18, 1],
            }
      }
    />
  );
}

export function LetterLine({
  children,
  delay = 0,
  play = "view",
}: {
  children: ReactNode;
  delay?: number;
  play?: "load" | "view";
}) {
  const reduce = useQuietMotion();
  return (
    <motion.div
      className="dossier-motion"
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      {...played(reduce, play, { clipPath: "inset(0 0% 0 0)" }, delay, 0.62)}
    >
      {children}
    </motion.div>
  );
}

export function CorridorSlide({
  children,
  distance,
  play = "load",
  className,
}: {
  children: ReactNode;
  distance: number;
  play?: "load" | "view";
  className?: string;
}) {
  const reduce = useQuietMotion();
  return (
    <motion.div
      className={cn("dossier-motion min-w-0", className)}
      initial={{ opacity: 1, x: distance }}
      {...played(
        reduce,
        play,
        { opacity: 1, x: 0 },
        play === "load" ? 0.05 : 0.02,
        0.74,
      )}
    >
      {children}
    </motion.div>
  );
}

export function CorridorLane() {
  const reduce = useQuietMotion();
  return (
    <motion.span
      aria-hidden
      className="dossier-motion pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-transparent via-signal/75 to-transparent"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={settle(reduce, 0.04, 0.9)}
    />
  );
}

export function CorridorSpan({
  start,
  end,
}: {
  start: ReactNode;
  end: ReactNode;
}) {
  const reduce = useQuietMotion();
  return (
    <div className="relative grid items-start gap-8 overflow-x-clip lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <motion.span
        aria-hidden
        className="dossier-motion pointer-events-none absolute top-0 left-0 hidden h-px w-full origin-left bg-gradient-to-r from-signal/70 via-signal/15 to-transparent lg:block"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={view}
        transition={settle(reduce, 0, 0.85)}
      />
      <CorridorSlide distance={-32} play="view">
        {start}
      </CorridorSlide>
      <CorridorSlide distance={-58} play="view">
        {end}
      </CorridorSlide>
    </div>
  );
}

export function CorridorCard({
  index,
  children,
}: {
  index: number;
  children: ReactNode;
}) {
  const reduce = useQuietMotion();
  return (
    <motion.li
      className="dossier-motion h-full"
      initial={{ opacity: 1, x: -26 - index * 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={view}
      transition={settle(reduce, 0.06 + index * 0.14, 0.62)}
    >
      {children}
    </motion.li>
  );
}

export function SeasonSpine() {
  const reduce = useQuietMotion();
  return (
    <motion.span
      aria-hidden
      className="dossier-motion pointer-events-none absolute top-[3px] right-[6%] left-[6%] hidden h-px origin-left bg-signal/45 md:block"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={view}
      transition={settle(reduce, 0.04, 0.95)}
    />
  );
}

export function SeasonStep({
  index,
  children,
}: {
  index: number;
  children: ReactNode;
}) {
  const reduce = useQuietMotion();
  const delay = 0.22 + index * 0.26;
  return (
    <motion.li
      className="dossier-motion relative h-full pl-4 md:pt-6 md:pl-0"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={view}
      transition={settle(reduce, delay, 0.48)}
    >
      <span
        aria-hidden
        className="absolute top-0 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <motion.span
          className="dossier-motion block size-2 bg-signal"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={view}
          transition={settle(reduce, delay, 0.28)}
        />
      </span>
      <motion.span
        aria-hidden
        className="dossier-motion absolute top-0 bottom-0 left-0 w-px origin-top bg-signal/40 md:hidden"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={view}
        transition={settle(reduce, index * 0.2, 0.32)}
      />
      {children}
    </motion.li>
  );
}

export function WatchHand({ count }: { count: number }) {
  const reduce = useQuietMotion();
  return (
    <motion.span
      aria-hidden
      className="dossier-motion pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-px origin-top bg-signal"
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={view}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: Math.max(0.7, 0.22 + count * 0.18), ease: "linear" }
      }
    />
  );
}

export function WatchRow({
  index,
  mark,
  children,
}: {
  index: number;
  mark: ReactNode;
  children: ReactNode;
}) {
  const reduce = useQuietMotion();
  const delay = 0.14 + index * 0.18;
  return (
    <motion.li
      className="dossier-motion grid gap-3 px-4 py-5 sm:grid-cols-[7.5rem_minmax(0,1fr)]"
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={view}
      transition={settle(reduce, delay, 0.36)}
    >
      <div className="flex items-center gap-2">
        <span
          aria-hidden
          className="relative size-4 shrink-0 rounded-full border border-signal/40"
        >
          <motion.span
            className="dossier-motion absolute bottom-1/2 left-1/2 h-1.5 w-px bg-signal"
            style={{ transformOrigin: "50% 100%" }}
            initial={{ rotate: -68 }}
            whileInView={{ rotate: 0 }}
            viewport={view}
            transition={settle(reduce, delay, 0.24)}
          />
        </span>
        {mark}
      </div>
      {children}
    </motion.li>
  );
}

export function StackBlock({
  children,
  delay,
  emphasis = false,
}: {
  children: ReactNode;
  delay: number;
  emphasis?: boolean;
}) {
  const reduce = useQuietMotion();
  return (
    <motion.div
      className="dossier-motion"
      initial={
        emphasis ? { opacity: 0, y: 22, scale: 0.985 } : { opacity: 0, y: 14 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={settle(reduce, delay, emphasis ? 0.62 : 0.46)}
    >
      {children}
    </motion.div>
  );
}

export function StackStill({ children }: { children: ReactNode }) {
  const reduce = useQuietMotion();
  return (
    <motion.div
      className="dossier-motion relative min-w-0 overflow-hidden"
      initial={{ opacity: 1, y: 36, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={settle(reduce, 0.16, 0.78)}
    >
      {children}
    </motion.div>
  );
}

/** Layered horizontal sweeps — Almanzora stack / logistics metaphor. */
export function StackSweep() {
  const reduce = useQuietMotion();
  const bands = [
    { top: "12%", delay: 0.22, duration: 1.05 },
    { top: "38%", delay: 0.34, duration: 1.12 },
    { top: "64%", delay: 0.46, duration: 1.18 },
  ] as const;
  return (
    <>
      {bands.map((band) => (
        <motion.span
          key={band.top}
          aria-hidden
          className="dossier-motion-fx pointer-events-none absolute inset-x-3 h-10 bg-gradient-to-r from-transparent via-signal/35 to-transparent sm:inset-x-4"
          style={{ top: band.top }}
          initial={{ opacity: 0, scaleX: 0.28, x: "-8%" }}
          animate={
            reduce
              ? { opacity: 0, scaleX: 1, x: 0 }
              : {
                  opacity: [0, 0.95, 0.95, 0],
                  scaleX: [0.28, 1, 1, 0.7],
                  x: ["-8%", "0%", "4%", "18%"],
                }
          }
          transition={
            reduce
              ? { duration: 0 }
              : {
                  duration: band.duration,
                  delay: band.delay,
                  ease: "easeInOut",
                  times: [0, 0.22, 0.7, 1],
                }
          }
        />
      ))}
      <motion.span
        aria-hidden
        className="dossier-motion pointer-events-none absolute top-3 bottom-3 left-3 w-px origin-top bg-signal/45 sm:left-4"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={settle(reduce, 0.12, 0.72)}
      />
    </>
  );
}

export function StackRail({ count }: { count: number }) {
  const reduce = useQuietMotion();
  const duration = Math.max(0.75, 0.28 + count * 0.2);
  return (
    <motion.span
      aria-hidden
      className="dossier-motion absolute top-0 bottom-0 left-0 w-px origin-top bg-signal/50"
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={view}
      transition={reduce ? { duration: 0 } : { duration, ease }}
    />
  );
}

/** Packet that rides the stack rail after it draws — unique to huercal-stack. */
export function StackPulse({ count }: { count: number }) {
  const reduce = useQuietMotion();
  const railMs = Math.max(0.75, 0.28 + count * 0.2);
  return (
    <motion.span
      aria-hidden
      className="dossier-motion-fx pointer-events-none absolute top-0 left-0 z-[1] size-2 -translate-x-1/2 bg-signal shadow-[0_0_12px_color-mix(in_srgb,var(--signal)_75%,transparent)]"
      initial={{ opacity: 0, y: 0, scale: 0.4 }}
      whileInView={
        reduce
          ? { opacity: 0, y: 0, scale: 1 }
          : {
              opacity: [0, 1, 1, 0],
              y: ["0%", "42%", "100%"],
              scale: [0.4, 1, 0.7],
            }
      }
      viewport={view}
      transition={
        reduce
          ? { duration: 0 }
          : {
              duration: 1.05,
              delay: railMs * 0.55,
              ease: "easeInOut",
              times: [0, 0.18, 1],
            }
      }
    />
  );
}

export function StackStep({
  index,
  dotClassName,
  children,
}: {
  index: number;
  dotClassName: string;
  children: ReactNode;
}) {
  const reduce = useQuietMotion();
  const delay = 0.18 + index * 0.22;
  return (
    <motion.li
      className="dossier-motion relative"
      initial={{ opacity: 0, x: -22, y: 14 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={view}
      transition={settle(reduce, delay, 0.5)}
    >
      <motion.span
        aria-hidden
        className={cn("dossier-motion absolute bg-signal", dotClassName)}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={view}
        transition={settle(reduce, delay + 0.06, 0.28)}
      />
      {children}
    </motion.li>
  );
}

/** Figure header label + STILL id — huercal-stack only. */
export function StackFigureHead({
  label,
  stillId,
}: {
  label: string;
  stillId: string;
}) {
  const reduce = useQuietMotion();
  return (
    <div className="relative flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
      <motion.span
        aria-hidden
        className="dossier-motion pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-signal/55"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={settle(reduce, 0.2, 0.55)}
      />
      <motion.p
        className="dossier-motion tech-label"
        initial={{ opacity: 0, x: -10, clipPath: "inset(0 100% 0 0)" }}
        animate={{ opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)" }}
        transition={settle(reduce, 0.26, 0.48)}
      >
        {label}
      </motion.p>
      <motion.p
        className="dossier-motion hidden font-mono text-[0.58rem] tracking-[0.14em] text-muted sm:block"
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={settle(reduce, 0.38, 0.36)}
      >
        {stillId}
      </motion.p>
    </div>
  );
}

/** Media corner brackets that assemble with the stack still. */
export function StackMediaCorners() {
  const reduce = useQuietMotion();
  const corners = [
    {
      id: "nw",
      className:
        "top-3 left-3 origin-top-left border-t border-l border-signal/70 sm:top-4 sm:left-4",
    },
    {
      id: "ne",
      className:
        "top-3 right-3 origin-top-right border-t border-r border-signal/70 sm:top-4 sm:right-4",
    },
    {
      id: "sw",
      className:
        "bottom-3 left-3 origin-bottom-left border-b border-l border-spark/50 sm:bottom-4 sm:left-4",
    },
    {
      id: "se",
      className:
        "right-3 bottom-3 origin-bottom-right border-r border-b border-spark/50 sm:right-4 sm:bottom-4",
    },
  ] as const;
  return (
    <>
      {corners.map((corner, index) => (
        <motion.span
          key={corner.id}
          aria-hidden
          className={cn(
            "dossier-motion pointer-events-none absolute h-3 w-3",
            corner.className,
          )}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={settle(reduce, 0.34 + index * 0.06, 0.34)}
        />
      ))}
    </>
  );
}

/** Caption copy stagger — pairs with StackCtaShell. */
export function StackCaptionMeta({ children }: { children: ReactNode }) {
  const reduce = useQuietMotion();
  return (
    <motion.p
      className="dossier-motion max-w-3xl text-sm leading-relaxed text-muted"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={settle(reduce, 0.48, 0.42)}
    >
      {children}
    </motion.p>
  );
}

/**
 * Notched CTA frame around AMPLIAR FICHA — assemble + one-shot signal pulse,
 * hover/focus scale. GPU-friendly transform/opacity only.
 */
export function StackCtaShell({ children }: { children: ReactNode }) {
  const reduce = useQuietMotion();
  const rails = [
    {
      id: "top",
      className: "top-0 right-1 left-3 origin-right h-px",
      delay: 0.62,
    },
    {
      id: "bottom",
      className: "right-3 bottom-0 left-0 origin-left h-px",
      delay: 0.7,
    },
    {
      id: "left",
      className: "top-3 bottom-1 left-0 origin-bottom w-px",
      delay: 0.66,
    },
    {
      id: "right",
      className: "top-0 right-0 bottom-3 origin-top w-px",
      delay: 0.74,
    },
  ] as const;
  const notches = [
    { id: "nw", className: "top-0 left-0 origin-top-left border-t border-l" },
    { id: "ne", className: "top-0 right-0 origin-top-right border-t border-r" },
    {
      id: "sw",
      className: "bottom-0 left-0 origin-bottom-left border-b border-l",
    },
    {
      id: "se",
      className: "right-0 bottom-0 origin-bottom-right border-r border-b",
    },
  ] as const;

  return (
    <motion.div
      className="dossier-motion group/stack-cta relative shrink-0 p-2.5"
      initial={{ opacity: 0, y: 12, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={settle(reduce, 0.56, 0.5)}
      whileHover={reduce ? undefined : { scale: 1.035 }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
    >
      {rails.map((rail) => (
        <motion.span
          key={rail.id}
          aria-hidden
          className={cn(
            "dossier-motion pointer-events-none absolute bg-signal/70",
            rail.className,
          )}
          initial={{
            scaleX: rail.id === "left" || rail.id === "right" ? 1 : 0,
            scaleY: rail.id === "left" || rail.id === "right" ? 0 : 1,
            opacity: 0,
          }}
          animate={{ scaleX: 1, scaleY: 1, opacity: 1 }}
          transition={settle(reduce, rail.delay, 0.42)}
        />
      ))}
      {notches.map((notch, index) => (
        <motion.span
          key={notch.id}
          aria-hidden
          className={cn(
            "dossier-motion pointer-events-none absolute h-2.5 w-2.5 border-signal/80",
            notch.className,
          )}
          initial={{ opacity: 0, scale: 0.35 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={settle(reduce, 0.68 + index * 0.05, 0.3)}
        />
      ))}
      <motion.span
        aria-hidden
        className="dossier-motion-fx pointer-events-none absolute inset-0 shadow-[0_0_22px_color-mix(in_srgb,var(--signal)_35%,transparent)]"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={
          reduce
            ? { opacity: 0, scale: 1 }
            : {
                opacity: [0, 0.85, 0.2, 0.55, 0.1],
                scale: [0.92, 1.04, 1, 1.02, 1],
              }
        }
        transition={
          reduce
            ? { duration: 0 }
            : {
                duration: 1.85,
                delay: 0.95,
                ease: "easeInOut",
                times: [0, 0.18, 0.45, 0.7, 1],
              }
        }
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 shadow-[0_0_18px_color-mix(in_srgb,var(--signal)_40%,transparent)] transition-opacity duration-300 group-hover/stack-cta:opacity-100 group-focus-within/stack-cta:opacity-100 motion-reduce:hidden motion-reduce:transition-none"
      />
      <motion.div
        className="dossier-motion relative z-[1]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={settle(reduce, 0.64, 0.28)}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function SplitPane({
  side,
  mode,
  children,
}: {
  side: "left" | "right";
  mode: "meet" | "part" | "rise";
  children: ReactNode;
}) {
  const reduce = useQuietMotion();
  const from =
    mode === "meet"
      ? { opacity: 0, x: side === "left" ? -60 : 60, y: 0 }
      : mode === "part"
        ? { opacity: 0, x: side === "left" ? 40 : -40, y: 0 }
        : { opacity: 0, y: 22, x: 0 };
  const delay =
    mode === "rise"
      ? side === "left"
        ? 0.2
        : 0.42
      : side === "left"
        ? 0.06
        : 0.14;
  return (
    <motion.div
      className="dossier-motion min-w-0"
      initial={from}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={view}
      transition={settle(reduce, delay, 0.64)}
    >
      {children}
    </motion.div>
  );
}

export function BaselineRule() {
  const reduce = useQuietMotion();
  return (
    <motion.span
      aria-hidden
      className="dossier-motion mb-4 block h-px origin-left bg-signal/65"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={view}
      transition={settle(reduce, 0, 0.8)}
    />
  );
}

export function ProfileCard({
  index,
  count,
  children,
}: {
  index: number;
  count: number;
  children: ReactNode;
}) {
  const reduce = useQuietMotion();
  const mid = (count - 1) / 2;
  return (
    <motion.li
      className="dossier-motion h-full"
      style={{ transformOrigin: "50% 120%" }}
      initial={{ opacity: 0, y: 26, rotate: (index - mid) * 7 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={view}
      transition={settle(reduce, 0.06 + index * 0.12, 0.58)}
    >
      {children}
    </motion.li>
  );
}

export function TwinPair({ still, map }: { still: ReactNode; map: ReactNode }) {
  const reduce = useQuietMotion();
  return (
    <div className="relative grid items-start gap-4 overflow-x-clip lg:grid-cols-2">
      <motion.span
        aria-hidden
        className="dossier-motion-fx pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-transparent via-signal/30 to-transparent"
        initial={{ x: "-40%", opacity: 0 }}
        whileInView={{ x: ["-40%", "180%", "920%"], opacity: [0, 0.95, 0] }}
        viewport={view}
        transition={
          reduce
            ? { duration: 0 }
            : {
                duration: 1.3,
                delay: 0.12,
                ease: "easeInOut",
                times: [0, 0.2, 1],
              }
        }
      />
      <motion.div
        className="dossier-motion min-w-0"
        initial={{ opacity: 1, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={view}
        transition={settle(reduce, 0.04, 0.7)}
      >
        {still}
      </motion.div>
      <motion.div
        className="dossier-motion min-w-0"
        initial={{ opacity: 1, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={view}
        transition={settle(reduce, 0.04, 0.7)}
      >
        {map}
      </motion.div>
    </div>
  );
}

const mapCorners = [
  {
    id: "nw",
    className:
      "top-2 left-2 origin-top-left border-t border-l border-signal/70",
  },
  {
    id: "ne",
    className:
      "top-2 right-2 origin-top-right border-t border-r border-signal/70",
  },
  {
    id: "sw",
    className:
      "bottom-2 left-2 origin-bottom-left border-b border-l border-spark/50",
  },
  {
    id: "se",
    className:
      "right-2 bottom-2 origin-bottom-right border-r border-b border-spark/50",
  },
] as const;

export function MapLock({ immediate = false }: { immediate?: boolean }) {
  const reduce = useQuietMotion();
  const play = immediate ? "load" : "view";
  return (
    <>
      <motion.span
        aria-hidden
        className="dossier-motion absolute inset-0 rounded-full border border-signal/45"
        initial={{ scale: 1.7, opacity: 0 }}
        {...played(reduce, play, { scale: 1, opacity: 0.5 }, 0.02, 0.6)}
      />
      <motion.span
        aria-hidden
        className="dossier-motion absolute inset-1.5 rounded-full border border-signal/30"
        initial={{ scale: 1.35, opacity: 0 }}
        {...played(reduce, play, { scale: 1, opacity: 0.4 }, 0.14, 0.48)}
      />
      <span className="absolute inset-0 rounded-full border border-signal/35 node-ring" />
      <motion.span
        aria-hidden
        className="dossier-motion absolute top-1/2 left-0 h-px w-full origin-center bg-signal/60"
        initial={{ scaleX: 0 }}
        {...played(reduce, play, { scaleX: 1 }, 0.08, 0.4)}
      />
      <motion.span
        aria-hidden
        className="dossier-motion absolute top-0 left-1/2 h-full w-px origin-center bg-signal/60"
        initial={{ scaleY: 0 }}
        {...played(reduce, play, { scaleY: 1 }, 0.08, 0.4)}
      />
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.span
          aria-hidden
          className="dossier-motion block size-2.5 bg-signal shadow-[0_0_16px_color-mix(in_srgb,var(--signal)_85%,transparent)]"
          initial={{ scale: 0, opacity: 0 }}
          {...played(reduce, play, { scale: 1, opacity: 1 }, 0.18, 0.28)}
        />
      </span>
    </>
  );
}

export function MapCorners({ immediate = false }: { immediate?: boolean }) {
  const reduce = useQuietMotion();
  const play = immediate ? "load" : "view";
  return (
    <>
      {mapCorners.map((corner, index) => (
        <motion.span
          key={corner.id}
          aria-hidden
          className={cn(
            "dossier-motion pointer-events-none absolute h-3 w-3",
            corner.className,
          )}
          initial={{ opacity: 0, scale: 0.55 }}
          {...played(
            reduce,
            play,
            { opacity: 1, scale: 1 },
            0.04 + index * 0.05,
            0.32,
          )}
        />
      ))}
    </>
  );
}

export function BedarSweep() {
  const reduce = useQuietMotion();
  return (
    <>
      <motion.span
        aria-hidden
        className="dossier-motion pointer-events-none absolute top-1/2 left-0 z-[1] h-px w-full origin-left bg-signal/40"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={settle(reduce, 0.05, 0.75)}
      />
      <motion.span
        aria-hidden
        className="dossier-motion pointer-events-none absolute top-0 left-1/2 z-[1] h-full w-px origin-top bg-signal/40"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={settle(reduce, 0.05, 0.75)}
      />
      <motion.span
        aria-hidden
        className="dossier-motion-fx pointer-events-none absolute inset-x-0 top-0 z-[1] h-24 bg-gradient-to-b from-transparent via-signal/35 to-transparent"
        initial={{ y: "-130%", opacity: 0 }}
        animate={{
          y: ["-130%", "40%", "280%", "480%"],
          opacity: [0, 0.95, 0.95, 0],
        }}
        transition={
          reduce
            ? { duration: 0 }
            : {
                duration: 1.4,
                delay: 0.08,
                ease: "easeInOut",
                times: [0, 0.16, 0.72, 1],
              }
        }
      />
    </>
  );
}
