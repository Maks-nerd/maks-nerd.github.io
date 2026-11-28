"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dict, Lang } from "@/content";
import { LINKS, SKILLS } from "@/content";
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
                  className="inline-block"
                  initial={{ opacity: 0, y: 40, rotate: 8 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (offset + ci) * 0.025, duration: 0.6, ease }}
                  whileHover={{ y: -12, color: "#2ee6d6" }}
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
