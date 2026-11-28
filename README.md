# maks-nerd.github.io

Personal site of Maksym Kalishenko, web tech lead and senior full-stack engineer.

Live: https://maks-nerd.github.io

## What's inside

- **A time machine.** Scroll from 2015 to today. Every era is drawn the way the web looked back then: a Bootstrap 3 page with a jQuery carousel and a hit counter, a postcard from Budapest, Material cards with real ripples, a live sports dashboard, a shadcn-style SaaS screen. A year odometer follows along.
- **Live code.** The "Now" section is an editable source file. Change any value and the card re-renders; edits are counted, ⌘S "opens a PR".
- **Never out of date.** Years of experience and the copyright year are computed in the browser; a monthly CI run refreshes the build-time meta too.
- Palette: paper, ink and one signal orange, light and dark themes with a circular reveal.
- ⌘K command palette (a draggable bottom sheet on phones), thumb-friendly dock, EN and UA.
- Respects `prefers-reduced-motion`.

The first version (aurora background, compiling hero) is kept under the `v1` tag.

## Stack

Next.js (static export), React 19, TypeScript, Tailwind CSS 4, Motion, Lenis. Built with bun, deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Run locally

```bash
bun install
bun dev
```

Content for both languages lives in `src/content.ts`.
