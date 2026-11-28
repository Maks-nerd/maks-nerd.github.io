"use client";

import { motion } from "motion/react";
import { useId, useState } from "react";

// M and K share one stem, and a terminal cursor blinks after them: "MK_".
// Strokes draw themselves on mount and redraw on hover.
export const LOGO_PATHS = {
  m: "M9 46V18l12 15 12-15v28",
  k1: "M33 33 47 18",
  k2: "M36.5 29.5 49 46",
};

export default function Logo({ size = 36, className = "", animate = true }: { size?: number; className?: string; animate?: boolean }) {
  const id = useId().replace(/:/g, "");
  const [run, setRun] = useState(0);
  const draw = (delay: number) =>
    animate
      ? { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] as const } }
      : {};
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      onPointerEnter={() => setRun((r) => r + 1)}
      aria-label="Maksym Kalishenko"
      role="img"
    >
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--violet)" />
          <stop offset="0.6" stopColor="var(--cyan)" />
          <stop offset="1" stopColor="var(--pink)" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="62" height="62" rx="17" fill="var(--logo-bg)" stroke="var(--line)" />
      <g key={run} fill="none" stroke={`url(#g${id})`} strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round">
        <motion.path d={LOGO_PATHS.m} {...draw(0)} />
        <motion.path d={LOGO_PATHS.k1} {...draw(0.35)} />
        <motion.path d={LOGO_PATHS.k2} {...draw(0.5)} />
      </g>
      <rect x="51" y="43" width="7" height="4" rx="1.5" fill="var(--cyan)" className="caret" />
    </svg>
  );
}
