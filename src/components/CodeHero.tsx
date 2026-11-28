"use client";

import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Dict, Lang } from "@/content";
import { LINKS } from "@/content";
import Logo from "./Logo";
import Magnetic from "./Magnetic";
import { useYears } from "./useYears";

// Hand-tokenised so the highlighting is exact and nothing is shipped for a parser.
const K = "text-[var(--syn-k)]";
const P = "text-[var(--syn-p)]";
const S = "text-[var(--syn-s)]";
const N = "text-[var(--syn-n)]";
const C = "text-[var(--syn-c)]";

type Engineer = { name: string; role: string; level: string; years: number; stack: string[]; ai: string };

/*
 * A value in the code that the visitor can edit. It's an input exactly as wide as its text, so it still reads
 * like source. On phones the input is 16px (anything smaller makes iOS zoom in on focus) scaled down with CSS zoom
 * to match the 12.5px code around it.
 */
function Token({ value, onChange, kind, label, pulse = false }: { value: string; onChange: (v: string) => void; kind: "s" | "n"; label: string; pulse?: boolean }) {
  const w = Math.max(1, value.length) + (kind === "n" ? 0.3 : 0);
  return (
    <span className={`relative inline-flex items-baseline ${kind === "s" ? S : N}`}>
      {kind === "s" && '"'}
      <input
        aria-label={label}
        value={value}
        inputMode={kind === "n" ? "numeric" : "text"}
        spellCheck={false}
        autoComplete="off"
        onChange={(e) => onChange(kind === "n" ? e.target.value.replace(/\D/g, "").slice(0, 2) : e.target.value.slice(0, 28))}
        style={{ width: `${w}ch` }}
        className="rounded-[3px] bg-transparent p-0 text-[16px] text-inherit outline-none transition-colors [zoom:0.78] hover:bg-cyan/10 focus:bg-cyan/15 md:text-[15px] md:[zoom:1]"
      />
      {kind === "s" && '"'}
      {pulse && <span className="pointer-events-none absolute -inset-0.5 animate-ping rounded border border-cyan/70" />}
    </span>
  );
}

