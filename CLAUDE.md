# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

This repo contains two independent implementations of Cole Russell's engineering portfolio:

- **Root (`index.html`, `about.html`, `contact.html`, `projects/`, `css/`, `js/`)** — the original static site. Plain HTML/CSS/JS, no build step. Serve with `python3 -m http.server 4321` (configured in `.claude/launch.json`).
- **`v2/`** — the newer Next.js site (App Router, TypeScript, Tailwind CSS v4). This is where active development happens. See `v2/README.md` for full editing/deployment docs.

## Commands (v2)

```bash
cd v2
npm install
npm run dev           # dev server on :3000
npm run build         # production build + type check (use as the pre-commit check)
npm run placeholders  # regenerate labeled placeholder SVGs in public/images/
```

There is no test suite; `npm run build` (which runs TypeScript checking and static generation of every route) is the verification step.

## v2 architecture

**Content and presentation are strictly separated.** All copy, project data, timeline entries, skills, and contact links live in `src/content/*.ts` (`site.ts`, `projects.ts`, `story.ts`, `philosophy.ts`, `skills.ts`), typed by `src/content/types.ts`. Components in `src/components/` only render what content files provide — edit content there, not in components.

**Case studies are data-driven.** `/work/[slug]` pages are generated via `generateStaticParams` from the `projects` array. Each project's story is an ordered list of `CaseBlock`s (`text`, `image`, `imagePair`, `pull`), so adding a project means adding one entry to `projects.ts` — no new page files.

**Design system lives in `src/app/globals.css`** as Tailwind v4 `@theme` tokens (bone/ink/clay/sea/olive palette) plus editorial primitives (`.eyebrow`, `.frame-*`, `.hand-note`, `.rule`, `.link-quiet`). Fonts (Fraunces / Karla / Caveat) load via `next/font` in `layout.tsx`.

**Scroll-reveal pattern:** `Reveal.tsx` toggles `.is-visible` via IntersectionObserver. The hidden initial state is scoped to `html.js` (class set by an inline script in `layout.tsx`) so content is never invisible without JavaScript; `prefers-reduced-motion` disables the transitions in CSS.

**Gotcha:** the mobile menu is `position: fixed` inside the sticky header — keep `backdrop-blur` off the `<header>` element itself (it's on the inner bar), because a `backdrop-filter` ancestor becomes the containing block for fixed descendants and breaks the full-screen overlay.

## Conventions

- Every image reference in content files carries a `replaceWith` note describing the real photo that should replace the placeholder SVG; preserve these when editing.
- The writing voice is first-person, direct, and deliberately honest about scope (led vs. contributed vs. exposure). Avoid corporate buzzwords; match the existing tone when editing copy.
- Visual direction is warm/editorial ("ceramic artist's portfolio"): no neon, gradients, glassmorphism, skill bars, or tech-startup styling.
- Vercel deployment uses `v2` as the project Root Directory.
