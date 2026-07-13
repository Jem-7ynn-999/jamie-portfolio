# Jamie Lynn Digital — Portfolio Site

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion. Single-page, fully static, built for Netlify.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Netlify

1. Push this folder to a GitHub repo.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Build settings are already set in `netlify.toml` (build command `npm run build`, publish `.next`, `@netlify/plugin-nextjs` plugin). Netlify will auto-detect Next.js too — you shouldn't need to touch anything.
4. Deploy. That's it.

Alternatively, drag-and-drop deploy: run `npm run build` locally, then drag the project folder into Netlify's deploy UI (the plugin handles the rest as long as `netlify.toml` is present).

## What's real content vs. placeholder

**Real, from your documents:**
- Resume — all roles, skills, tools (`data/experience.ts`, `data/journey.ts`)
- Insurance Brokerage / Advantage Insurance Solutions case study — full numbers from the PDF case study (`data/portfolio.ts`)
- Joe's Home Stays — from your 2026 strategy doc and blog distribution strategy
- Verblio Professional Services — from your VPS workload doc (contractor names, client names, and specific account names were generalized rather than published publicly)
- The Letters of Grace — from the LOG comprehensive marketing & search strategy doc
- Your actual resume PDF is embedded at `/public/resume/jamie-a-lynn-resume.pdf`

**Still placeholder — flagged with an "isPlaceholder" badge on the live site:**
- Bean There and Super Lola project case studies (no source docs were available)
- Certifications section is empty — add entries to `data/certifications.ts`
- Headshot at `/public/images/headshot-placeholder.jpg` — swap in your real photo (same filename, or update `data/profile.ts`)
- Tech stack marquee currently renders text pills, not logos — drop SVGs into `/public/logos/` and swap the `MarqueeRow` component to render `<Image>` if you want real brand marks

## Font note

The brief's "Daydream" font is a paid, laid-back cursive script (not on Google Fonts), so it's mapped to **Sacramento** — a free Google Font with a similarly relaxed, monoline script feel. It's wired in as `.font-accent` / `--font-daydream` and currently used only for the brand wordmark in the nav and footer, matching the brief's "use only for branding accents" rule. If you later buy the real Daydream font file, drop it in `/public/fonts/` and load it with `next/font/local` in `app/layout.tsx` — everything using `.font-accent` will pick it up automatically.

## Architecture

Every piece of visible content lives in `/data/*.ts` — nothing is hardcoded in components. To edit copy, stats, or add a new project, role, tool, or certification, edit the relevant data file only.

```
app/            routes, layout, metadata, sitemap, robots
components/
  layout/       Navigation, ScrollProgress, Footer
  sections/     one file per homepage section
  ui/           Button, Card, Badge, Section, Accordion, etc.
  techstack/    marquee row
data/           all real content
hooks/          useActiveSection (nav highlight), useReducedMotion
types/          shared TypeScript interfaces
```

## Verified before delivery

- `npm run build` — clean static build, ~157 kB first load JS
- `tsc --noEmit` — no type errors
- `next lint` — no warnings
