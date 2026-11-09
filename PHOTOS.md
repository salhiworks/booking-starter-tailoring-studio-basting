# Photographs

Fourteen frames from thirteen free photographs on Pexels, downloaded into the project (never
hot-linked), cropped for their one use, given one shared light grade and exported as AVIF +
WebP at three widths by the Basting photo pipeline. **This starter ships only those
processed frames** — the original downloads and the pipeline script stay with the Niche Pack
workspace (`concepts/tailoring-studio-basting/photo-pipeline/photos.mjs`), so the repository
never redistributes an unaltered copy. No image-generation tool was used.

**One atelier, one series.** Every frame comes from a single series published on Pexels by
**Tima Miroshnichenko**, photographed in one tailoring atelier: a white fitting room with navy
linen curtains, a framed black-and-white photograph and dress forms; a sitting area with a
sofa and cloth books; a wood-panelled mirror corner; and a bright workroom with a long white
cutting table, strip lights and machines. One tailor appears throughout, with two clients.
That gives the site one light, one place and one way of working — consultation, pinning on
the client, chalk and patterns, cutting, hand-padded canvas, the try-on — instead of a
collage of unrelated stock. The shared grade is a touch less saturation and slightly firmer
blacks (so the photographs sit quietly on the chalk-white page); nothing is retouched.

They are the website's **defaults** (`src/content/site.ts`): the owner replaces each one in
the dashboard (Website). **They are another workroom's photographs, not Selvedge's tailor,
clients, work or rooms** (Selvedge is fictional): the people did not visit the studio, are
not named, and nothing implies endorsement. Every photo carries a **"Sample"** label on the
page until the owner replaces it; The work says "Example photography from another tailor's
workroom — not this studio's clients or its own work", and in the Live Demo and preview the
workroom section says the rooms, the tailor and the clients are licensed stock images.

People are identifiable in some frames (the tailor in the first screen, the consultation, the
pinning and the workroom; a client in the consultation and the try-on). The Pexels License
allows this use but forbids implying that a person or brand endorses a business, and forbids
showing people in a bad light: the Sample labels and the copy keep them as illustrations, alt
texts only describe what is in the frame, and there are no before-and-after pairs. Checked
at full size: the only lettering in any crop is the small, out-of-focus maker's label on the
cloth book in the consultation step — not readable at the size the page shows it (about
22 % of the window on desktop); frames with a visible machine brand (the overlocker) and with
shop signage were not used. The garments shown are the
photographer's subjects — the copy never claims they are alterations by the studio.

