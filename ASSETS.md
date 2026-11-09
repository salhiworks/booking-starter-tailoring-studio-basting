# Assets and their terms

The code in this repository is MIT-licensed (`LICENSE`). The assets below are not: each keeps
its own terms.

## Photographs — Pexels License

Fourteen frames from thirteen Pexels photographs by one photographer, downloaded into the
project (never hot-linked), then cropped, graded once for the whole set and exported for their
frames. Only the processed frames are in this repository. They are sample imagery from another
tailoring workroom: nobody shown works at or endorses the (fictional) studio, nobody shown is
its client, and none of it is the studio's space or work. Full details and crops: `PHOTOS.md`.

| Files (`public/photos/`) | Source | Photographer | Licence (checked 2026-11-09) |
|---|---|---|---|
| `hero-fitting-{800,1200,1600}.{avif,webp}` | [Pexels 6766240](https://www.pexels.com/photo/a-couturier-working-on-a-client-6766240/) | Tima Miroshnichenko | Pexels License |
| `hero-fitting-square-{480,800,1200}.{avif,webp}` | [Pexels 6766240](https://www.pexels.com/photo/a-couturier-working-on-a-client-6766240/) | Tima Miroshnichenko | Pexels License |
| `step-talk-{480,800,1200}.{avif,webp}` | [Pexels 6764995](https://www.pexels.com/photo/a-tailor-showing-samples-to-a-client-6764995/) | Tima Miroshnichenko | Pexels License |
| `step-pin-{480,800,1200}.{avif,webp}` | [Pexels 6764950](https://www.pexels.com/photo/man-in-black-suit-jacket-and-white-dress-shirt-6764950/) | Tima Miroshnichenko | Pexels License |
| `step-chalk-{480,800,1200}.{avif,webp}` | [Pexels 6764916](https://www.pexels.com/photo/person-wearing-silver-ring-holding-white-paper-6764916/) | Tima Miroshnichenko | Pexels License |
| `step-tryon-{480,800,1200}.{avif,webp}` | [Pexels 6764933](https://www.pexels.com/photo/man-in-white-dress-shirt-and-black-necktie-6764933/) | Tima Miroshnichenko | Pexels License |
| `work-canvas-{480,800,1200}.{avif,webp}` | [Pexels 6764990](https://www.pexels.com/photo/an-unfinished-lapel-of-a-suit-jacket-6764990/) | Tima Miroshnichenko | Pexels License |
| `work-pin-{800,1200,1600}.{avif,webp}` | [Pexels 6764919](https://www.pexels.com/photo/a-tailor-fitting-a-person-in-a-checkered-blazer-6764919/) | Tima Miroshnichenko | Pexels License |
| `work-pattern-{800,1200,1600}.{avif,webp}` | [Pexels 6766239](https://www.pexels.com/photo/silver-scissors-on-white-table-6766239/) | Tima Miroshnichenko | Pexels License |
| `work-sleeve-{480,800,1200}.{avif,webp}` | [Pexels 6766244](https://www.pexels.com/photo/person-in-blue-denim-jeans-wearing-silver-watch-6766244/) | Tima Miroshnichenko | Pexels License |
| `work-cut-{480,800,1200}.{avif,webp}` | [Pexels 6765530](https://www.pexels.com/photo/tailor-cutting-a-black-fabric-6765530/) | Tima Miroshnichenko | Pexels License |
| `work-cloth-{800,1200,1600}.{avif,webp}` | [Pexels 6764920](https://www.pexels.com/photo/assorted-checkered-fabrics-6764920/) | Tima Miroshnichenko | Pexels License |
| `room-fitting-{800,1200,1600}.{avif,webp}` | [Pexels 6766385](https://www.pexels.com/photo/black-suit-jacket-and-brown-coat-6766385/) | Tima Miroshnichenko | Pexels License |
| `room-work-{800,1200,1600}.{avif,webp}` | [Pexels 6765073](https://www.pexels.com/photo/a-tailor-man-working-6765073/) | Tima Miroshnichenko | Pexels License |

**Terms.** Pexels License (https://www.pexels.com/license/): free to use and modify,
commercially or not; no selling unaltered copies; no redistribution on other stock-photo or
wallpaper platforms; no implying endorsement by people or brands shown; no portraying
identifiable people in a bad light. **If you build your own studio's site from this starter,
replace these with photographs of your own studio and your own work (and, with their consent,
your clients).**

## Not in this repository (installed by `npm install`)

| Package | Licence | Notes |
|---|---|---|
| `@profitstudio/booking-engine` 2.0.0-beta.3 | MIT | The booking engine and the packaged dashboard |
| `react`, `react-dom` | MIT | |
| `@fontsource/spectral` | OFL-1.1 | Typeface (Spectral — Production Type, github.com/productiontype/Spectral) |
| `@fontsource-variable/hanken-grotesk` | OFL-1.1 | Typeface (Hanken Grotesk — The Hanken Grotesk Project Authors, github.com/marcologous/hanken-grotesk) |

Fonts are bundled into your build by Vite; the SIL Open Font License 1.1 allows that (keep the
fonts' licence files in `node_modules` — no action needed).

## Original work (MIT, see LICENSE)

- `public/favicon.svg` — drawn in SVG for this starter (a serif S over three stitches of
  thread).
- Every ornament that is code: the basting stitch (`.stitch` in `src/styles/base.css` and the
  stitched edges in `site.css` / `booking.css`), the section labels, the stitched step line.
- The brand "Selvedge Tailoring", its copy and its address are fictional, made for this
  starter (Washington Street is a real street; the number and business are invented); the
  `.example` addresses and `555` phone numbers are reserved for examples.
