# Tailoring & Alterations Studio "Basting" Starter — project rules

A one-page booking website for an independent tailoring and alterations studio, shipped as
**Selvedge Tailoring** (a fictional tailoring workroom in Boston's South End: alterations
for suits, trousers, coats and shirts, wedding and event fittings, made-to-measure and
repairs) for the owner to make their own. Its identity lives in `src/site.config.ts`;
`CUSTOMIZE.md` is the prompt that personalizes it. Built around
**@profitstudio/booking-engine** **2.0.1** (pinned; lock in `booking-engine.lock.json`).
The engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md` — the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` — the full contract. It wins on technical points.
- `DESIGN.md` — the visual system. `PHOTOS.md` — photo sources and licences.

## The Live Demo layer — leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace — edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser — the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`
  (never re-derive them from `startsAt` in the browser: browser and server time-zone data can disagree).
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received — we'll confirm your appointment shortly.", confirmed → "Your appointment is booked.").
  Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'` — never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What the engine does not do — never fake it

**One booking = one appointment (a fitting, a consultation or a repair assessment) + one
client, on one shared calendar (one fitting room).** A booking is never the alteration job:
its length is the time in the fitting room, and the work, its final price and the collection
date are agreed at the fitting. A new booking feature needs a new engine version — never
custom database code or browser-side logic in this project:

- quotes or prices computed from a garment, fabric or the work chosen; a separate "work
  from" price beside an appointment fee; add-ons, packages;
- deposits, payments, checkout, crediting a fee against later work;
- garment or order tracking, "ready for collection" notices, delivery, inventory;
- online measurements, photo uploads of the garment, body or health details;
- choosing a tailor, several fitting rooms or tailors' calendars;
- automatic second fittings or fitting sequences (a client books a *Follow-up Fitting* or
  *Collection & Try-on* themselves, or the studio adds it in the dashboard).

The booking notes field asks for a short note about the garment and the change wanted (and a
date to be ready for) and says no measurements are needed. Never ask for measurements,
health information or other sensitive details. Proposed engine work:
`docs/ENGINE-PROPOSAL-tailoring.md` in the Niche Pack workspace.

## Where things live

| What | Where |
|---|---|
| Engine instance (preview: name, `America/New_York`, placeholder contact) | `src/lib/engine.ts` |
| This site's preset (sample services, hours, policies; "clients"/"appointments") — also the dashboard's starter set | `src/lib/preset.ts` (`sitePreset`) |
| Kinds (from the name, then the description), price terms (work from · appointment fee · no charge), "For:" parsing, duration labels | `src/lib/services.ts` |
| What the owner can edit (texts, every section photo, the six frames of the work, the four step photos, what-we-work-on list, the three appointment facts, logo, brand colour, heading style) | `src/content/site.ts` (`defineSiteContent`) |
| Content store + brand → CSS variables (`--accent`, `data-headings`) | `src/lib/content.ts` |
| Design tokens — the ONLY file with raw colours, fonts, sizes, spacing | `src/styles/tokens.css` |
| Base / page / booking styles (tokens only) | `src/styles/base.css`, `site.css`, `booking.css` |
| Sections | `src/components/*.tsx` (Header, Hero, Services — fittings & prices, Gallery — the work `#work`, Experience — a fitting `#fitting`, Studio — the workroom `#workroom`, GoodToKnow, Visit, Footer; `SectionMark` the number · stitch · name label; `Emphasis` renders the owner's `*highlight*` in the thread colour); the section list for header, phone menu and footer is `src/lib/nav.ts` |
| Booking sheet (a modal `<dialog>` at `#book`; Back/Esc/✕ close it) + the `#book` band | `src/App.tsx` (open/close + history), `src/components/booking/BookingSheet.tsx`, `BookingSection.tsx`, `src/lib/dialog.ts` |
| Booking flow | `src/components/booking/` (BookingFlow = state + engine calls, root `#book-flow`; DayPicker, TimePicker, DetailsForm, CodeStep, Summary, Done) |
| "Open now" + hours changes (from `getOpeningTimes`, fallback to weekly hours) | `src/lib/useOpening.ts`, `src/lib/hours.ts` |
| Photo variant map | `public/photos/`, `src/content/photoVariants.ts` (generated) |
| Content baked into `index.html` at build | `vite.config.ts` (`publishedSiteContent`) |

## Rules for future changes

- **The business name goes in whole.** Never shorten it, cut it with an ellipsis or make it tiny to fit: up to 40 characters have their own setting. `src/lib/nameFit.ts` marks a longer name on `<html data-name="medium|long">`, and the end of `src/styles/site.css` sets it, header and footer. If you change the header, look at it with a long name at 320, 390, 768 and 1280 px.
- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved
  `src`/`alt`. Never rename or reuse a field id on a live site — add a new id. Services, prices, durations,
  hours, the address, phone and email are NOT content: they come from the engine. The engine does not allow
  default images inside list fields — that is why each frame of the work (`gallery.photo1…6`) and each step's
  photo (`experience.step1Photo…4`) is its own image field.
- `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Every Book button** calls `startBooking()` (App): it opens the sheet, or — while online booking is off,
  unconfigured or failing — leads to the `#book` section and its contact details. Keep it that way for any
  new button. A service row's Book passes that service's engine id — never a hard-coded id.
- **Kinds:** the engine has no categories, and service ids are database UUIDs unknown at build
  time, so `kindOf()` reads the NAME (then the description) against `RULES` (first match wins:
  follow-up/collection → made-to-measure → weddings & occasions → repairs → alterations; no
  match → "More appointments"). A new kind or keyword goes in `RULES` (and a note field in
  `site.ts`); keep `concepts/tailoring-studio-basting/kinds.test.mjs` (Niche Pack workspace)
  passing. Never hard-code a service, duration, price or id on the page.
- **For:** what a service is for is the part of its description after "For:" (or "Suits:"),
  split at "·" (`splitDescription`). Never add a separate, hard-coded list.
- **Durations:** always labelled as the FITTING ("Fitting 40 min"). Never write that work is
  done, ready or finished within an appointment's length, and never promise a completion
  date before the garment is seen.
- **Prices:** show the engine's price through `priceTerms()`: `priceFrom` → "Work from" (the
  starting price of the work; the fitting is free); a fixed price above 0 → "Appointment fee"
  (the description says what the fee covers); 0 → "No charge"; none → "Quoted at the fitting".
  Never present a starting price as a quote, and never invent a deposit or a fee credited
  against later work.