| Use (content field) | Files (`public/photos/`) | Source page | Photographer | Licence |
|---|---|---|---|---|
| First screen — the tailor pins the side seam of a checked jacket a client is wearing (`hero.photo`, 5:4) | `hero-fitting-{800,1200,1600}` | https://www.pexels.com/photo/a-couturier-working-on-a-client-6766240/ | Tima Miroshnichenko ([@tima-miroshnichenko](https://www.pexels.com/@tima-miroshnichenko/)) | Pexels License |
| First screen on phones — the same frame, the tailor, his hands and the seam, 1:1 (art-directed crop of the default only) | `hero-fitting-square-{480,800,1200}` | https://www.pexels.com/photo/a-couturier-working-on-a-client-6766240/ | Tima Miroshnichenko | Pexels License |
| A fitting · 1 Talk it through — tailor and client with a cloth book on the sofa (`experience.step1Photo`) | `step-talk-{480,800,1200}` | https://www.pexels.com/photo/a-tailor-showing-samples-to-a-client-6764995/ | Tima Miroshnichenko | Pexels License |
| A fitting · 2 Pinned while you wear it — pinning the side of a checked jacket, client from behind (`experience.step2Photo`) | `step-pin-{480,800,1200}` | https://www.pexels.com/photo/man-in-black-suit-jacket-and-white-dress-shirt-6764950/ | Tima Miroshnichenko | Pexels License |
| A fitting · 3 The work, the price, the date — chalk along a paper pattern on grey cloth (`experience.step3Photo`) | `step-chalk-{480,800,1200}` | https://www.pexels.com/photo/person-wearing-silver-ring-holding-white-paper-6764916/ | Tima Miroshnichenko | Pexels License |
| A fitting · 4 Collection — a client at the mirror in a checked waistcoat (`experience.step4Photo`) | `step-tryon-{480,800,1200}` | https://www.pexels.com/photo/man-in-white-dress-shirt-and-black-necktie-6764933/ | Tima Miroshnichenko | Pexels License |
| The work 1 — an unfinished lapel: hand-padded canvas and basting (`gallery.photo1`, upright) | `work-canvas-{480,800,1200}` | https://www.pexels.com/photo/an-unfinished-lapel-of-a-suit-jacket-6764990/ | Tima Miroshnichenko | Pexels License |
| The work 2 — a pin from a wrist pincushion into a checked side seam (`gallery.photo2`, wide) | `work-pin-{800,1200,1600}` | https://www.pexels.com/photo/a-tailor-fitting-a-person-in-a-checkered-blazer-6764919/ | Tima Miroshnichenko | Pexels License |
| The work 3 — paper patterns, weights and shears on the cutting table (`gallery.photo3`, wide) | `work-pattern-{800,1200,1600}` | https://www.pexels.com/photo/silver-scissors-on-white-table-6766239/ | Tima Miroshnichenko | Pexels License |
| The work 4 — measuring sleeve length at the wrist (`gallery.photo4`, upright) | `work-sleeve-{480,800,1200}` | https://www.pexels.com/photo/person-in-blue-denim-jeans-wearing-silver-watch-6766244/ | Tima Miroshnichenko | Pexels License |
| The work 5 — cutting black wool along a chalk line (`gallery.photo5`, upright) | `work-cut-{480,800,1200}` | https://www.pexels.com/photo/tailor-cutting-a-black-fabric-6765530/ | Tima Miroshnichenko | Pexels License |
| The work 6 — suiting swatches: windowpane, check, glen check (`gallery.photo6`, wide) | `work-cloth-{800,1200,1600}` | https://www.pexels.com/photo/assorted-checkered-fabrics-6764920/ | Tima Miroshnichenko | Pexels License |
| The workroom — the fitting room with three dress forms and navy curtains (`studio.photoRoom`) | `room-fitting-{800,1200,1600}` | https://www.pexels.com/photo/black-suit-jacket-and-brown-coat-6766385/ | Tima Miroshnichenko | Pexels License |
| The workroom — the tailor at the long cutting table (`studio.photoWork`) | `room-work-{800,1200,1600}` | https://www.pexels.com/photo/a-tailor-man-working-6765073/ | Tima Miroshnichenko | Pexels License |

Downloaded 2026-11-09 at 3200 px wide (`images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?w=3200`);
photographer checked the same day on each photo page (all thirteen resolve to
`@tima-miroshnichenko`), licence: Pexels License.

## Crops

Fractions of the original (`photo-pipeline/photos.mjs`):

- **First screen** 5:4 from the left edge, full height — the tailor's head, both hands and
  the pinned seam, the framed photograph behind; on phones a square from the left edge, full
  height (the tailor and the seam; the client's back becomes a sliver of check).
- **Steps** 4:5: the consultation from 17 % across (both faces and the cloth book), the
  pinning from 24 % (tailor and the client's back), the chalk from 10 % down, the try-on from
  12 % down.
- **The work**: uprights 4:5 (canvas from 10 % down, sleeve from 16 %, cutting from 14 %);
  wides 3:2 full frame.
- **The workroom**: both 3:2 full frame.

## Replacing them

Upload your own in the dashboard → Website; the page keeps each frame's shape (5:4, 4:5 or
3:2) whatever you upload, and the "Sample" label disappears from that photo. To change a
**default** in the code instead, export AVIF + WebP variants into `public/photos/`, add them
to `src/content/photoVariants.ts`, point the field's default `src` at the new key, and record
the source here and in `ASSETS.md`.
