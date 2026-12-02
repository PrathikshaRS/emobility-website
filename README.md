# eMobility Solar LLP — Marketing Website

A single-page marketing website for **eMobility Solar LLP**, a rooftop-solar
and EV-charging solutions company based in Gwalior, Madhya Pradesh, India.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4**,
**shadcn/ui**, **framer-motion** and **Prisma** (SQLite).

> Tagline: *Leading Today, Tomorrow.*

---

## Table of contents

1. [Features](#features)
2. [Tech stack](#tech-stack)
3. [Prerequisites](#prerequisites)
4. [Quick start](#quick-start)
5. [Project structure](#project-structure)
6. [Available scripts](#available-scripts)
7. [Customizing the content](#customizing-the-content)
8. [Wiring up the contact form](#wiring-up-the-contact-form)
9. [Deployment](#deployment)
10. [Notes & placeholders](#notes--placeholders)

---

## Features

- **Single-page marketing site** with ten content sections, from hero to footer.
- **Sticky responsive header** with utility top-bar (hours + click-to-call),
  desktop nav, and a mobile slide-down menu.
- **Hero** with full-bleed rooftop-solar background image, dark-green gradient
  overlay, dual CTAs, and Residential / Commercial / Industrial tags.
- **Practical-solutions banner** highlighting the three core promises.
- **Three service cards** — Solar Panel Solutions, EV Charging Solutions,
  Professional Installation — with bullet points and hover lift.
- **"A brighter way to power tomorrow"** image-card trio (Rooftop Solar,
  EV Charging, Solar Landscapes).
- **Dark-green "Technology with a practical purpose"** section with the three
  engagement phases.
- **"Helping Gwalior move forward"** section with aerial imagery and stats.
- **Lime-green CTA banner** — "Let's plan your energy upgrade".
- **FAQ accordion** with four real solar / EV questions and detailed answers.
- **Footer** with brand, explore links, contact block and legal links.
- **Contact dialog** (modal) with a validated form and success state, triggered
  from the header, hero and CTA banner.
- **Smooth-scroll** anchor navigation between sections.
- **Subtle Framer Motion** reveal animations on cards and list items.
- **Mobile-first responsive design** tested at 390×844 and 1280×800.

---

## Tech stack

| Layer            | Choice                                              |
| ---------------- | --------------------------------------------------- |
| Framework        | Next.js 16 (App Router, Turbopack dev)              |
| Language         | TypeScript 5                                        |
| Styling          | Tailwind CSS 4 + `tw-animate-css`                   |
| UI components    | shadcn/ui (New York style) + lucide-react icons     |
| Animation        | framer-motion                                       |
| State (dialog)   | zustand                                             |
| Database         | Prisma ORM with SQLite                              |
| Package manager  | Bun (recommended) — npm / pnpm / yarn also work     |

---

## Prerequisites

- **Node.js 18.18+** (Next.js 16 requirement)
- **Bun** (recommended) — install from <https://bun.sh>
  - Alternatively: npm, pnpm or yarn
- **Git** (optional, only if you want to version-control)

---

## Quick start

```bash
# 1. Extract the archive
unzip emobility-solar-website.zip
cd emobility-solar-website

# 2. Copy the example env file (creates a local SQLite DB path)
cp .env.example .env

# 3. Install dependencies
bun install          # or: npm install / pnpm install / yarn

# 4. (Optional) Initialize the SQLite database + Prisma client
bun run db:push      # or: npm run db:push

# 5. Start the dev server
bun run dev          # or: npm run dev
```

The site is now running at **<http://localhost:3000>**.

> The marketing page itself does not require the database — it renders fully
> without running `db:push`. The Prisma schema is included so you can wire up
> the contact form (see [Wiring up the contact form](#wiring-up-the-contact-form)).

---

## Project structure

```
emobility-solar-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + metadata
│   │   ├── page.tsx            # The full single-page marketing site
│   │   └── globals.css         # Tailwind v4 theme + tokens
│   ├── components/
│   │   ├── site/
│   │   │   └── contact-dialog.tsx   # Contact form modal + success state
│   │   └── ui/                 # shadcn/ui components (button, dialog, …)
│   └── lib/
│       ├── contact-store.ts    # zustand store for the dialog open state
│       ├── db.ts               # Prisma client singleton
│       └── utils.ts            # shadcn cn() helper
├── prisma/
│   └── schema.prisma           # User + Post models (starter schema)
├── db/                         # SQLite DB file lands here on `db:push`
├── public/
│   ├── logo.svg
│   └── robots.txt
├── .env.example                # Copy this to .env
├── next.config.ts              # Next.js config + remote image patterns
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── components.json             # shadcn/ui config
├── eslint.config.mjs
├── package.json
└── README.md
```

---

## Available scripts

| Script            | What it does                                                  |
| ----------------- | ------------------------------------------------------------ |
| `bun run dev`     | Start the dev server on port 3000 (Turbopack)                |
| `bun run build`   | Production build (standalone output in `.next/standalone`)   |
| `bun run start`   | Run the production standalone server                         |
| `bun run lint`    | Run ESLint                                                   |
| `bun run db:push` | Push the Prisma schema to SQLite (creates the DB file)       |
| `bun run db:generate` | Regenerate the Prisma client                             |
| `bun run db:migrate` | Create and apply a Prisma migration                       |
| `bun run db:reset`   | Reset the database (destructive)                          |

---

## Customizing the content

Almost all copy lives in **`src/app/page.tsx`**, in clearly-labelled sections.
Look for the `Brand constants`, `SERVICES`, `BRIGHTER_CARDS`, `TECH_ITEMS`,
`FAQ_ITEMS` and `FOOTER_LINKS` arrays near the top of each section.

Common edits:

- **Phone number / hours**: edit `PHONE_DISPLAY`, `PHONE_HREF` and `HOURS` in
  the `Brand constants` block at the top of `page.tsx`.
- **Stats in "Helping Gwalior"**: edit the `stats` array in `HelpingGwalior()`.
- **FAQ content**: edit `FAQ_ITEMS`.
- **Service cards**: edit the `SERVICES` array.
- **Footer links**: edit `FOOTER_LINKS`.
- **Brand colours**: search-and-replace the hex values (`#0F2E1C`, `#1B4332`,
  `#B7E34D`, `#F8F6F1`) — or, for a deeper change, wire them into
  `src/app/globals.css` as CSS variables.

### Swapping images

Images are loaded from a remote CDN via `next/image`. To use your own:

1. Drop your image files into `public/` (e.g. `public/hero.jpg`).
2. Replace the `src="https://z-cdn.chatglm.cn/..."` URLs in `page.tsx` with
   local paths like `src="/hero.jpg"`.
3. You can then remove the `remotePatterns` block from `next.config.ts`.

---

## Wiring up the contact form

The contact dialog (in `src/components/site/contact-dialog.tsx`) currently
simulates submission with a `setTimeout` and shows a success state. To persist
leads:

1. Add a `Lead` model to `prisma/schema.prisma`:

   ```prisma
   model Lead {
     id        String   @id @default(cuid())
     name      String
     phone     String
     email     String?
     interest  String
     message   String?
     createdAt DateTime @default(now())
   }
   ```

2. Push the schema: `bun run db:push`.

3. Create `src/app/api/contact/route.ts`:

   ```ts
   import { NextRequest, NextResponse } from "next/server";
   import { db } from "@/lib/db";

   export async function POST(req: NextRequest) {
     const body = await req.json();
     const lead = await db.lead.create({ data: body });
     return NextResponse.json({ ok: true, id: lead.id });
   }
   ```

4. In `contact-dialog.tsx`, replace the `setTimeout` in `handleSubmit` with:

   ```ts
   const res = await fetch("/api/contact", {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify(form),
   });
   setStatus(res.ok ? "success" : "idle");
   ```

---

## Deployment

This is a standard Next.js 16 App Router project and deploys to any
Next.js-compatible host (Vercel, Netlify, a Node server, Docker, etc.).

- **Vercel**: import the repo, leave defaults, deploy. SQLite won't work on
  Vercel — switch Prisma's `provider` to PostgreSQL and update `DATABASE_URL`
  if you wire up the contact form.
- **Self-hosted**: `bun run build && bun run start`. The standalone output is
  in `.next/standalone/`.

---

## Notes & placeholders

- The stats in the "Helping Gwalior move forward" section (**500+ kW installed**,
  **120+ EV chargers deployed**, **8 yrs serving Gwalior**) are plausible
  placeholders — replace with your real figures.
- The contact email `hello@emobilitysolar.in` in the footer is a placeholder —
  update it to your real address.
- The starter Prisma schema ships with `User` and `Post` models (unused by the
  marketing page). Keep them or replace with `Lead` as described above.
- Hero and section images are loaded from `z-cdn.chatglm.cn` — these are
  publicly reachable CDN URLs, so the site renders correctly out of the box.
  Swap for your own photography when ready (see *Swapping images* above).

---

© eMobility Solar LLP. All rights reserved.
