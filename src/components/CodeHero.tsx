"use client";

import { motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import type { Dict, Lang } from "@/content";
import { LINKS } from "@/content";
import Magnetic from "./Magnetic";

type Tok = [string, string?];
// Hand-tokenised so the highlighting is exact and nothing is shipped for a parser.
const K = "text-[#ff7ab2]";
const P = "text-[#7cc4ff]";
const S = "text-[#a5f3a0]";
const N = "text-[#ffc66d]";
const C = "text-[#8b8b99]";
const CODE: Tok[][] = [
  [["const ", K], ["engineer", P], [" = {"]],
  [["  name", P], [": "], ['"Maksym Kalishenko"', S], [","]],
  [["  role", P], [": "], ['"Web Tech Lead"', S], [","]],
  [["  level", P], [": "], ['"Senior Full-Stack"', S], [","]],
  [["  years", P], [": "], ["9", N], [","]],
  [["  stack", P], [": ["], ['"React"', S], [", "], ['"Next.js"', S], [","]],
  [["          "], ['"TypeScript"', S], [", "], ['"Node"', S], [", "], ['"Go"', S], ["],"]],
  [["  ai", P], [": "], ['"Claude Code"', S], [", "], ["// daily", C]],
  [["};"]],
  [[""]],
  [["render", P], ["(<"], ["Engineer", K], [" {...engineer} />);"]],
];

export default function CodeHero({ d, lang }: { d: Dict; lang: Lang }) {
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

  // gentle 3D tilt following the mouse
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 18 });
  const sry = useSpring(ry, { stiffness: 120, damping: 18 });

  return (
    <section ref={ref} id="top" className="relative h-[240vh] md:h-[260vh]">
      <div className="sticky top-0 flex h-dvh flex-col items-center justify-center px-4 [perspective:1400px]">
        <motion.p
          className="mb-4 mt-6 font-mono text-xs text-muted md:mt-14 md:text-sm"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          ~/maksym <span className="text-cyan">$</span> npm run build<span className="caret">▍</span>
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
          <div className="glass relative h-[min(560px,calc(100dvh-200px))] min-h-[500px] overflow-hidden rounded-3xl shadow-[0_30px_120px_-20px_rgba(139,108,255,0.35)] md:h-[480px] md:min-h-0">
            {/* window chrome */}
            <div className="absolute inset-x-0 top-0 z-20 flex h-10 items-center gap-2 border-b border-line px-4">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 hidden font-mono text-xs text-muted sm:inline">{done ? "localhost:3000" : "engineer.tsx"}</span>
              <motion.span
                className="ml-auto whitespace-nowrap rounded-full bg-cyan/15 px-2 py-0.5 font-mono text-[10px] text-cyan"
                animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.8 }}
              >
                ✓ {d.hero.compiled}
              </motion.span>
            </div>

            {/* CODE layer */}
            <motion.pre
              className="absolute inset-0 overflow-hidden px-5 pt-16 font-mono text-[12.5px] leading-[1.85] md:px-8 md:text-[15px]"
              style={{ clipPath: codeClip }}
              aria-hidden
            >
              {CODE.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + i * 0.07, duration: 0.4 }}
                  className="whitespace-pre"
                >
                  <span className="mr-4 inline-block w-4 select-none text-right text-white/20">{i + 1}</span>
                  {line.map(([t, c], j) => (
                    <span key={j} className={c}>
                      {t}
                    </span>
                  ))}
                </motion.div>
              ))}
            </motion.pre>

            {/* RENDERED UI layer */}
            <motion.div className="absolute inset-0 flex flex-col justify-center px-5 pb-4 pt-12 md:px-10 md:pt-10" style={{ clipPath: uiClip }}>
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-violet to-cyan font-mono text-base font-bold text-bg md:h-12 md:w-12 md:text-lg">MK</div>
                <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">Kyiv · UTC+2</span>
              </div>
              <h1 className="grad-text mt-4 text-[38px] font-bold leading-[1.02] tracking-tight md:mt-5 md:text-6xl">Maksym Kalishenko</h1>
              <p className="mt-3 text-sm text-fg/80 md:text-base">{d.hero.role}</p>
              <p className="mt-2 text-[13px] text-muted md:text-sm">{d.hero.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5 md:mt-5 md:gap-2">
                {["React", "Next.js", "TypeScript", "Node.js", "Go", "Claude Code"].map((s) => (
                  <span key={s} className="rounded-full border border-line bg-white/[0.04] px-3 py-1 text-xs">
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
                  <b className="text-2xl text-fg">9+</b> {d.hero.years}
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
          {d.hero.hint}
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            ↓
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