export default function CodeHero({ d, lang }: { d: Dict; lang: Lang }) {
  const years = useYears();
  const initial: Engineer = useMemo(
    () => ({ name: "Maksym Kalishenko", role: "Web Tech Lead", level: "Senior Full-Stack", years, stack: ["React", "Next.js", "TypeScript", "Node", "Go"], ai: "Claude Code" }),
    [years],
  );
  const [e, setE] = useState<Engineer>(initial);
  const [touched, setTouched] = useState(false);
  // follow the live experience count until the visitor starts editing
  useEffect(() => {
    if (!touched) setE(initial);
  }, [initial, touched]);
  const set = (patch: Partial<Engineer>) => {
    setTouched(true);
    setE((v) => ({ ...v, ...patch }));
  };
  const edits = (Object.keys(initial) as (keyof Engineer)[]).filter((k) => String(e[k]) !== String(initial[k])).length;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // no spring here: Lenis already smooths the wheel, and a spring would replay the first layout measurement on load
  const p = scrollYProgress;
  const scan = useTransform(p, [0.05, 0.75], [0, 100], { clamp: true });
  const codeClip = useMotionTemplate`inset(${scan}% 0 0 0)`;
  const uiClip = useMotionTemplate`inset(0 0 ${useTransform(scan, (v) => 100 - v)}% 0)`;
  const scanTop = useMotionTemplate`${scan}%`;
  const scanOpacity = useTransform(scan, [0, 3, 97, 100], [0, 1, 1, 0]);
  const hintOpacity = useTransform(p, [0, 0.12], [1, 0]);
  const boxScale = useTransform(p, [0, 0.75, 1], [1, 1, 0.96]);
  const [done, setDone] = useState(false);
  useMotionValueEvent(scan, "change", (v) => setDone(v > 98));
  // re-read once layout has settled: the very first scroll measurement can come from a half-laid-out page
  useEffect(() => {
    const sync = () => setDone(scan.get() > 98);
    const t = setTimeout(sync, 400);
    window.addEventListener("load", sync);
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", sync);
    };
  }, [scan]);

  // gentle 3D tilt following the mouse
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 18 });
  const sry = useSpring(ry, { stiffness: 120, damping: 18 });

  return (
    <section ref={ref} id="top" className="relative h-[240vh] md:h-[260vh]">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center px-4 [perspective:1400px]">
        <motion.p
          className="mb-4 mt-6 font-mono text-xs text-muted md:mt-14 md:text-sm"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          ~/maksym <span className="text-cyan">$</span> bun run build<span className="caret">▍</span>
        </motion.p>

        <motion.div
          className="relative w-full max-w-[620px]"
          style={{ rotateX: srx, rotateY: sry, scale: boxScale, transformStyle: "preserve-3d" }}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
            rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
          }}
          onPointerLeave={() => {
            rx.set(0);
            ry.set(0);
          }}
        >
          <div className="glass relative h-[min(560px,calc(100svh-200px))] min-h-[500px] overflow-hidden rounded-3xl shadow-[0_30px_120px_-20px_var(--shadow)] md:h-[480px] md:min-h-0">
            {/* window chrome */}
            <div className="absolute inset-x-0 top-0 z-20 flex h-10 items-center gap-2 border-b border-line px-4">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 hidden font-mono text-xs text-muted sm:inline">{done ? "localhost:3000" : "engineer.tsx"}</span>
              <AnimatePresence>
                {edits > 0 && (
                  <motion.span initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="ml-2 flex items-center gap-2 font-mono text-[10px] text-muted">
                    <span className="text-[var(--syn-n)]">+{d.hero.edits(edits)}</span>
                    <button
                      onClick={() => {
                        setE(initial);
                        setTouched(false);
                      }}
                      className="rounded-full border border-line px-2 py-0.5 text-fg hover:border-fg/40"
                    >
                      {d.hero.reset}
                    </button>
                  </motion.span>
                )}
              </AnimatePresence>
              <motion.span
                className="ml-auto whitespace-nowrap rounded-full bg-cyan/15 px-2 py-0.5 font-mono text-[10px] text-cyan"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.8 }}
              >
                ✓ {d.hero.compiled}
              </motion.span>
            </div>

            {/* CODE layer: every value is editable, the compiled card below renders whatever is typed here */}
            <motion.div
              className="absolute inset-0 overflow-hidden px-5 pt-16 font-mono text-[12.5px] leading-[1.85] md:px-8 md:text-[15px]"
              style={{ clipPath: codeClip }}
            >
              {[
                <>
                  <span className={K}>const </span>
                  <span className={P}>engineer</span> = {"{"}
                </>,
                <>
                  {"  "}
                  <span className={P}>name</span>: <Token kind="s" label="name" value={e.name} onChange={(v) => set({ name: v })} />,
                </>,
                <>
                  {"  "}
                  <span className={P}>role</span>: <Token kind="s" label="role" value={e.role} onChange={(v) => set({ role: v })} />,
                </>,
                <>
                  {"  "}
                  <span className={P}>level</span>: <Token kind="s" label="level" value={e.level} onChange={(v) => set({ level: v })} />,
                </>,
                <>
                  {"  "}
                  <span className={P}>years</span>: <Token kind="n" label="years" pulse={!touched} value={String(e.years)} onChange={(v) => set({ years: Number(v || 0) })} />,
                </>,
                <span key="stack" className="inline-flex flex-wrap items-baseline gap-x-[0.5ch] pl-[2ch]">
                  <span className={P}>stack</span>: [
                  {e.stack.map((it, i) => (
                    <span key={i} className="inline-flex items-baseline">
                      <Token
                        kind="s"
                        label={`stack ${i + 1}`}
                        value={it}
                        onChange={(v) => set({ stack: v === "" ? e.stack.filter((_, k) => k !== i) : e.stack.map((x, k) => (k === i ? v : x)) })}
                      />
                      {i < e.stack.length - 1 && ","}
                    </span>
                  ))}
                  {e.stack.length < 8 && (
                    <button onClick={() => set({ stack: [...e.stack, "New"] })} className="rounded px-1 text-muted hover:bg-cyan/10 hover:text-cyan" aria-label="add to stack">
                      +
                    </button>
                  )}
                  ],
                </span>,
                <>
                  {"  "}
                  <span className={P}>ai</span>: <Token kind="s" label="ai" value={e.ai} onChange={(v) => set({ ai: v })} />, <span className={C}>{"// daily"}</span>
                </>,
                <>{"};"}</>,
                <>{" "}</>,
                <>
                  <span className={P}>render</span>(&lt;<span className={K}>Engineer</span> {"{...engineer}"} /&gt;);
                </>,
              ].map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + i * 0.07, duration: 0.4 }}
                  className="flex whitespace-pre"
                >
                  <span className="mr-4 inline-block w-4 shrink-0 select-none text-right text-ink/20">{i + 1}</span>
                  <span className="min-w-0">{line}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* RENDERED UI layer */}
            <motion.div className="absolute inset-0 flex flex-col justify-center px-5 pb-4 pt-12 md:px-10 md:pt-10" style={{ clipPath: uiClip }}>
              <div className="flex items-center gap-3">
                <Logo size={46} animate={done} />
                <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">Kyiv · UTC+2</span>
              </div>
              <h1 className="grad-text mt-4 break-words text-[38px] font-bold leading-[1.02] tracking-tight md:mt-5 md:text-6xl">{e.name || "…"}</h1>
              <p className="mt-3 text-sm text-fg/80 md:text-base">{e.role === initial.role && e.level === initial.level ? d.hero.role : `${e.role} · ${e.level}`}</p>
              <p className="mt-2 text-[13px] text-muted md:text-sm">{d.hero.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5 md:mt-5 md:gap-2">
                {[...e.stack, e.ai].filter(Boolean).map((s) => (
                  <span key={s} className="rounded-full border border-line bg-ink/[0.04] px-3 py-1 text-xs">
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-6 md:gap-3">
                <Magnetic>
                  <a href="#contact" className="block rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-bg transition hover:bg-cyan">
                    {d.hero.ctaContact}
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href={LINKS.cv[lang]} download className="block rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-fg/40">
                    {d.hero.ctaCv} ↓
                  </a>
                </Magnetic>
                <span className="ml-auto hidden font-mono text-xs text-muted sm:block">
                  <b className="text-2xl text-fg">{e.years}+</b> {d.hero.years}
                </span>
              </div>
            </motion.div>

            {/* scanline */}
            <motion.div className="pointer-events-none absolute inset-x-0 z-10 h-px" style={{ top: scanTop, opacity: scanOpacity }}>
              <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan to-transparent" />
              <div className="-mt-6 h-12 w-full bg-gradient-to-b from-transparent via-cyan/25 to-transparent blur-md" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div className="mt-8 flex flex-col items-center gap-2 font-mono text-xs text-muted" style={{ opacity: hintOpacity }}>
          <span className="text-center">
            <span className="text-cyan">↳</span> {d.hero.edit}
            <br />
            {d.hero.hint}
          </span>
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            ↓
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
