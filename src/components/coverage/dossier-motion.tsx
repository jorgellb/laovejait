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
