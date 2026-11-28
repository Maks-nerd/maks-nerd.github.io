"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Dict, Lang } from "@/content";
import { LINKS } from "@/content";

export const SECTIONS = ["top", "about", "work", "skills", "contact"] as const;

export function useActiveSection() {
  const [active, setActive] = useState<string>("top");
  useEffect(() => {
    // whichever section crosses the middle of the screen wins; recomputed from layout every time
    let raf = 0;
    const check = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      for (const id of SECTIONS) {
        const r = document.getElementById(id)?.getBoundingClientRect();
        if (r && r.top <= mid && r.bottom > mid) return setActive(id);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return active;
}

function langHref(lang: Lang) {
  return lang === "en" ? "/uk/" : "/en/";
}
export function switchLang(lang: Lang) {
  const next = lang === "en" ? "uk" : "en";
  try {
    localStorage.setItem("lang", next);
  } catch {}
  location.href = langHref(lang) + location.hash;
}

export function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return <motion.div className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-violet via-cyan to-pink" style={{ scaleX: x }} />;
}

/* ---------- desktop header ---------- */
export function Header({ d, lang, onPalette }: { d: Dict; lang: Lang; onPalette: () => void }) {
  const active = useActiveSection();
  const items: [string, string][] = [
    ["about", d.nav.about],
    ["work", d.nav.work],
    ["skills", d.nav.skills],
    ["contact", d.nav.contact],
  ];
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="fixed inset-x-0 top-4 z-40 mx-auto hidden w-fit items-center gap-1 rounded-full p-1.5 md:flex glass"
    >
      <a href="#top" className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan font-mono text-xs font-bold text-bg">
        MK
      </a>
      {items.map(([id, label]) => (
        <a key={id} href={`#${id}`} className="relative rounded-full px-4 py-2 text-sm text-muted transition hover:text-fg">
          {active === id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
          <span className={`relative ${active === id ? "text-fg" : ""}`}>{label}</span>
        </a>
      ))}
      <button onClick={() => switchLang(lang)} className="rounded-full px-3 py-2 font-mono text-xs text-muted transition hover:text-fg" aria-label="Switch language">
        <span className={lang === "en" ? "text-fg" : ""}>EN</span> / <span className={lang === "uk" ? "text-fg" : ""}>UA</span>
      </button>
      <button onClick={onPalette} className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition hover:text-fg">
        ⌘K
      </button>
    </motion.header>
  );
}

/* ---------- phone dock: thumb-friendly, springy, always there ---------- */
const ICONS: Record<string, React.ReactNode> = {
  top: <path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5" />,
  about: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" />,
  work: <path d="M4 8h16v11H4zM9 8V5h6v3" />,
  skills: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  contact: <path d="M4 6h16v12H4zm0 0 8 7 8-7" />,
};
export function MobileDock({ lang, onPalette }: { lang: Lang; onPalette: () => void }) {
  const active = useActiveSection();
  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 24 }}
      className="glass fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 flex items-center justify-between rounded-[26px] p-1.5 md:hidden"
    >
      {SECTIONS.map((id) => (
        <motion.a key={id} href={`#${id}`} whileTap={{ scale: 0.85 }} className="relative grid h-12 flex-1 place-items-center" aria-label={id}>
          {active === id && <motion.span layoutId="dock-pill" className="absolute inset-1 rounded-2xl bg-white/12" transition={{ type: "spring", stiffness: 420, damping: 30 }} />}
          <svg viewBox="0 0 24 24" className={`relative h-5 w-5 fill-none stroke-[1.8] transition-colors ${active === id ? "stroke-cyan" : "stroke-fg/60"}`} strokeLinecap="round" strokeLinejoin="round">
            {ICONS[id]}
          </svg>
        </motion.a>
      ))}
      <span className="mx-1 h-6 w-px bg-line" />
      <motion.button whileTap={{ scale: 0.85 }} onClick={() => switchLang(lang)} className="h-12 w-11 font-mono text-[11px] font-semibold text-fg/80">
        {lang === "en" ? "UA" : "EN"}
      </motion.button>
      <motion.button whileTap={{ scale: 0.85 }} onClick={onPalette} className="grid h-12 w-11 place-items-center" aria-label="Menu">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-fg/80 stroke-[1.8]" strokeLinecap="round">
          <path d="M4 7h16M4 12h16M4 17h10" />
        </svg>
      </motion.button>
    </motion.nav>
  );
}

/* ---------- command palette (⌘K on desktop, a bottom sheet on phones) ---------- */
type Action = { id: string; label: string; hint?: string; run: () => void };

export function CommandPalette({ d, lang, open, setOpen }: { d: Dict; lang: Lang; open: boolean; setOpen: (v: boolean) => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const go = (id: string) => () => {
    setOpen(false);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 50);
  };
  const actions: Action[] = useMemo(
    () => [
      { id: "about", label: `${d.palette.goTo}: ${d.nav.about}`, hint: "#", run: go("about") },
      { id: "work", label: `${d.palette.goTo}: ${d.nav.work}`, hint: "#", run: go("work") },
      { id: "skills", label: `${d.palette.goTo}: ${d.nav.skills}`, hint: "#", run: go("skills") },
      { id: "contact", label: `${d.palette.goTo}: ${d.nav.contact}`, hint: "#", run: go("contact") },
      { id: "email", label: d.palette.actions.copyEmail, hint: "@", run: () => { navigator.clipboard?.writeText(LINKS.email); setOpen(false); } },
      { id: "cv", label: d.palette.actions.downloadCv, hint: "PDF", run: () => { window.open(LINKS.cv[lang], "_blank"); setOpen(false); } },
      { id: "li", label: d.palette.actions.openLinkedin, hint: "↗", run: () => window.open(LINKS.linkedin, "_blank") },
      { id: "tg", label: d.palette.actions.openTelegram, hint: "↗", run: () => window.open(LINKS.telegram, "_blank") },
      { id: "lang", label: d.palette.actions.switchLang, hint: lang === "en" ? "UA" : "EN", run: () => switchLang(lang) },
      { id: "src", label: d.palette.actions.source, hint: "↗", run: () => window.open(LINKS.source, "_blank") },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [d, lang],
  );
  const list = actions.filter((a) => a.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      if (window.matchMedia("(pointer: fine)").matches) setTimeout(() => input.current?.focus(), 30);
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 backdrop-blur-sm md:items-start md:pt-[18vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div
            role="dialog"
            aria-modal
            className="glass w-full max-w-xl overflow-hidden rounded-t-[28px] pb-[env(safe-area-inset-bottom)] md:rounded-3xl"
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => info.offset.y > 80 && setOpen(false)}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-white/20 md:hidden" />
            <input
              ref={input}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setSel(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") setSel((s) => Math.min(s + 1, list.length - 1));
                if (e.key === "ArrowUp") setSel((s) => Math.max(s - 1, 0));
                if (e.key === "Enter") list[sel]?.run();
              }}
              placeholder={d.palette.placeholder}
              className="w-full border-b border-line bg-transparent px-5 py-4 text-base outline-none placeholder:text-muted"
            />
            <ul className="max-h-[55vh] overflow-y-auto p-2">
              {list.map((a, i) => (
                <li key={a.id}>
                  <button
                    onMouseEnter={() => setSel(i)}
                    onClick={a.run}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-[15px] transition ${i === sel ? "bg-white/10 text-fg" : "text-fg/80"}`}
                  >
                    {a.label}
                    <span className="font-mono text-xs text-muted">{a.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="hidden border-t border-line px-5 py-2.5 font-mono text-[11px] text-muted md:block">↑↓ · Enter · Esc</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
