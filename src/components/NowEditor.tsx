"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Dict } from "@/content";
import Logo from "./Logo";
import { useThisYear, useYears } from "./useYears";

const ease = [0.22, 1, 0.36, 1] as const;

type Engineer = { name: string; role: string; years: number; stack: string[]; ai: string };

/* An input that is exactly as wide as its text, so it reads like code, not like a form. */
function Token({ value, onChange, kind, label, pulse = false }: { value: string; onChange: (v: string) => void; kind: "s" | "n"; label: string; pulse?: boolean }) {
  const w = Math.max(1, value.length) + (kind === "s" ? 0 : 0.4);
  return (
    <span className={`relative inline-flex items-baseline ${kind === "s" ? "text-[var(--syn-s)]" : "text-[var(--syn-n)]"}`}>
      {kind === "s" && '"'}
      <input
        aria-label={label}
        value={value}
        inputMode={kind === "n" ? "numeric" : "text"}
        spellCheck={false}
        onChange={(e) => onChange(kind === "n" ? e.target.value.replace(/\D/g, "").slice(0, 2) : e.target.value.slice(0, 32))}
        style={{ width: `${w}ch` }}
        className="rounded-sm bg-transparent text-inherit outline-none transition-colors hover:bg-accent/10 focus:bg-accent/15"
      />
      {kind === "s" && '"'}
      {pulse && <span className="pointer-events-none absolute -inset-1 animate-ping rounded border border-accent/60" />}
    </span>
  );
}

