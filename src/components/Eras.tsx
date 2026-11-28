"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dict, Era } from "@/content";

const ease = [0.22, 1, 0.36, 1] as const;

/* A browser window from a given year. Chrome's look changed too, so the frame follows the era. */
function Frame({ era, url, children, dark = false }: { era: Era["id"]; url: string; children: React.ReactNode; dark?: boolean }) {
  const old = era === "e2015";
  return (
    <div
      className={`overflow-hidden ${old ? "rounded-[5px] border border-[#a8a8a8]" : "rounded-2xl border border-black/10"} shadow-[0_30px_80px_-30px_var(--shadow)]`}
    >
      <div
        className={`flex h-8 items-center gap-2 px-3 text-[11px] ${
          old ? "bg-gradient-to-b from-[#ececec] to-[#cfcfcf] text-[#444]" : dark ? "bg-[#1b1d24] text-white/50" : "bg-[#f4f4f5] text-black/45"
        }`}
      >
        {old ? (
          <span className="flex gap-1">
            <span className="h-2.5 w-2.5 rounded-full border border-[#888] bg-[#e15a50]" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#888] bg-[#e5bd3e]" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#888] bg-[#8cc04b]" />
          </span>
        ) : (
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
        )}
        <span className={`ml-2 flex-1 truncate rounded px-2 py-0.5 font-mono ${old ? "border border-[#aaa] bg-white" : dark ? "bg-white/5" : "bg-black/[0.04]"}`}>{url}</span>
      </div>
      {children}
    </div>
  );
}

