# Basting — the design

## The business

**Selvedge Tailoring** (fictional) is a two-room tailoring workroom on Washington Street in
Boston's South End: a fitting room at the front, a workroom with a cutting table, irons and
machines behind it. It is not a shop and not a dry cleaner's counter. Its specialization is
**tailored clothing that already exists** — suits, jackets, trousers, coats and shirts —
made to fit, plus the two things that grow naturally out of that work: wedding and event
suits (fitted to a date) and made-to-measure for clients who want a garment cut for them.
Repairs are assessed, not promised. Selvedge is the self-finished edge of a woven cloth —
the part that doesn't fray. The name is the brand promise: work that holds.

**Who it is for.** People who own a good suit that doesn't quite fit, who need trousers
hemmed to the shoes they'll wear, who are getting married in six weeks, or whose coat
lining has gone. They want to know, quickly: *Can you handle my garment? Can I trust you
with it? What does a fitting involve? What will it cost? When will it be ready? How do I
book?* — and they are wary of being quoted one price and charged another.

## What the design has to do

1. **Say "tailor" in one look.** The first screen is a fitting in progress — a tailor with a
   tape round his neck pinning the side seam of a checked jacket someone is wearing. Not a
   rail of finished clothes: this is a service, not a store.
2. **Make the work feel valuable.** Close-ups that show what a tailor knows — a lapel's
   hand-padded canvas, pins on a client, cutting along a chalk line, matched checks.
3. **Be honest about time and price.** The single most important business distinction:
   **the appointment is the fitting, not the work.** Every length on the page is labelled
   *Fitting*; prices are labelled *Work from* (a starting price), *Appointment fee* or *No
   charge*. Three plain facts sit above the list; a note about prices sits below it; the
   fitting section ends with *What a booking covers*.
4. **Explain the process without a corporate diagram.** Four photographed steps on one
   line: talk it through → pinned on you → the work, price and date agreed → try-on at
   collection.

## The idea: the basting stitch

At a fitting a tailor pins and chalks the garment, then runs a loose line of **basting
stitches** — long, temporary, dashed — where it will change. That dashed thread is the
design's **one ornament**, always in the thread colour (the owner's brand colour), always
meaning "this is where something changes":

- two stitches open every small label (eyebrow) and three sit between a section's number and
  name;
- a vertical run down the left edge of the first photo;
- the line through the four numbered steps of a fitting (across on desktop, down on phones);
- a vertical run beside the note about prices; a run along the top of the booking band;
- a run along the foot of the booking sheet's navy header.

Nothing else is decorative: no sewing-machine icons, no scissors clip-art, no tape-measure
borders, no gold.

## Colour

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f6f5f1` | chalk white — the fitting room's walls; the page |
| `--oat` | `#ece9e1` | calico (the toile a tailor fits in) — The work, the booking band, the booking summary |
| `--ink` | `#1b1d21` | worsted charcoal — headlines and figures (16:1) |
| `--ink-soft` / `--muted` | `#32353b` / `#5a5750` | body / small print (≥ 5.9:1 on calico) |
| `--forest` | `#17202c` | curtain navy (the linen curtains in the photographs) — the workroom band, the sheet header, the footer |
| `--accent` | `#8e2f25` | **madder thread** — owner-editable; buttons, highlights, the stitch (white on it 8.1:1) |
| `--accent-glow` | mix of accent + `#ffe2da` | the thread on navy |

The photographs set the palette: white walls, charcoal waistcoats, navy curtains, grey
checks, a camel coat. Madder is the one warm note — the rust jacket on the form behind the
tailor, the red of tracing thread. The rendered contrast audit (`contrast.mjs`) finds every
text/background pair at ≥ 5.94:1.

## Type

