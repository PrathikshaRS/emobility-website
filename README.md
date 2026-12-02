# eMobility System Lab — Website

Official multi-page website for **eMobility System Lab**, a solar energy and EV charging solutions provider based in Gwalior, Madhya Pradesh, India.

> *Smart Energy. Smarter Mobility.*

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript 5 & React 19
- **Styling:** Tailwind CSS 4 + custom brand stylesheet (`src/app/reference.css`)
- **Fonts:** `Manrope` & `DM Sans` (`next/font/google`)
- **Database:** PostgreSQL via Prisma ORM (`@prisma/client`)
- **Runtime / Package Manager:** Bun (Node.js `>=20`)

---

## Pages & Routes

All 12 pages work on both clean Next.js paths and `.html` URLs (via `rewrites` in `next.config.ts`):

| Page | Routes |
| :--- | :--- |
| Home | `/` |
| Solar Solutions | `/solar-solutions`, `/solar-solutions.html` |
| EV Charger Solutions | `/ev-charger-solutions`, `/ev-charger-solutions.html` |
| Installation Services | `/installation-services`, `/installation-services.html` |
| Site Visit Booking | `/tools`, `/tools.html` |
| Careers | `/careers`, `/careers.html` |
| About Us | `/about`, `/about.html` |
| Partner With Us | `/partners`, `/partners.html` |
| Contact Us | `/contact`, `/contact.html` |
| Our Projects | `/projects`, `/projects.html` |
| Privacy Policy | `/privacy`, `/privacy.html` |
| Terms & Conditions | `/terms`, `/terms.html` |

---

## API Endpoints & Database Models

Submissions are validated server-side (`src/lib/form-validation.ts`), rate-limited (`src/lib/rate-limit.ts`), protected with a honeypot field, and stored in PostgreSQL (`prisma/schema.prisma`):

- `POST /api/enquiries` → `Enquiry` (Contact Us & Partner With Us forms)
- `POST /api/site-visits` → `SiteVisitBooking` (Site Visit Booking form)
- `POST /api/careers` → `CareerApplication` (Careers application form)
- `GET /api/health` → Checks PostgreSQL connectivity (`{ ok: true, db: "connected" }`)

---

## Environment Variables

Copy `.env.example` to `.env` (and `.env.local` if needed) and set:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require"
DIRECT_URL="postgresql://USER:PASSWORD@DIRECT_HOST/DATABASE?sslmode=require"
NEXT_PUBLIC_WHATSAPP_NUMBER="918882537368"
```

---

## Local Development

```powershell
# 1. Install dependencies
bun install

# 2. Apply Prisma migrations & generate client
bun run db:migrate
bun run db:generate

# 3. Start the dev server
bun run dev
```

Open **http://localhost:3000**.

---

## Available Scripts

| Script | Description |
| :--- | :--- |
| `bun run dev` | Start development server on port 3000 |
| `bun run build` | Generate Prisma Client and build for production |
| `bun run start` | Start production server on port 3000 |
| `bun run lint` | Run ESLint |
| `bun run db:generate` | Generate Prisma Client |
| `bun run db:migrate` | Create and apply Prisma migrations locally |
| `bun run db:deploy` | Apply pending migrations in production |
| `bun run db:push` | Push schema directly without migration history |

---

## Deployment (Vercel)

1. Push the repository (including `prisma/migrations/`) to GitHub.
2. Import the repository in Vercel.
3. Add `DATABASE_URL` (and `DIRECT_URL` if used) plus `NEXT_PUBLIC_WHATSAPP_NUMBER` (`918882537368`) in **Vercel → Settings → Environment Variables**.
4. Deploy (`bun run build` runs `prisma generate && next build`).

---

© 2026 eMobility System Lab. All rights reserved.