export default function NowEditor({ d }: { d: Dict }) {
  const years = useYears();
  const thisYear = useThisYear();
  const initial: Engineer = useMemo(() => ({ name: "Maksym Kalishenko", role: d.now.roleLine, years, stack: ["React", "Next.js", "TypeScript", "Node", "Go"], ai: "Claude Code" }), [d.now.roleLine, years]);
  const [e, setE] = useState<Engineer>(initial);
  const [touched, setTouched] = useState(false);
  const [toast, setToast] = useState(false);
  const [flash, setFlash] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  // follow the live years count until the visitor starts editing
  useEffect(() => {
    if (!touched) setE(initial);
  }, [initial, touched]);

  const set = (patch: Partial<Engineer>) => {
    setTouched(true);
    setE((v) => ({ ...v, ...patch }));
    setFlash((f) => f + 1);
  };

  const changes =
    (e.name !== initial.name ? 1 : 0) +
    (e.role !== initial.role ? 1 : 0) +
    (e.years !== initial.years ? 1 : 0) +
    (e.ai !== initial.ai ? 1 : 0) +
    (e.stack.join("|") !== initial.stack.join("|") ? 1 : 0);

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "s" && box.current?.contains(document.activeElement)) {
        ev.preventDefault();
        setToast(true);
        setTimeout(() => setToast(false), 2600);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const K = "text-[var(--syn-k)]";
  const P = "text-[var(--syn-p)]";

  return (
    <section id="now" data-year={thisYear} className="relative mx-auto max-w-7xl scroll-mt-16 px-5 py-20 md:px-10 md:py-32">
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="font-mono text-xs text-muted">
        <span className="text-accent">{d.now.period}</span> · CODEVOG
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
        className="mt-4 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl"
      >
        {d.now.title.split(" ").slice(0, -1).join(" ")} <span className="serif text-accent">{d.now.title.split(" ").slice(-1)}</span>
      </motion.h2>
      <p className="mt-5 max-w-2xl text-muted">{d.now.text}</p>

      <div ref={box} className="relative mt-12 grid gap-4 md:grid-cols-[1.15fr_1fr]">
        {/* EDITOR */}
        <div className="glass relative overflow-hidden rounded-3xl">
          <div className="flex h-10 items-center gap-2 border-b border-line px-4 font-mono text-xs text-muted">
            <span>engineer.ts</span>
            {changes > 0 && <span className="h-1.5 w-1.5 rounded-full bg-accent" title="unsaved" />}
            <AnimatePresence>
              {changes > 0 && (
                <motion.span initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="ml-auto flex items-center gap-3">
                  <span className="text-[var(--syn-n)]">+{d.now.changes(changes)}</span>
                  <button
                    onClick={() => {
                      setE(initial);
                      setTouched(false);
                      setFlash((f) => f + 1);
                    }}
                    className="rounded-full border border-line px-2 py-0.5 text-fg hover:border-fg"
                  >
                    {d.now.reset}
                  </button>
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <div className="px-4 pb-6 pt-4 font-mono text-[15px] leading-[2] md:px-6 md:text-[15px] [&_input]:text-[16px] md:[&_input]:text-[15px]">
            <div>
              <span className={K}>export const </span>
              <span className={P}>engineer</span> = {"{"}
            </div>
            <div className="pl-5">
              <span className={P}>name</span>: <Token kind="s" label="name" value={e.name} onChange={(v) => set({ name: v })} />,
            </div>
            <div className="pl-5">
              <span className={P}>role</span>: <Token kind="s" label="role" value={e.role} onChange={(v) => set({ role: v })} />,
            </div>
            <div className="pl-5">
              <span className={P}>years</span>: <Token kind="n" label="years" pulse={!touched} value={String(e.years)} onChange={(v) => set({ years: Number(v || 0) })} />,
            </div>
            <div className="flex flex-wrap items-baseline gap-x-1 pl-5">
              <span className={P}>stack</span>: [
              {e.stack.map((s, i) => (
                <span key={i} className="inline-flex items-baseline">
                  <Token
                    kind="s"
                    label={`stack ${i + 1}`}
                    value={s}
                    onChange={(v) => set({ stack: v === "" ? e.stack.filter((_, k) => k !== i) : e.stack.map((x, k) => (k === i ? v : x)) })}
                  />
                  {i < e.stack.length - 1 && ","}
                </span>
              ))}
              {e.stack.length < 9 && (
                <button onClick={() => set({ stack: [...e.stack, "New"] })} className="rounded px-1 text-muted hover:bg-accent/10 hover:text-accent" aria-label="add to stack">
                  +
                </button>
              )}
              ],
            </div>
            <div className="pl-5">
              <span className={P}>ai</span>: <Token kind="s" label="ai" value={e.ai} onChange={(v) => set({ ai: v })} />,
            </div>
            <div>{"};"}</div>
          </div>
          <p className="border-t border-line px-4 py-2.5 font-mono text-[11px] text-muted md:px-6">
            <span className="text-accent">↳</span> {d.now.editHint}
          </p>
        </div>

        {/* RENDERED */}
        <motion.div
          key={flash}
          initial={{ opacity: 0.55, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease }}
          className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-fg p-6 text-bg md:p-8"
        >
          <div className="flex items-center justify-between font-mono text-[11px] opacity-60">
            <span>&lt;Engineer /&gt;</span>
            <span>● {d.now.rendered}</span>
          </div>
          <div className="mt-8">
            <div className="text-bg [&_rect]:!fill-transparent [&_g]:!stroke-[var(--bg)]">
              <Logo size={44} framed={false} />
            </div>
            <h3 className="mt-4 break-words text-4xl font-semibold leading-none tracking-tight md:text-5xl">{e.name || "…"}</h3>
            <p className="mt-2 opacity-70">
              {e.role}
              {e.role === initial.role && " · Senior Full-Stack Engineer"}
            </p>
          </div>
          <div className="mt-8 flex items-end justify-between gap-4">
            <div>
              <div className="text-6xl font-semibold leading-none tracking-tight md:text-7xl">
                {e.years}
                <span className="text-accent">+</span>
              </div>
              <div className="mt-1 text-sm opacity-60">{d.intro.stats[0].label}</div>
            </div>
            <div className="text-right font-mono text-xs opacity-70">
              AI · <b className="font-semibold">{e.ai || "—"}</b>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-1.5">
            <AnimatePresence initial={false}>
              {e.stack.map((s, i) => (
                <motion.span
                  key={`${i}-${s}`}
                  layout
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  className="rounded-full border border-current/20 px-3 py-1 text-xs"
                  style={{ borderColor: "color-mix(in srgb, var(--bg) 25%, transparent)" }}
                >
                  {s}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="absolute -bottom-14 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-4 py-2 font-mono text-xs text-accent-ink"
            >
              {d.now.saved}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ul className="mt-12 grid gap-3 md:grid-cols-3">
        {d.now.points.map((p, i) => (
          <motion.li
            key={p}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, ease }}
            className="border-t border-line pt-4 text-sm"
          >
            <span className="mr-2 font-mono text-xs text-accent">0{i + 1}</span>
            {p}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
