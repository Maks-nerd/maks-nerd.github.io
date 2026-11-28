"use client";

import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dict, Lang } from "@/content";
import { LINKS, SKILLS, withYears } from "@/content";
import { useYears } from "./useYears";
import Magnetic from "./Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

function Label({ children }: { children: React.ReactNode }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-cyan"
    >
      <span className="h-px w-8 bg-cyan" />
      {children}
    </motion.p>
  );
}

function Title({ children }: { children: string }) {
  // letters rise one by one
  return (
    // the h2 owns the in-view trigger: the words themselves start clipped, so observing them would never fire
    <motion.h2
      className="text-4xl font-bold tracking-tight md:text-6xl"
      aria-label={children}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ staggerChildren: 0.06 }}
    >
      {children.split(" ").map((w, wi) => (
        <span key={wi} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom" aria-hidden>
          <motion.span className="inline-block" variants={{ hidden: { y: "110%" }, shown: { y: 0, transition: { duration: 0.7, ease } } }}>
            {w}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

/* ---------- About: words light up while you scroll ---------- */
function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.15, 1]);
  return (
    <motion.span style={{ opacity: o }} className="mr-[0.28em] inline-block">
      {w}
    </motion.span>
  );
}

// replay > 0 re-runs the count (on hover), a bit faster than the first time
function Counter({ value, replay = 0 }: { value: string; replay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const num = parseInt(value, 10);
  const suffix = value.replace(String(num), "");
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, num, { duration: replay ? 0.7 : 1.4, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, num, replay]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

function Stat({ i, value, label }: { i: number; value: string; label: string }) {
  const [replay, setReplay] = useState(0);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6, ease } }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.97 }}
      onHoverStart={() => setReplay((r) => r + 1)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      onPointerEnter={(e) => e.currentTarget.style.setProperty("--spot", "1")}
      onPointerLeave={(e) => e.currentTarget.style.setProperty("--spot", "0")}
      className="spotlight glass group rounded-3xl p-5 transition-colors hover:border-violet/40 md:p-6"
      data-cursor
    >
      <div className="grad-text origin-left text-4xl font-bold transition-transform duration-300 group-hover:scale-110 md:text-5xl">
        <Counter value={value} replay={replay} />
      </div>
      <div className="mt-2 text-sm text-muted transition-colors group-hover:text-fg">{label}</div>
    </motion.div>
  );
}

export function About({ d }: { d: Dict }) {
  const years = useYears();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = withYears(d.about.text, years).split(" ");
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28 md:py-40">
      <Label>{d.about.label}</Label>
      <p ref={ref} className="text-2xl font-medium leading-snug md:text-4xl md:leading-tight">
        {words.map((w, i) => (
          <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />
        ))}
      </p>
      <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {d.about.stats.map((s, i) => (
          <Stat key={s.label} i={i} value={withYears(s.value, years)} label={s.label} />
        ))}
      </div>
    </section>
  );
}