- **Default photos:** add your own variants to `public/photos/` (the original downloads and their script are
  not part of this starter), keep the default `src` in `site.ts` equal to a key in `photoVariants.ts`, record
  the source in `PHOTOS.md`. If the first-screen default changes, update both `<link rel="preload">` in
  `index.html` (desktop and phone; `imagesizes` must match `HERO_SIZES` / `PHONE_CROP` in
  `src/components/Hero.tsx`) and `DEFAULT_HERO` there — the square phone crop is shown only for the default photo.
- **Sample photos:** every section photo carries a "Sample" label until the owner replaces that field
  (`ownerFields`); The work says the photographs are another tailor's workroom, and in preview and the Live
  Demo the workroom section says the rooms, tailor and clients are stock. Never present a stock photo as the
  studio's own space, tailor, client or work; never name a photographed person; never pair photos of
  different garments as a before-and-after; never invent a tailor's name, years of experience,
  qualifications, awards, reviews or testimonials.
- **Policies:** Good to know shows a "Sample policies" label until the owner edits `faq.items`.
- **Service photos** are the owner's (`service.image`, dashboard → Services; shown as a small thumb in the
  row). Never add stock pictures for single services.
- **Copy:** plain, precise, practical; "clients", "fittings", "the garment". Honest about limits ("if a
  garment can't be altered well, we say so"); no guaranteed outcomes or turnaround, no scarcity pressure,
  no "best in town", no luxury clichés.
- **Style:** plain CSS with the tokens; no UI kit. Keep 44 px tap targets, visible focus, the
  `prefers-reduced-motion` path, and every text/background pair at 4.5:1 (see DESIGN.md). The brand colour is
  owner-editable: on it text is `--on-accent`; on navy use `--accent-glow`. Photographs are cut square.
- **Composition:** editorial and left-aligned (DESIGN.md → Layout). New sections open with `.section-head`
  (SectionMark + h2 + intro). The basting stitch (`.stitch`, dashed, in the thread colour, marking where
  something changes) stays the one ornament — no sewing icons or clip-art.
- The public site stays one page (sections + in-page booking flow); no client-side path routes.

## Commands

```bash
npm run dev                              # http://localhost:5181 (preview mode without a backend)
npm run build                            # tsc -b && vite build (multi-page: / and /admin/)
npm run lint                             # oxlint (supabase/functions is ignored)
npm run dev:demo                         # the Live Demo: in-browser engine + dashboard, nothing sent
npm run build:demo                       # the public Live Demo build — never the production site
npx booking-engine doctor                # project check
npx booking-engine doctor --dist dist    # after a build: scans the output for secrets
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11 — only with the owner's go-ahead.
