"use client";

import { motion } from "motion/react";
import type { Dict, Lang } from "@/content";
import { LINKS, withYears } from "@/content";
import Magnetic from "./Magnetic";
import { useThisYear, useYears } from "./useYears";

const ease = [0.22, 1, 0.36, 1] as const;

function Rise({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <span className={`inline-block overflow-hidden pb-[0.08em] align-bottom ${className}`}>
      <motion.span className="inline-block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, delay, ease }}>
        {children}
      </motion.span>
    </span>
  );
}

export default function Intro({ d, lang }: { d: Dict; lang: Lang }) {
  const years = useYears();
  const now = useThisYear();
  const ticks = Array.from({ length: now - 2015 + 1 }, (_, i) => 2015 + i);

  return (
    <section id="top" className="relative mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-5 pb-28 pt-28 md:px-10 md:pb-20 md:pt-32">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted md:text-xs">
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" />
        {d.intro.kicker}
      </motion.p>

      <h1 className="mt-6 text-[17vw] font-semibold leading-[0.86] tracking-[-0.045em] md:mt-8 md:text-[11.5vw] xl:text-[150px]">
        <Rise delay={0.1}>Maksym</Rise>
        <br />
        <Rise delay={0.22} className="serif text-accent">
          Kalishenko
        </Rise>
      </h1>

      <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8, ease }}>
          <p className="text-xl leading-snug md:text-2xl">{d.intro.role}</p>
          <p className="mt-4 max-w-lg text-muted">{d.intro.lead}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Magnetic>
              <a href="#contact" className="block rounded-full bg-fg px-6 py-3 text-sm font-semibold text-bg transition hover:bg-accent hover:text-accent-ink">
                {d.intro.ctaContact}
              </a>
            </Magnetic>
            <Magnetic>
              <a href={LINKS.cv[lang]} download className="block rounded-full border border-line px-6 py-3 text-sm transition hover:border-fg">
                {d.intro.ctaCv} ↓
              </a>
            </Magnetic>
          </div>
        </motion.div>

        <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="grid grid-cols-3 gap-4 self-end border-t border-line pt-5">
          {d.intro.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-3xl font-semibold tracking-tight md:text-5xl">{withYears(s.value, years)}</dt>
              <dd className="mt-1 text-xs text-muted md:text-sm">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* the time machine's dial: one tick per year, the needle waits at 2015 */}
      <motion.a
        href="#story"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8, ease }}
        className="group mt-14 block md:mt-20"
        data-cursor
      >
        <div className="flex items-end justify-between font-mono text-[11px] text-muted">
          <span className="text-accent">{d.intro.from}</span>
          <span className="flex items-center gap-2 text-fg">
            {d.intro.travel}
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
              ↓
            </motion.span>
          </span>
          <span>{d.intro.to}</span>
        </div>
        <div className="relative mt-3 flex h-8 items-end justify-between">
          {ticks.map((y, i) => (
            <motion.span
              key={y}
              className={`w-px origin-bottom ${i === 0 ? "h-8 bg-accent" : y % 5 === 0 ? "h-6 bg-fg" : "h-3.5 bg-muted"}`}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 1.05 + i * 0.04, duration: 0.5, ease }}
            />
          ))}
          <motion.span
            className="absolute -bottom-0.5 left-0 h-0.5 bg-accent"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 1.6, duration: 1.4, ease }}
            style={{ originX: 0 }}
          />
        </div>
      </motion.a>
    </section>
  );
}
