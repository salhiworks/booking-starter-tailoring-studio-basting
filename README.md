# Tailoring & Alterations Studio Booking Website — "Basting" Starter

A finished, premium booking website for an independent tailoring and alterations studio,
ready to make your own with Claude Code and publish on Hostinger. It ships as **Selvedge
Tailoring**, a fictional tailoring workroom in Boston's South End that alters suits,
trousers, coats and shirts, fits wedding and event suits, takes made-to-measure
consultations and assesses repairs:

- a one-page studio website — a first screen with a fitting in progress (a side seam pinned
  on the client), a light serif headline, one Book button, a link to the fittings and prices,
  today's hours and a short list of what the studio works on; **fittings & prices** that say
  plainly what an appointment is — the time shown is the *fitting*, "work from" is a starting
  price for the *work*, a collection date is given at the fitting — grouped as Alterations,
  Weddings & occasions, Made to measure, Repairs, and Second fittings & collection; the work
  up close in six frames; how a fitting works in four photographed steps, with what a
  booking covers; the fitting room and the workroom; *Good to know* (sample policies,
  labelled); directions — from 320 px phones up, with booking in a sheet over the page;
- online booking — one fitting per booking, a day and time, contact details and an optional
  note about the garment ("trousers to shorten, a jacket to take in"), and an emailed 6-digit
  code; the studio confirms each request, and confirms the work, its price and a collection
  date at the fitting;
- the owner dashboard at `/admin/` — requests to confirm, services and prices, opening hours
  and closures, email health, and the website's own text, photos, brand colour and heading
  style.

The look — *Basting*: a tailor's fitting room in daylight. Chalk-white pages, calico bands,
worsted-charcoal type, the navy of the fitting room's curtains, and one thread colour
(madder by default) for everything you can press — and for the **basting stitch**, the
loose dashed thread a tailor runs where a garment will change, the design's one ornament.
Spectral headlines over Hanken Grotesk; square-cut photographs.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine)
**2.0.0** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then manage it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser — nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in
[`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your studio. Claude edits a short list of
files (name, city, words, colours) — the booking system, the dashboard and the layout stay
as they are, so it is quick and cheap.

Services, prices, opening hours and contact details are **not** code: you set them in the
dashboard once the booking backend is connected. **Your own photographs** — the first
screen, the six frames of your work, the four steps of a fitting and the two rooms — go in
the dashboard → Website; each sample photo stays labelled "Sample" until you replace it.
Tailors' names and qualifications are yours to add: the starter invents none.

**A booking is a fitting, not the job.** The booking engine books appointments on one shared
calendar, so a service's length is the time in the fitting room — never the time the
alteration takes. The work, its final price and the collection date are agreed at the
fitting. **Prices have three honest shapes:** a *starting price* is shown as "work from"
(what the most common work at that fitting starts at — the fitting itself is free), a
*fixed price* is shown as the appointment's fee (the made-to-measure consultation), and *0*
is shown as "No charge" (second fittings and collection). Quotes, deposits, payments, photo
uploads, measurements, order tracking, collection reminders, choosing a tailor and automatic
second fittings are not part of the engine (see *What the engine does not do* in `CLAUDE.md`).

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells
you exactly what is left for you to do (your dashboard login and the two email secrets).
Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*,
Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in
Hostinger — the Resend key lives only in Supabase's Edge Function secrets.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App**
from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and photos |
| `src/styles/tokens.css` | The design's colours, type and spacing (one file); `DESIGN.md` explains the system |
| `src/components/` | The website (`Hero`, `Services`, `Gallery` — the work, `Experience` — a fitting, `Studio` — the workroom, `GoodToKnow`, `Visit`…) and its booking flow (`src/components/booking/`) |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `src/lib/services.ts` | How services find their kind (by the words in their names), what their price means (work from · appointment fee · no charge) and what they are for (from "For:" in the description) |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data — used only by `dev:demo` / `build:demo`; a normal build contains none of it |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `ASSETS.md` | The Pexels photos (Pexels License), credited file by file |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists — http://localhost:5181
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed — see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi).
Photographs and other third-party assets keep their own terms, listed file by file in
[`ASSETS.md`](ASSETS.md).
