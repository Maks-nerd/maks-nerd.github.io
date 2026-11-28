"use client";

import Lenis from "lenis";
import { useEffect, useState } from "react";
import { DICT, LINKS, type Lang } from "@/content";
import { CommandPalette, Header, MobileDock, ProgressBar } from "./Chrome";
import CodeHero from "./CodeHero";
import Cursor from "./Cursor";
import { About, AiTerminal, Contact, Highlights, Skills, Work } from "./Sections";
import ShaderBg from "./ShaderBg";
import { useThisYear } from "./useYears";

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
      "%cHey, fellow developer 👋%c\nPress ⌘K (or Ctrl+K) anywhere.\nSource: " + LINKS.source,
      "font-size:16px;font-weight:700;color:#2ee6d6",
      "color:#8b8b99",
    );
  }, []);

  return (
    <>
      <ShaderBg />
      <Cursor />
      <ProgressBar />
      <Header d={d} lang={lang} onPalette={() => setPalette(true)} />
      <main>
        <CodeHero d={d} lang={lang} />
        <About d={d} />
        <Work d={d} />
        <Highlights d={d} />
        <Skills d={d} />
        <AiTerminal d={d} />
        <Contact d={d} lang={lang} />
      </main>
      <footer className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-line px-5 pb-32 pt-8 text-xs text-muted md:flex-row md:justify-between md:pb-10">
        <span>© {year} Maksym Kalishenko · {d.footer.built}</span>
        <a href={LINKS.source} target="_blank" rel="noreferrer" className="hover:text-fg">
          {d.footer.source} ↗
        </a>
      </footer>
      <MobileDock lang={lang} onPalette={() => setPalette(true)} />
      <CommandPalette d={d} lang={lang} open={palette} setOpen={setPalette} />
    </>
  );
}
