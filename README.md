# maks-nerd.github.io

Personal site of Maksym Kalishenko, web tech lead and senior full-stack engineer.

Live: https://maks-nerd.github.io

## What's inside

- **Hero that compiles itself.** Every value in the hero's source code is editable. Change the name, years or stack, then scroll: a scanline compiles your version into the rendered UI.
- **Never out of date.** Years of experience and the copyright year are computed in the browser; a monthly CI run refreshes the build-time meta too.
- WebGL aurora background written as a single fragment shader, rendered at half resolution so phones stay cool.
- Word-by-word scroll reveal, counters, magnetic buttons, custom cursor, spotlight cards, marquees.
- ⌘K command palette that becomes a draggable bottom sheet on phones, plus a thumb-friendly dock.
- English and Ukrainian, static pages for both (`/en/`, `/uk/`).
- Respects `prefers-reduced-motion`.

## Stack

Next.js (static export), React 19, TypeScript, Tailwind CSS 4, Motion, Lenis. Built with bun, deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Run locally

```bash
bun install
bun dev
```

Content for both languages lives in `src/content.ts`.

An alternative design (a time machine through ten years of the web, palette "paper and ink") lives in the private repo `Maks-nerd/portfolio-v1` and under the `v2` tag here.
