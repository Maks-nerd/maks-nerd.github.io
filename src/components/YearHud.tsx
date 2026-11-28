"use client";

import { AnimatePresence, motion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useState } from "react";

// One odometer digit: a column of 0–9 that slides to the right number.
function Digit({ value }: { value: MotionValue<number> }) {
  const y = useTransform(value, (v) => `${-v * 10}%`);
  return (
    <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden align-top">
      <motion.span className="absolute left-0 top-0 flex flex-col" style={{ y }}>
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="h-[1em] leading-none">
            {i}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Floating year counter for the story. It reads the eras' positions from the DOM, so the year rolls
 * smoothly between one era and the next and lands on the current year when "Now" arrives.
 */
export default function YearHud({ label, nowYear }: { label: string; nowYear: number }) {
  const [visible, setVisible] = useState(false);
  const target = useSpring(2015, { stiffness: 140, damping: 24 });
  const d3 = useSpring(1, { stiffness: 200, damping: 26 });
  const d4 = useSpring(5, { stiffness: 200, damping: 26 });

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const marks = [...document.querySelectorAll<HTMLElement>("[data-year]")].map((el) => ({ y: Number(el.dataset.year), top: el.getBoundingClientRect().top }));
      const story = document.getElementById("story")?.getBoundingClientRect();
      const now = document.getElementById("now")?.getBoundingClientRect();
      const mid = window.innerHeight * 0.5;
      setVisible(!!story && story.top < mid && !!now && now.bottom > mid);
      if (!marks.length) return;
      let year = marks[0].y;
      for (let i = 0; i < marks.length; i++) {
        const a = marks[i];
        const b = marks[i + 1];
        if (a.top <= mid) {
          if (b && b.top > mid) {
            const p = (mid - a.top) / (b.top - a.top);
            year = a.y + (b.y - a.y) * Math.min(1, Math.max(0, p));
          } else if (!b) year = a.y;
        }
      }
      target.set(year);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [target]);

  useEffect(
    () =>
      target.on("change", (v) => {
        const y = Math.round(Math.min(nowYear, v));
        d3.set(Math.floor(y / 10) % 10);
        d4.set(y % 10);
      }),
    [target, d3, d4, nowYear],
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.9 }}
          className="glass pointer-events-none fixed left-1/2 top-3 z-50 flex -translate-x-1/2 items-baseline gap-2 rounded-full px-4 py-1.5 md:bottom-8 md:left-8 md:top-auto md:translate-x-0 md:rounded-2xl md:px-5 md:py-3"
          aria-hidden
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted md:text-xs">{label}</span>
          <span className="font-mono text-xl font-semibold tabular-nums leading-none md:text-4xl">
            20
            <Digit value={d3} />
            <Digit value={d4} />
          </span>
          <span className="h-2 w-2 rounded-full bg-accent" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
