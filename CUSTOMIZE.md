# Make this starter yours — the Claude Code prompt

Fill in the four lines at the top, then paste the whole prompt into a Claude Code session
opened in this folder. It changes identity and words only, so it finishes in one short
session.

```text
Customize this tailoring and alterations studio starter for my business.

Studio name: <YOUR STUDIO NAME>
City and area: <CITY, AREA>
Time zone (IANA): <e.g. America/New_York>
What we work on, and our personality in a few words: <e.g. menswear and womenswear alterations, bridal a speciality, calm and exact>

Follow CLAUDE.md (already loaded in this session — no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts — name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html — the studio name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts — rewrite every DEFAULT text for my studio: the name mark
   (brand.wordmark, up to 40 characters) and the line under it, the line above the headline,
   headline, introduction, the "What we work on" title and lines, the fittings intro, the
   three "How appointments work" facts, the five kind notes, the note about prices, the work
   intro and captions, the four steps of a fitting and "What a booking covers", the workroom
   text and facts, Good to know answers (my real policies), the finding-us note and the
   search title and description. Keep field ids, types, limits and photos. Keep the sample
   photos (they stay labelled "Sample" until I upload my own). Headlines may set one or two
   words in the brand colour with *asterisks* — keep that style. Keep the honesty rules: a
   booking is the fitting, not the work; "work from" is a starting price; no completion date
   is promised before the garment is seen.
4. Only if madder red clearly doesn't fit my studio (otherwise skip this step and don't open
   these files): change the default of brand.accent in src/content/site.ts (a deep thread
   colour — bottle green, navy, plum, oxblood), the light-mode colour in src/admin-theme.css
   and the stitch in public/favicon.svg, keeping white text at 4.5:1 on it.

Do not change the layout, the booking flow, src/lib/engine.ts, src/lib/preset.ts,
src/lib/services.ts, src/demo/, supabase/, booking-engine.lock.json or package.json.
Do not invent services, prices, opening hours, tailors' names, years of experience,
qualifications, awards, reviews, testimonials, turnaround guarantees or before-and-after
photos I have not given — services, prices and hours are set in the dashboard. When done,
run npm run build and fix any error, then show me the result with npm run dev.
```

## After the prompt

- **Your appointments:** dashboard → Services. One booking is one fitting (or consultation,
  or repair assessment) for one client — never the alteration job itself.
  - **Kinds.** The page sorts services by the words in their names, checked in this order:
    *follow-up / second or final fitting / collection / pick-up / try-on* → **Second fittings
    & collection**; *made-to-measure / bespoke* → **Made to measure**; *wedding / bridal /
    groom / event / occasion / black tie / tuxedo / prom* → **Weddings & occasions**;
    *repair / mend / zip / lining / button / tear / moth* → **Repairs**; *fitting /
    alteration / hem / trousers / skirt / jacket / suit / coat / shirt / dress / sleeve /
    waist* → **Alterations**. A name with none of these is sorted by its description,
    otherwise it appears under "More appointments". (Bridal and dress fittings are sorted
    for you if you offer them.)
  - **Time.** A service's length is the **fitting** — how long the client is with you. The
    page always labels it "Fitting 20 min". The buffer after it is your reset time. Agree the
    work's collection date at the fitting.
  - **Price — three shapes.** Switch on **Starting price** when the price is what the most
    common work at that fitting starts at: the page says "Work from $24" and the booking
    summary says it is confirmed at the fitting. Leave it off for a fee charged for the
    appointment itself (the page says "Appointment fee $75" — say in the description what the
    fee covers). Set **0** for an appointment with no charge (the page says "No charge").
- **What a service is for:** end its description with `For:` and the items separated by `·`
  — for example `For: suit and dress trousers · skirts · chinos and jeans`.
- **Your photographs:** dashboard → Website → Welcome (one wide 5:4 photo — a fitting in
  progress works best), The work (six frames: three upright, three wide — your own work only,
  and never two different garments shown as a before and after), A fitting (four upright
  photos), The workroom (the fitting room and the workroom, both wide). Remove a photo to show
  the section without it. Each stays labelled "Sample" until you replace it.
- **Policies:** Good to know is labelled "Sample policies" until you edit it — write your own
  cancellation, late-arrival, turnaround and wedding-booking rules.
- **Tailors:** add names, experience and qualifications in your own words — for example in
  *The workroom* text or its facts. Only state what you can show.
- Connect real bookings: README.md, step 3.