- **Spectral** (Production Type), Light 300 for headlines, Light Italic for the owner's
  `*highlighted*` words in the thread colour. It is a screen serif with sharp, cut-edged
  wedge serifs and a narrow, upright stance — precise rather than luxurious, closer to a
  tailor's label than to a fashion house's logo. Regular 400 for service names, step titles,
  figures and the name mark.
- **Hanken Grotesk** (variable) for everything else: body, labels in small spaced capitals,
  and tabular figures for fitting lengths and prices.
- Heading style option (dashboard → Website → Brand): *Sharp serif* (default) or *Clean
  sans* (Hanken Grotesk 620 headings; the highlight then stays upright).

## Photography

One series, one room, one light: **Tima Miroshnichenko's tailoring atelier series on
Pexels** — a white fitting room with navy linen curtains, dress forms, a framed photograph,
and a bright workroom with a long cutting table; one tailor and two clients. Using one
series keeps the studio looking like *one* business rather than a collage of stock. A
single shared grade (a touch less colour, firmer blacks) sits it on the chalk page. Frames
are cut square (no rounded corners) and keep their own shape — upright 4:5 or wide 3:2 —
with no cropping beyond the pipeline's crop.

Honesty: every photo carries a **Sample** label until the owner replaces that field; The
work says the photographs are another tailor's workroom; in preview and the Live Demo the
workroom section says the rooms, tailor and clients are stock. Nobody photographed is
named; there are no before-and-after pairs. See `PHOTOS.md`.

## Layout and hierarchy

Editorial and left-aligned, on a 12-column page up to 80 rem. Each section opens with a
`SectionMark` (number · stitch · name), an `h2` with one highlighted phrase and a short
intro. The order follows the visitor's questions:

1. **First screen** — words on the left (5/12): what and where, the headline, one
   paragraph on how it works, *Book a fitting* and *Fittings & prices ↓*, today's hours.
   The photo on the right (7/12), 5:4, as large as the screen allows without cropping, the
   stitch down its edge; under it, *What we work on* in three columns. Phones: the words
   and the Book button first (inside the first screen at 320×568), then a square crop of
   the same photo, then the list.
2. **Fittings & prices** (01) — three facts, then each kind as a block: its title and note
   on the left, the rows on the right like a workroom ticket: name, what happens, what it is
   for, then *Fitting 40 min* · *Work from $45* · *Book →*.
3. **The work** (02, calico) — three columns, each an upright and a wide frame alternating,
   so the columns end level; the middle column starts lower, like pieces laid on a table.
   Captions say what the photo shows and why it matters.
4. **A fitting** (03) — four steps on one stitch line; *What a booking covers* under them.
5. **The workroom** (04, curtain navy) — the two rooms as overlapping wide frames, a few
   paragraphs, four standards.
6. **Good to know** (05) — practical answers (sample policies, labelled), native
   `<details>`.
7. **Book a fitting** — a calico band with the three steps of booking and the button.
8. **Visit** (06) — hours (today marked), address with directions, phone and email, how
   to find the door.
9. **Footer** — curtain navy, the name set large, sections, contact, owner login.

## Booking

The shared booking flow, unchanged in logic: a modal `<dialog>` sheet (a wide panel from the
right on desktop, full screen on phones) with the steps *Fitting · Date & time · Your
details · Confirm*. A navy header basted along its foot; the summary on calico in a narrow
17 rem column (desktop) or a pinned strip (phones). Fitting-specific wording: the summary's
*Fitting* row and *work from* price with "a starting price for the work — confirmed at the
fitting"; the optional **About your garment** note ("tell us what you're bringing and the
adjustment you have in mind … no measurements needed"); the done step says the request is
received, the studio will confirm the fitting, and the booking is the fitting, not the
alteration.

## Motion and access

The first screen's words rise in a short stagger and the photo settles once; nav links draw
a thread underline on hover; FAQ icons turn. All of it switches off under
`prefers-reduced-motion`. 44 px tap targets, visible focus in the thread colour (lifted on
navy), skip link, one `h1`, and every section labelled by its heading.
