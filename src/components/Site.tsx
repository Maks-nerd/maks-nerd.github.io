"use client";

import Lenis from "lenis";
import { useEffect, useState } from "react";
import { DICT, LINKS, type Lang } from "@/content";
import { CommandPalette, Header, MobileDock, ProgressBar } from "./Chrome";
import Cursor from "./Cursor";
import Eras from "./Eras";
import Intro from "./Intro";
import NowEditor from "./NowEditor";
import { AiTerminal, Contact, Highlights, Skills } from "./Sections";
import { useThisYear } from "./useYears";
import YearHud from "./YearHud";

export default function Site({ lang }: { lang: Lang }) {
  const d = DICT[lang];
  const [palette, setPalette] = useState(false);
  const year = useThisYear();

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);

  // Smooth inertial scroll for mouse wheels. Touch keeps native scrolling, which phones do best.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    console.log(
      "%cHey, fellow developer 👋%c\nEvery era on this page is plain React + CSS. Press ⌘K (or Ctrl+K) anywhere.\nSource: " + LINKS.source,
      "font-size:16px;font-weight:700;color:#ff4f00",
      "color:#8a8478",
    );
  }, []);

  return (
    <>
      <Cursor />
      <ProgressBar />
      <Header d={d} lang={lang} onPalette={() => setPalette(true)} />
      <YearHud label={d.hud.label} nowYear={year} />
      <main>
        <Intro d={d} lang={lang} />
        <Eras d={d} />
        <NowEditor d={d} />
        <Highlights d={d} />
        <Skills d={d} />
        <AiTerminal d={d} />
        <Contact d={d} lang={lang} />
      </main>
      <footer className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-line px-5 pb-32 pt-8 text-xs text-muted md:flex-row md:justify-between md:px-10 md:pb-10">
        <span>
          © {year} Maksym Kalishenko · {d.footer.built}
        </span>
        <a href={LINKS.source} target="_blank" rel="noreferrer" className="hover:text-fg">
          {d.footer.source} ↗
        </a>
      </footer>
      <MobileDock lang={lang} onPalette={() => setPalette(true)} />
      <CommandPalette d={d} lang={lang} open={palette} setOpen={setPalette} />
    </>
  );
}