/* ---------- Work: vertical timeline on desktop, swipeable cards on phones ---------- */
export function Work({ d }: { d: Dict }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  return (
    <section id="work" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5">
        <Label>{d.work.label}</Label>
        <div className="flex items-end justify-between gap-4">
          <Title>{d.work.title}</Title>
          <span className="font-mono text-xs text-muted md:hidden">{d.work.swipe} →</span>
        </div>
      </div>

      {/* phones: snap carousel */}
      <div
        ref={track}
        className="noscroll mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:hidden"
        onScroll={(e) => {
          const el = e.currentTarget;
          setActive(Math.round(el.scrollLeft / (el.clientWidth * 0.86)));
        }}
      >
        {d.work.jobs.map((j, i) => (
          <motion.article
            key={j.company}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, ease }}
            className="glass relative w-[86vw] shrink-0 snap-center overflow-hidden rounded-3xl p-6"
          >
            <div className="absolute -right-6 -top-8 font-mono text-[120px] font-bold leading-none text-ink/[0.04]">0{i + 1}</div>
            <p className="font-mono text-xs text-cyan">{j.period}</p>
            <h3 className="mt-3 text-2xl font-bold">{j.company}</h3>
            <p className="text-sm text-muted">
              {j.role} · {j.place}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-fg/85">
              {j.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet" />
                  {pt}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {j.stack.map((s) => (
                <span key={s} className="rounded-full bg-ink/5 px-2.5 py-1 font-mono text-[11px] text-muted">
                  {s}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-2 flex justify-center gap-1.5 md:hidden">
        {d.work.jobs.map((_, i) => (
          <motion.span key={i} className="h-1.5 rounded-full bg-fg" animate={{ width: i === active ? 22 : 6, opacity: i === active ? 1 : 0.3 }} />
        ))}
      </div>

      {/* desktop: rows that open on hover */}
      <div className="mx-auto mt-16 hidden max-w-6xl px-5 md:block">
        {d.work.jobs.map((j) => (
          <motion.article
            key={j.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease }}
            className="group grid grid-cols-[160px_1fr_auto] gap-8 border-t border-line py-10 transition-colors hover:border-fg/30"
            data-cursor
          >
            <p className="font-mono text-sm text-muted transition-colors group-hover:text-cyan">{j.period}</p>
            <div>
              <h3 className="text-3xl font-bold transition-transform duration-500 group-hover:translate-x-2">{j.company}</h3>
              <p className="mt-1 text-muted">{j.role}</p>
              <div className="grid grid-rows-[0fr] opacity-60 transition-all duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100">
                <ul className="overflow-hidden">
                  {j.points.map((pt) => (
                    <li key={pt} className="mt-3 flex gap-3 text-fg/85">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-violet" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex max-w-[260px] flex-wrap content-start justify-end gap-1.5">
              {j.stack.map((s) => (
                <span key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted transition group-hover:border-violet/50 group-hover:text-fg">
                  {s}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
        <div className="grid grid-cols-[160px_1fr] gap-8 border-y border-line py-8 text-muted">
          <p className="font-mono text-sm">{d.work.earlier}</p>
          <p>{d.work.earlierText}</p>
        </div>
      </div>
      <p className="mx-5 mt-8 rounded-3xl border border-line p-5 text-sm text-muted md:hidden">
        <span className="font-mono text-xs text-cyan">{d.work.earlier}</span>
        <br />
        {d.work.earlierText}
      </p>
    </section>
  );
}

/* ---------- Highlights: bento with a cursor spotlight ---------- */
const BENTO = ["md:col-span-2", "", "", "", "md:col-span-2", ""];
export function Highlights({ d }: { d: Dict }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 md:py-36">
      <Label>{d.highlights.label}</Label>
      <Title>{d.highlights.title}</Title>
      <div className="mt-12 grid gap-3 md:grid-cols-3 md:gap-4">
        {d.highlights.items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ delay: (i % 3) * 0.08, duration: 0.6, ease }}
            whileTap={{ scale: 0.98 }}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
              e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              e.currentTarget.style.setProperty("--spot", "1");
            }}
            onPointerLeave={(e) => e.currentTarget.style.setProperty("--spot", "0")}
            className={`spotlight glass group flex min-h-[170px] flex-col justify-between rounded-3xl p-6 md:min-h-[210px] md:p-7 ${BENTO[i]}`}
            data-cursor
          >
            <span className="font-mono text-xs text-muted">0{i + 1}</span>
            <div>
              <h3 className="text-xl font-semibold transition-colors group-hover:text-cyan md:text-2xl">{it.title}</h3>
              <p className="mt-2 text-sm text-muted">{it.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Skills: three marquees running in opposite directions ---------- */
function Row({ items, reverse, dur }: { items: string[]; reverse?: boolean; dur: number }) {
  const all = [...items, ...items];
  return (
    <div className="marquee-wrap relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className={`marquee flex w-max gap-3 ${reverse ? "marquee-reverse" : ""}`} style={{ ["--dur" as string]: `${dur}s` }}>
        {all.map((s, i) => (
          <span key={i} className="glass whitespace-nowrap rounded-2xl px-5 py-3 text-base font-medium transition hover:border-cyan/60 hover:text-cyan md:text-lg" data-cursor>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
export function Skills({ d }: { d: Dict }) {
  return (
    <section id="skills" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5">
        <Label>{d.skills.label}</Label>
        <Title>{d.skills.title}</Title>
      </div>
      <div className="mt-12 space-y-3">
        <Row items={SKILLS.frontend} dur={45} />
        <Row items={SKILLS.backend} dur={38} reverse />
        <Row items={SKILLS.data} dur={50} />
      </div>
      <div className="mx-auto mt-8 flex max-w-6xl flex-wrap gap-x-6 gap-y-1 px-5 font-mono text-xs text-muted">
        <span>↑ {d.skills.groups.frontend}</span>
        <span>← {d.skills.groups.backend}</span>
        <span>→ {d.skills.groups.data}</span>
      </div>
    </section>
  );
}

/* ---------- AI: a terminal that types itself when it scrolls into view ---------- */
export function AiTerminal({ d }: { d: Dict }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [shown, setShown] = useState<string[]>([]);
  useEffect(() => {
    if (!inView) return;
    let li = 0;
    let ci = 0;
    const buf: string[] = [];
    const id = setInterval(() => {
      const line = d.ai.lines[li];
      if (!line) return clearInterval(id);
      ci += line.startsWith("$") ? 2 : 6;
      buf[li] = line.slice(0, ci);
      setShown([...buf]);
      if (ci >= line.length) {
        li++;
        ci = 0;
      }
    }, 35);
    return () => clearInterval(id);
  }, [inView, d.ai.lines]);

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-24 md:grid-cols-2 md:py-36">
      <div>
        <Label>{d.ai.label}</Label>
        <Title>{d.ai.title}</Title>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-6 text-lg text-muted">
          {d.ai.text}
        </motion.p>
      </div>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, rotateX: 12, y: 40 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
        className="glass min-h-[230px] rounded-3xl p-5 font-mono text-[13px] leading-7 md:text-sm"
      >
        <div className="mb-3 flex gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
        </div>
        {shown.map((l, i) => (
          <div key={i} className={l.startsWith("$") ? "text-fg" : "text-cyan"}>
            {l}
          </div>
        ))}
        <span className="caret text-violet">▍</span>
      </motion.div>
    </section>
  );
}

/* ---------- Contact ---------- */
export function Contact({ d, lang }: { d: Dict; lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      location.href = `mailto:${LINKS.email}`;
    }
  };
  const title = d.contact.title;
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-40 pt-24 md:pb-32 md:pt-36">
      <Label>{d.contact.label}</Label>
      <h2 className="text-[13vw] font-bold leading-[0.95] tracking-tight md:text-[8.5vw] lg:text-[120px]" aria-label={title}>
        {title.split(" ").map((word, wi, words) => {
          const offset = words.slice(0, wi).join(" ").length + (wi ? 1 : 0);
          return (
            <span key={wi} className="mr-[0.22em] inline-block whitespace-nowrap" aria-hidden>
              {word.split("").map((ch, ci) => (
                <motion.span
                  key={ci}
                  // colour on hover is plain CSS: motion would freeze the old theme's colour on the letter after it
                  className="inline-block transition-colors duration-300 hover:text-cyan"
                  initial={{ opacity: 0, y: 40, rotate: 8 }}
                  // the staggered delay belongs to the entrance only; hover gets its own quick spring
                  whileInView={{ opacity: 1, y: 0, rotate: 0, transition: { delay: (offset + ci) * 0.025, duration: 0.6, ease } }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 600, damping: 22 }}
                  whileHover={{ y: -12 }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
          );
        })}
      </h2>
      <p className="mt-6 max-w-xl text-lg text-muted">{d.contact.text}</p>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Magnetic strength={0.4}>
          <a href={`mailto:${LINKS.email}`} className="block rounded-full bg-fg px-7 py-4 text-base font-semibold text-bg transition hover:bg-cyan md:text-lg">
            {LINKS.email}
          </a>
        </Magnetic>
        <Magnetic>
          <button onClick={copy} className="relative rounded-full border border-line px-5 py-4 text-sm transition hover:border-fg/40">
            <motion.span key={String(copied)} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="block">
              {copied ? d.contact.copied : d.contact.email}
            </motion.span>
          </button>
        </Magnetic>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
        {[
          ["LinkedIn", LINKS.linkedin],
          ["Telegram", LINKS.telegram],
          ["GitHub", LINKS.github],
          ["Djinni", LINKS.djinni],
          [d.contact.cv, LINKS.cv[lang]],
        ].map(([label, href]) => (
          <Magnetic key={label} strength={0.25}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              download={href.endsWith(".pdf") ? true : undefined}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-line px-5 py-3 text-sm transition hover:border-violet/60"
            >
              {label}
              <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
          </Magnetic>
        ))}
      </div>
    </section>
  );
}
