# Cole Russell — Portfolio

A quiet, editorial portfolio site: warm paper tones, serif headlines, large imagery, and case studies that read as stories. Built with Next.js (App Router), TypeScript, and Tailwind CSS v4.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also your pre-deploy check)
```

Requires Node 18.18+ (Node 22 recommended).

## Where everything lives

All words and data live in `src/content/` — the components just render them. **You should rarely need to touch a component to update the site.**

| File | What it controls |
| --- | --- |
| `src/content/site.ts` | Name, email, LinkedIn, résumé path, hero headline, intro, contact copy, nav |
| `src/content/projects.ts` | All six projects and their full case studies |
| `src/content/story.ts` | Experience timeline chapters + personal themes |
| `src/content/philosophy.ts` | Engineering principles |
| `src/content/skills.ts` | Skill groups |

Pages: `src/app/` — home (`page.tsx`), `work/` (index + `[slug]` case-study template), `story/`, `experience/`, `about/`, `contact/`.

Design tokens (colors, fonts, textures, motion) are all in `src/app/globals.css` under `@theme`.

## Replacing the placeholder images

Every image on the site is currently a labeled SVG placeholder in `public/images/`. Each one tells you what to put there, and every image reference in the content files has a `replaceWith` note with the same instructions.

To swap one in:

1. Drop your photo/screenshot into `public/images/`, e.g. `taurus-engine-room.jpg`. Match the suggested aspect ratio (wide = 16:9, standard = 4:3, tall = 4:5) — the frame will crop with `object-cover` if you don't.
2. Update the `src` in the relevant content file, e.g. in `src/content/projects.ts`: `src: "/images/taurus-engine-room.jpg"`.
3. Write a real `alt` text and (optionally) a `caption`.

Keep files reasonably sized (≤ ~500 KB after export); `next/image` handles the responsive resizing from there. Regenerate the placeholders anytime with `npm run placeholders`.

The résumé lives at `public/resume/Resume_Cole_Russell.pdf` — replace the file, or change `resumeUrl` in `site.ts`.

## Adding a project

1. Add an entry to the `projects` array in `src/content/projects.ts` (copy an existing one — the `Project` type in `src/content/types.ts` documents every field).
2. Give it a unique `slug` and the next `index` ("07").
3. Set `featured: true` if it should appear on the homepage (the first three featured projects show there).
4. Build the story with `blocks`: `text` (with optional `heading` and handwritten `note`), `image`, `imagePair`, and `pull` (pull quote). Finish with `learned` and `improve`.

The case-study page at `/work/<slug>` is generated automatically.

## The contact form

The form composes an email in the visitor's own mail client (no backend). For silent delivery, swap the `onSubmit` in `src/components/ContactForm.tsx` for a service like Formspree: point the form's `action` at your endpoint and remove the `mailto` handler.

## Deploying to Vercel

This app lives in the `v2/` subdirectory of the repository:

1. Import the repo at vercel.com/new.
2. Set **Root Directory** to `v2`. Framework preset: Next.js. No other settings needed.
3. After the first deploy, set your real domain in `src/content/site.ts` (`url`) so Open Graph metadata resolves correctly.

## Before you ship

- [ ] Replace placeholder images with real photography, CAD screenshots, and drawings
- [ ] Confirm the LinkedIn URL in `src/content/site.ts`
- [ ] Set `url` in `src/content/site.ts` to the deployed domain
- [ ] Read every case study once out loud — the copy is written in your voice, but it should *be* your voice; edit freely in the content files