/* ---------- 2015: Bootstrap 3, a jQuery carousel and a hit counter ---------- */
function Mock2015({ m }: { m: Dict["mock"]["e2015"] }) {
  const [i, setI] = useState(0);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % m.slides.length), 2600);
    return () => clearInterval(id);
  }, [m.slides.length]);
  return (
    <div className="era15 text-[13px]">
      <div className="navbar flex h-11 items-center justify-between px-4 text-[#9d9d9d]">
        <b className="text-[17px] font-normal text-white">{m.brand}</b>
        <nav className="hidden gap-4 sm:flex">
          {m.nav.map((n, k) => (
            <span key={n} className={k === 0 ? "text-white" : "hover:text-white"}>
              {n}
            </span>
          ))}
        </nav>
        <button onClick={() => setMenu((v) => !v)} className="flex flex-col gap-[3px] rounded border border-[#333] p-2 sm:hidden" aria-label="menu">
          <span className="h-0.5 w-4 bg-[#888]" />
          <span className="h-0.5 w-4 bg-[#888]" />
          <span className="h-0.5 w-4 bg-[#888]" />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {menu && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden bg-[#222] text-[#9d9d9d] sm:hidden">
            {m.nav.map((n) => (
              <div key={n} className="border-t border-[#080808] px-4 py-2">
                {n}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="jumbo relative h-40 overflow-hidden text-white">
        <motion.div className="flex h-full" animate={{ x: `${-i * 100}%` }} transition={{ duration: 0.6, ease: "easeInOut" }}>
          {m.slides.map((s) => (
            <div key={s} className="flex h-full w-full shrink-0 flex-col items-center justify-center gap-3 px-6 text-center">
              <h4 className="text-[26px] font-bold">{s}</h4>
              <button className="btn px-4 py-1.5 text-[13px] text-white">{m.more}</button>
            </div>
          ))}
        </motion.div>
        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-3xl opacity-60">‹</span>
        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-3xl opacity-60">›</span>
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
          {m.slides.map((s, k) => (
            <span key={s} className={`h-2.5 w-2.5 rounded-full border border-white ${k === i ? "bg-white" : ""}`} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 p-4">
        {["★", "✎", "⚙"].map((g) => (
          <div key={g} className="rounded border border-[#ddd] p-2 text-center">
            <div className="text-xl text-[#337ab7]">{g}</div>
            <div className="mx-auto mt-1 h-1.5 w-3/4 rounded bg-[#ddd]" />
            <div className="mx-auto mt-1 h-1.5 w-1/2 rounded bg-[#eee]" />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-[#e5e5e5] bg-[#f5f5f5] px-4 py-2 text-[11px] text-[#777]">
        <span>{m.footer}</span>
        <span className="rounded-sm bg-black px-1.5 py-0.5 font-mono text-[10px] tracking-widest text-[#39ff14]">004213</span>
      </div>
    </div>
  );
}

/* ---------- 2017: a postcard ---------- */
function Postcard({ m }: { m: Dict["mock"]["pause"] }) {
  return (
    <motion.div
      className="relative mx-auto aspect-[3/2] w-full max-w-md rounded-sm bg-[#fbf7ee] p-5 text-[#2b2a27] shadow-[0_25px_60px_-20px_var(--shadow)]"
      initial={{ rotate: -6 }}
      whileInView={{ rotate: -2.5 }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
    >
      <div className="absolute inset-y-5 left-1/2 w-px bg-[#2b2a27]/15" />
      <svg viewBox="0 0 200 120" className="h-full w-1/2 pr-4" aria-hidden>
        {/* the Danube and a parliament-ish skyline */}
        <path d="M0 95 C40 80 70 105 110 92 S170 80 200 90" fill="none" stroke="#3a6ea5" strokeWidth="3" />
        <path d="M10 80h20v-18h6v-10h4v10h6v18h40V60l8-12 8 12v20h30V64h6v16h22" fill="none" stroke="#2b2a27" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="160" cy="28" r="10" fill="#ff4f00" opacity=".85" />
      </svg>
      <p className="serif absolute left-[54%] top-[38%] pr-4 text-xl leading-tight md:text-2xl">{m.postcard}</p>
      <div className="absolute right-4 top-4 grid h-14 w-12 place-items-center border-2 border-dashed border-[#2b2a27]/40 font-mono text-[10px]">{m.stamp}</div>
      <div className="absolute right-12 top-9 h-12 w-12 rounded-full border-2 border-[#2b2a27]/30" />
      <div className="absolute bottom-6 left-[54%] right-5 space-y-2">
        <div className="h-px bg-[#2b2a27]/20" />
        <div className="h-px bg-[#2b2a27]/20" />
      </div>
    </motion.div>
  );
}

/* ---------- 2019: Material, with real ripples ---------- */
function Ripple({ children, className = "", color = "rgba(0,0,0,.25)" }: { children: React.ReactNode; className?: string; color?: string }) {
  const [rs, setRs] = useState<{ id: number; x: number; y: number; s: number }[]>([]);
  return (
    <button
      className={`overflow-hidden ${className.includes("absolute") ? "" : "relative "}${className}`}
      onPointerDown={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const s = Math.max(r.width, r.height);
        const id = Date.now();
        setRs((v) => [...v, { id, x: e.clientX - r.left - s / 2, y: e.clientY - r.top - s / 2, s }]);
        setTimeout(() => setRs((v) => v.filter((q) => q.id !== id)), 650);
      }}
    >
      {children}
      {rs.map((q) => (
        <span key={q.id} className="ripple pointer-events-none absolute rounded-full" style={{ left: q.x, top: q.y, width: q.s, height: q.s, background: color }} />
      ))}
    </button>
  );
}
function Mock2019({ m }: { m: Dict["mock"]["e2019"] }) {
  return (
    <div className="era19 relative pb-4 text-[13px]">
      <div className="elev-6 flex h-12 items-center gap-4 bg-[#6200ee] px-4 text-white">
        <span className="text-lg leading-none">☰</span>
        <span className="text-[17px] font-medium tracking-[0.01em]">{m.appbar}</span>
        <span className="ml-auto text-lg leading-none">⌕</span>
      </div>
      <div className="grid gap-3 p-3 sm:grid-cols-2">
        {m.listings.map((l, k) => (
          <div key={l.title} className="elev-2 overflow-hidden rounded bg-white">
            <svg viewBox="0 0 160 70" className={`h-24 w-full ${k ? "bg-[#cfe8ff]" : "bg-[#ffe3c7]"}`} aria-hidden>
              <rect x="20" y="20" width="34" height="50" fill={k ? "#7aa7d9" : "#e59b5b"} />
              <rect x="60" y="8" width="40" height="62" fill={k ? "#5b8ac2" : "#d27f3c"} />
              <rect x="106" y="28" width="30" height="42" fill={k ? "#8fb6e0" : "#eaa56d"} />
              {Array.from({ length: 12 }, (_, w) => (
                <rect key={w} x={66 + (w % 3) * 11} y={14 + Math.floor(w / 3) * 13} width="6" height="7" fill="#fff" opacity=".7" />
              ))}
            </svg>
            <div className="p-3">
              <div className="text-[15px] font-medium">{l.title}</div>
              <div className="mt-0.5 text-black/60">{l.price}</div>
              <Ripple className="-ml-2 mt-2 rounded px-2 py-1.5 text-[12px] font-medium uppercase tracking-[0.09em] text-[#6200ee]" color="rgba(98,0,238,.25)">
                {m.tour}
              </Ripple>
            </div>
          </div>
        ))}
      </div>
      <Ripple className="elev-6 absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-[#03dac6] text-2xl text-black" color="rgba(255,255,255,.5)">
        +
      </Ripple>
    </div>
  );
}

/* ---------- 2021: a dashboard that is actually live ---------- */
function Mock2021({ m }: { m: Dict["mock"]["e2021"] }) {
  const [pts, setPts] = useState(() => Array.from({ length: 24 }, (_, i) => 40 + Math.sin(i / 2) * 18 + (i % 5) * 3));
  const [score, setScore] = useState([2, 1]);
  const [feed, setFeed] = useState(m.feed);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let alive = true;
    let minute = 63;
    const tick = setInterval(() => {
      if (!alive || !ref.current || ref.current.getBoundingClientRect().bottom < 0) return;
      setPts((p) => [...p.slice(1), Math.max(8, Math.min(72, p[p.length - 1] + (Math.random() - 0.5) * 22))]);
      if (Math.random() < 0.18) {
        minute += 1 + Math.floor(Math.random() * 3);
        const goal = Math.random() < 0.25;
        if (goal) setScore((s) => (Math.random() < 0.5 ? [s[0] + 1, s[1]] : [s[0], s[1] + 1]));
        setFeed((f) => [`${goal ? "⚽ GOAL" : m.feed[Math.floor(Math.random() * m.feed.length)].split(" · ")[0]} · ${Math.min(minute, 90)}'`, ...f].slice(0, 3));
      }
    }, 900);
    return () => {
      alive = false;
      clearInterval(tick);
    };
  }, [m.feed]);
  const path = pts.map((y, i) => `${i ? "L" : "M"}${(i / (pts.length - 1)) * 300} ${80 - y}`).join(" ");
  return (
    <div ref={ref} className="flex bg-[#0f1117] text-[12px] text-white/80">
      <div className="hidden w-11 flex-col items-center gap-4 border-r border-white/5 py-4 text-white/30 sm:flex">
        {["▦", "◷", "⚑", "⚙"].map((g, k) => (
          <span key={g} className={k === 0 ? "text-[#4f8cff]" : ""}>
            {g}
          </span>
        ))}
      </div>
      <div className="flex-1 p-4">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold text-white">{m.title}</span>
          <span className="flex items-center gap-1.5 rounded bg-[#ff3b5c]/15 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#ff3b5c]">
            <motion.span className="h-1.5 w-1.5 rounded-full bg-[#ff3b5c]" animate={{ opacity: [1, 0.2, 1] }} transition={{ repeat: Infinity, duration: 1.2 }} />
            {m.live}
          </span>
        </div>
        <div className="mt-3 flex items-center justify-center gap-5 rounded-lg bg-white/[0.03] py-2">
          <span className="text-white/50">{m.home}</span>
          <motion.span key={score.join()} initial={{ scale: 1.4, color: "#4fffb0" }} animate={{ scale: 1, color: "#ffffff" }} className="font-mono text-2xl font-bold">
            {score[0]} : {score[1]}
          </motion.span>
          <span className="text-white/50">{m.away}</span>
        </div>
        <svg viewBox="0 0 300 80" className="mt-3 h-20 w-full" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="g21" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#4f8cff" stopOpacity=".35" />
              <stop offset="1" stopColor="#4f8cff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} L300 80 L0 80 Z`} fill="url(#g21)" />
          <path d={path} fill="none" stroke="#4f8cff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <ul className="mt-2 space-y-1">
          <AnimatePresence initial={false}>
            {feed.map((f) => (
              <motion.li key={f} layout initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 font-mono text-[11px] text-white/60">
                <span className="h-1 w-1 rounded-full bg-[#4f8cff]" />
                {f}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}

/* ---------- 2023: neutral, rounded, ⌘K everywhere ---------- */
function Mock2023({ m }: { m: Dict["mock"]["e2023"] }) {
  const [tab, setTab] = useState(0);
  const bars = [[34, 52, 41, 68, 59, 77, 72], [20, 28, 45, 39, 51, 47, 63], [60, 44, 58, 49, 70, 66, 81]][tab];
  return (
    <div className="bg-white p-4 font-sans text-[12px] text-[#09090b]">
      <div className="flex items-center gap-2">
        <span className="font-semibold">{m.title}</span>
        <span className="rounded-full border border-[#e4e4e7] px-2 py-0.5 text-[10px] font-medium">{m.badge}</span>
        <span className="ml-auto flex items-center gap-6 rounded-md border border-[#e4e4e7] px-2.5 py-1 text-[#71717a]">
          {m.search}
          <kbd className="rounded border border-[#e4e4e7] bg-[#f4f4f5] px-1 font-mono text-[10px]">⌘K</kbd>
        </span>
      </div>
      <div className="mt-3 inline-flex rounded-md bg-[#f4f4f5] p-1">
        {m.tabs.map((t, k) => (
          <button key={t} onClick={() => setTab(k)} className="relative rounded px-3 py-1 text-[12px] font-medium">
            {tab === k && <motion.span layoutId="tab23" className="absolute inset-0 rounded bg-white shadow-sm" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
            <span className={`relative ${tab === k ? "text-[#09090b]" : "text-[#71717a]"}`}>{t}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-[1fr_1.4fr] gap-3">
        <div className="rounded-lg border border-[#e4e4e7] p-3">
          <div className="text-[#71717a]">{m.metric}</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight">{m.metricValue}</div>
          <div className="mt-1 text-[11px] text-[#16a34a]">+12.4%</div>
        </div>
        <div className="flex items-end gap-1.5 rounded-lg border border-[#e4e4e7] p-3">
          {bars.map((b, k) => (
            <motion.span key={k} className="flex-1 rounded-sm bg-[#18181b]" animate={{ height: `${b}%` }} transition={{ type: "spring", stiffness: 200, damping: 20 }} style={{ minHeight: 4 }} />
          ))}
        </div>
      </div>
      <pre className="mt-3 overflow-hidden whitespace-pre-wrap break-all rounded-lg bg-[#fafafa] p-2.5 font-mono text-[11px] leading-5 text-[#52525b]">
        <span className="text-[#a1a1aa]">{"// Relay"}</span>
        {"\nconst { viewer } = useLazyLoadQuery(\n  graphql`query { viewer { products(first: 20) { … } } }`\n)"}
      </pre>
    </div>
  );
}

const URLS: Record<Era["id"], string> = {
  e2015: "http://www.webstudio.com.ua/index.php",
  break: "",
  e2019: "https://realestate.kyiv.ua",
  e2021: "https://app.matchstats.io/live",
  e2023: "https://app.sygnal.io/analytics",
};

/**
 * True once the element's top has passed 85% of the viewport height, checked on every scroll frame.
 * Unlike an IntersectionObserver this can't be skipped by a fast fling or an anchor jump:
 * anything already above the fold counts as seen.
 */
function useReached<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [reached, setReached] = useState(false);
  useEffect(() => {
    if (reached) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = ref.current;
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.85) setReached(true);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [reached]);
  return [ref, reached] as const;
}

function EraBlock({ era, d, index }: { era: Era; d: Dict; index: number }) {
  const [textRef, textIn] = useReached<HTMLDivElement>();
  const [mockRef, mockIn] = useReached<HTMLDivElement>();
  const mock =
    era.id === "e2015" ? <Mock2015 m={d.mock.e2015} /> : era.id === "e2019" ? <Mock2019 m={d.mock.e2019} /> : era.id === "e2021" ? <Mock2021 m={d.mock.e2021} /> : era.id === "e2023" ? <Mock2023 m={d.mock.e2023} /> : null;
  const flip = index % 2 === 1;
  return (
    <article data-year={era.year} className="relative grid items-center gap-8 py-16 md:grid-cols-2 md:gap-16 md:py-28">
      <motion.div
        ref={textRef}
        className={`min-w-0 ${flip ? "md:order-2" : ""}`}
        initial={{ opacity: 0, y: 30 }}
        animate={textIn ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, ease }}
      >
        <p className="font-mono text-xs text-muted">
          <span className="text-accent">{era.period}</span> · {era.place}
        </p>
        <h3 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">{era.title}</h3>
        {era.company && (
          <p className="mt-4 text-sm">
            <b className="font-semibold">{era.company}</b> <span className="text-muted">· {era.role}</span>
          </p>
        )}
        <p className="mt-4 max-w-md text-muted">{era.text}</p>
        {era.points.length > 0 && (
          <ul className="mt-5 space-y-1.5 text-sm">
            {era.points.map((p) => (
              <li key={p} className="flex gap-3">
                <span className="mt-2 h-px w-3 shrink-0 bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        )}
        {era.stack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {era.stack.map((s) => (
              <span key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
                {s}
              </span>
            ))}
          </div>
        )}
      </motion.div>

      {/* the time warp: each capsule develops like a photo, scanline first */}
      <motion.div
        className={`relative min-w-0 ${flip ? "md:order-1" : ""}`}
        ref={mockRef}
        initial={{ clipPath: "inset(0 0 100% 0)", filter: "blur(6px) saturate(0)" }}
        animate={mockIn ? { clipPath: "inset(0 0 0% 0)", filter: "blur(0px) saturate(1)" } : { clipPath: "inset(0 0 100% 0)", filter: "blur(6px) saturate(0)" }}
        transition={{ duration: 1.1, ease }}
        whileHover={{ y: -4 }}
      >
        {era.id === "break" ? (
          <Postcard m={d.mock.pause} />
        ) : (
          <Frame era={era.id} url={URLS[era.id]} dark={era.id === "e2021"}>
            {mock}
          </Frame>
        )}
      </motion.div>
    </article>
  );
}

export default function Eras({ d }: { d: Dict }) {
  return (
    <section id="story" className="relative mx-auto max-w-7xl scroll-mt-10 px-5 md:px-10">
      <div className="absolute bottom-0 left-5 top-0 hidden w-px bg-line md:left-1/2 md:block" aria-hidden />
      {d.eras.map((e, i) => (
        <EraBlock key={e.id} era={e} d={d} index={i} />
      ))}
    </section>
  );
}
