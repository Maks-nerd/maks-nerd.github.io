# maks-nerd.github.io

Personal site of Maksym Kalishenko, web tech lead and senior full-stack engineer.

Live: https://maks-nerd.github.io

## What's inside

- **Hero that compiles itself.** Scroll and a scanline turns the source code of the page into the rendered UI.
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
