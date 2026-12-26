import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the
 * website's own copy and photos: until the owner publishes, the page shows
 * exactly these. Services, prices, durations, hours, the address, phone and
 * email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is
 * stored under it. Add a new id instead.
 *
 * This file is also imported by vite.config.ts (Node), so it imports nothing
 * local. Default photo `src` values are keys of src/content/photoVariants.ts.
 */
const MARK_HELP = 'Wrap a few words in *asterisks* to set them in your brand colour.';
const SAMPLE_HELP = 'A “Sample” label stays on it until you replace it with a photo of your own studio or your own work.';

/**
 * The work: six frames in three columns, each column one upright and one wide
 * frame (alternating), so every photo stays whole in its own shape. Each frame
 * is its own field (no default images inside lists).
 */
const GALLERY = [
  {
    n: 1,
    shape: 'portrait',
    src: '/photos/work-canvas-800.webp',
    alt: 'Close-up of an unfinished jacket front on a dress form: the lapel’s canvas is covered in rows of small hand stitches, with white basting stitches running down the cloth.',
    caption: 'Inside a lapel — the canvas, shaped by hand',
  },
  {
    n: 2,
    shape: 'landscape',
    src: '/photos/work-pin-1200.webp',
    alt: 'A tailor with a pincushion on his wrist pins the side seam of a grey checked jacket.',
    caption: 'A side seam, pinned on the client',
  },
  {
    n: 3,
    shape: 'landscape',
    src: '/photos/work-pattern-1200.webp',
    alt: 'Paper pattern pieces laid on grey cloth on a white cutting table, held down by metal weights, with scissors and a box of pins.',
    caption: 'Paper patterns and weights on the cutting table',
  },
  {
    n: 4,
    shape: 'portrait',
    src: '/photos/work-sleeve-800.webp',
    alt: 'A tailor holds a tape measure along a client’s shirt sleeve to check its length at the wrist, below a checked waistcoat.',
    caption: 'Sleeve length, measured at the wrist',
  },
  {
    n: 5,
    shape: 'portrait',
    src: '/photos/work-cut-800.webp',
    alt: 'Hands cut black wool along a chalk line with large tailor’s shears on the cutting table.',
    caption: 'Cut along the chalk line, never by eye',
  },
  {
    n: 6,
    shape: 'landscape',
    src: '/photos/work-cloth-1200.webp',
    alt: 'Swatches of suiting cloth fanned out: navy with a blue windowpane, a green check and a grey glen check.',
    caption: 'Cloth swatches — checks matched at every seam',
  },
] as const;

const GALLERY_SIZE = { portrait: { width: 800, height: 1000, ratio: 4 / 5 }, landscape: { width: 1200, height: 800, ratio: 3 / 2 } } as const;

/** The four parts of a fitting: each with its own photo field. */
const STEPS = [
  {
    n: 1,
    when: 'First',
    title: 'Talk it through',
    text: 'Bring the garment and tell us how you want it to feel. We look at how it is made — the seams, the lining, how much cloth there is to work with — and say plainly what will and won’t work.',
    src: '/photos/step-talk-800.webp',
    alt: 'A tailor and a client in a checked waistcoat sit on a sofa looking through a book of cloth samples together.',
  },
  {
    n: 2,
    when: 'On you',
    title: 'Pinned while you wear it',
    text: 'You put it on, with the shoes you will wear, and we pin and chalk it on you: length, waist, sleeves, the way the back sits. You see each change in the mirror before we agree it.',
    src: '/photos/step-pin-800.webp',
    alt: 'A tailor pins the side of a checked suit jacket while the client stands with his back to the camera in a bright fitting room.',
  },
  {
    n: 3,
    when: 'Agreed',
    title: 'The work, the price, the date',
    text: 'Before you leave we write down the work and confirm the price, and give you a collection date. If the garment needs a second fitting, we book it with you then.',
    src: '/photos/step-chalk-800.webp',
    alt: 'A hand marks grey cloth along a paper pattern with a flat piece of tailor’s chalk.',
  },
  {
    n: 4,
    when: 'Collection',
    title: 'Try it on before it goes home',
    text: 'The work is pressed and ready on the agreed day. Try it on here, so anything small can be touched up on the spot — then it’s yours.',
    src: '/photos/step-tryon-800.webp',
    alt: 'A man in a checked waistcoat adjusts his collar in front of a mirror in a wood-panelled fitting room.',
  },
] as const;

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name mark or logo, the brand colour and the heading style.',
      fields: [
        {
          type: 'text',
          id: 'brand.wordmark',
          label: 'Name mark',
          help: 'The short name in the header and footer. Up to 40 characters, so your full name fits.',
          default: 'Selvedge',
          maxLength: 40,
          required: true,
        },
        {
          type: 'text',
          id: 'brand.descriptor',
          label: 'Line under the name mark',
          help: 'What you are, in two or three words. Shown small under the name in the header.',
          default: 'Tailoring & Alterations',
          maxLength: 28,
        },
        {
          type: 'image',
          id: 'brand.logo',
          label: 'Logo',
          help: 'Optional. A wide, dark logo on a transparent background — the header is chalk white. It replaces the name mark in the header.',
          default: null,
          aspectRatio: 4,
        },
        {
          type: 'color',
          id: 'brand.accent',
          label: 'Brand colour',
          help: 'The colour of the basting thread: buttons, highlighted words, the stitch line and the booking calendar. A deep colour — madder red, bottle green, navy, plum — suits the design; white text must stay readable on it.',
          default: '#8e2f25',
          contrastWith: '#ffffff',
          minContrast: 4.5,
        },
        {
          type: 'choice',
          id: 'brand.headings',
          label: 'Heading style',
          default: 'serif',
          options: [
            { value: 'serif', label: 'Sharp serif', description: 'Light, cut-edged serif headings — the original design.' },
            { value: 'sans', label: 'Clean sans', description: 'The same layout with crisp sans-serif headings.' },
          ],
        },
      ],
    },
    {
      id: 'seo',
      label: 'Search & sharing',
      description: 'Search engines and link previews show new text after the website is next deployed.',
      fields: [
        {
          type: 'text',
          id: 'seo.title',
          label: 'Page title',
          help: 'Search engines and link previews show new text after the website is next deployed.',
          default: 'Selvedge Tailoring — alterations & fittings in the South End, Boston',
          maxLength: 70,
          required: true,
        },
        {
          type: 'longText',
          id: 'seo.description',
          label: 'Page description',
          help: 'One or two sentences for search results. Updated after the next deploy.',
          default:
            'A tailoring workroom in Boston’s South End: alterations for suits, trousers, coats and shirts, wedding and event fittings, made-to-measure and repairs. Book a fitting online.',
          maxLength: 180,
          rows: 3,
          required: true,
        },
      ],
    },
    {
      id: 'hero',
      label: 'Welcome',
      description: 'The first screen: the headline, the buttons, one photo and the short list of what you work on.',
      fields: [
        {
          type: 'text',
          id: 'hero.eyebrow',
          label: 'Small line above the headline',
          default: 'Tailoring & alterations · South End, Boston',
          maxLength: 64,
        },
        { type: 'text', id: 'hero.title', label: 'Headline', help: MARK_HELP, default: 'The clothes you own, *made to fit.*', maxLength: 52, required: true },
        {
          type: 'longText',
          id: 'hero.lede',
          label: 'Introduction',
          default:
            'A tailoring workroom for suits, trousers, coats and shirts. Every alteration starts with a fitting: we pin and chalk the garment on you, agree the work and the price, then sew it by hand and machine in the room behind.',
          maxLength: 260,
          rows: 3,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', default: 'Book a fitting', maxLength: 28, required: true },
        {
          type: 'text',
          id: 'hero.pricesLabel',
          label: 'Second link',
          help: 'Leads to the fittings and prices. Leave empty to hide it.',
          default: 'Fittings & prices',
          maxLength: 32,
        },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'Main photo',
          help: `Wide (5:4) — a fitting in progress works best: hands, pins or chalk on a garment someone is wearing. ${SAMPLE_HELP}`,
          default: {
            src: '/photos/hero-fitting-1200.webp',
            alt: 'A tailor with a tape measure round his neck and a pincushion on his wrist pins the side seam of a grey checked jacket a client is wearing.',
            width: 1200,
            height: 960,
          },
          aspectRatio: 5 / 4,
        },
        {
          type: 'text',
          id: 'hero.listTitle',
          label: 'What you work on — title',
          help: 'A short list beside the headline, so visitors know at once what you take. Leave empty to hide it.',
          default: 'What we work on',
          maxLength: 32,
        },
        {
          type: 'list',
          id: 'hero.list',
          label: 'What you work on — lines',
          itemLabel: 'Line',
          maxItems: 6,
          fields: [{ type: 'text', id: 'text', label: 'Line', default: '', maxLength: 36, required: true }],
          default: [
            { text: 'Suits & jackets' },
            { text: 'Trousers & skirts' },
            { text: 'Coats & outerwear' },
            { text: 'Shirts' },
            { text: 'Wedding & event suits' },
            { text: 'Made to measure' },
          ],
        },
      ],
    },
    {
      id: 'services',
      label: 'Fittings & prices',
      description:
        'Appointment names, lengths and prices come from Services in this dashboard. A booking is the fitting, not the work. A “from” price is shown as what the work starts at; a fixed price as the appointment’s fee; a price of 0 as “No charge”. The page groups services by the words in their names: fitting, trousers, suit, coat or shirt → Alterations; wedding, event or black tie → Weddings & occasions; made-to-measure or bespoke → Made to measure; repair, zip or lining → Repairs; follow-up, collection or try-on → Second fittings & collection. End a description with “For:” and items separated by “·” to show what it is for.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Title', help: MARK_HELP, default: 'Fittings & *prices*', maxLength: 48, required: true },
        {
          type: 'longText',
          id: 'services.intro',
          label: 'Introduction',
          default: 'Choose the fitting for your garment. Each one is a short appointment in the fitting room — the sewing happens afterwards, in the workroom.',
          maxLength: 320,
          rows: 3,
        },
        {
          type: 'list',
          id: 'services.terms',
          label: 'How appointments work',
          help: 'Three short facts shown above the list: what the appointment is, how prices work and when the work is ready.',
          itemLabel: 'Fact',
          maxItems: 3,
          fields: [
            { type: 'text', id: 'title', label: 'Fact', default: '', maxLength: 40, required: true },
            { type: 'longText', id: 'text', label: 'Detail', default: '', maxLength: 180, rows: 2 },
          ],
          default: [
            {
              title: 'The time is the fitting',
              text: 'The length shown is how long you are with us in the fitting room — not how long the work takes.',
            },
            {
              title: '“Work from” is a starting price',
              text: 'The fitting itself is free. We confirm the price of the work at the fitting, once we have seen the garment on you.',
            },
            {
              title: 'A date once we’ve seen it',
              text: 'We give you a collection date at the fitting. Most work is ready within two weeks; busy seasons can take longer.',
            },
          ],
        },
        {
          type: 'longText',
          id: 'services.noteAlter',
          label: 'Note beside “Alterations”',
          default: 'Everyday tailoring made to fit — hems, sleeves, waists and the way a jacket sits.',
          maxLength: 200,
          rows: 2,
        },
        {
          type: 'longText',
          id: 'services.noteOccasion',
          label: 'Note beside “Weddings & occasions”',
          default: 'For a set date: book at least four weeks ahead, and plan on two fittings.',
          maxLength: 200,
          rows: 2,
        },
        {
          type: 'longText',
          id: 'services.noteMeasure',
          label: 'Note beside “Made to measure”',
          default: 'A garment cut for you. The consultation has a fee; the garment is quoted separately, in writing.',
          maxLength: 200,
          rows: 2,
        },
        {
          type: 'longText',
          id: 'services.noteRepair',
          label: 'Note beside “Repairs”',
          default: 'We look first, then quote — some repairs are quicker than a fitting.',
          maxLength: 200,
          rows: 2,
        },
        {
          type: 'longText',
          id: 'services.noteFollow',
          label: 'Note beside “Second fittings & collection”',
          default: 'For work we already have in the workroom. No charge.',
          maxLength: 200,
          rows: 2,
        },
        {
          type: 'longText',
          id: 'services.priceNote',
          label: 'About prices',
          help: 'Shown under the list. Keep it honest: a starting price is not a quote.',
          default:
            'Prices marked “work from” are where the most common work at that fitting starts — a plain hem, a plain sleeve. Lined, vented or patterned garments, delicate cloth and several changes at once cost more. We confirm the price at the fitting before any work starts, and nothing is cut or sewn until you agree it.',
          maxLength: 420,
          rows: 4,
        },
      ],
    },
    {
      id: 'gallery',
      label: 'The work',
      description:
        'Six frames of tailoring detail. Each sample photo carries a “Sample” label until you replace it — always show your own work, and never pair two different garments as a before and after. Remove a photo to show fewer.',
      fields: [
        { type: 'text', id: 'gallery.title', label: 'Title', help: MARK_HELP, default: 'The work, *up close*', maxLength: 48, required: true },
        {
          type: 'longText',
          id: 'gallery.intro',
          label: 'Introduction',
          default: 'A good alteration disappears into the garment. These are the details that make it disappear: hand stitching, matched checks, a seam pressed flat.',
          maxLength: 240,
          rows: 2,
        },
        ...GALLERY.flatMap((g) => [
          {
            type: 'image' as const,
            id: `gallery.photo${g.n}` as const,
            label: `Photo ${g.n} (${g.shape === 'portrait' ? 'upright' : 'wide'})`,
            help: `${g.shape === 'portrait' ? 'Upright (4:5)' : 'Wide (3:2)'}. ${SAMPLE_HELP}`,
            default: { src: g.src, alt: g.alt, width: GALLERY_SIZE[g.shape].width, height: GALLERY_SIZE[g.shape].height },
            aspectRatio: GALLERY_SIZE[g.shape].ratio,
          },
          {
            type: 'text' as const,
            id: `gallery.caption${g.n}` as const,
            label: `Caption ${g.n}`,
            help: 'What the photo shows, in a few words. Leave empty for none.',
            default: g.caption,
            maxLength: 64,
          },
        ]),
      ],
    },
    {
      id: 'experience',
      label: 'A fitting',
      description: 'What happens at a fitting and after it, in four steps, each with a photo — and one honest line about what a booking covers.',
      fields: [
        { type: 'text', id: 'experience.title', label: 'Title', help: MARK_HELP, default: 'How a fitting *works*', maxLength: 60, required: true },
        {
          type: 'longText',
          id: 'experience.intro',
          label: 'Introduction',
          default: 'Most alterations take one fitting and one collection. A wedding suit or a big change may need a second fitting — we tell you at the first.',
          maxLength: 240,
          rows: 2,
        },
        ...STEPS.flatMap((s) => [
          { type: 'text' as const, id: `experience.step${s.n}When` as const, label: `Step ${s.n} — small label`, default: s.when, maxLength: 24 },
          { type: 'text' as const, id: `experience.step${s.n}Title` as const, label: `Step ${s.n} — title`, default: s.title, maxLength: 48, required: true },
          { type: 'longText' as const, id: `experience.step${s.n}Text` as const, label: `Step ${s.n} — text`, default: s.text, maxLength: 320, rows: 4 },
          {
            type: 'image' as const,
            id: `experience.step${s.n}Photo` as const,
            label: `Step ${s.n} — photo (upright)`,
            help: `Upright (4:5). Remove it to show the step without a photo. ${SAMPLE_HELP}`,
            default: { src: s.src, alt: s.alt, width: 800, height: 1000 },
            aspectRatio: 4 / 5,
          },
        ]),
        {
          type: 'longText',
          id: 'experience.note',
          label: 'What a booking covers',
          help: 'Shown under the steps. Keep it true: online booking reserves the fitting; second fittings and collection are arranged with you.',
          default:
            'Booking online reserves your fitting. The sewing happens afterwards; second fittings and collection are arranged with you at the fitting — or book them here, under Second fittings & collection.',
          maxLength: 280,
          rows: 3,
        },
      ],
    },
    {
      id: 'studio',
      label: 'The workroom',
      description: 'The fitting room and the workroom behind it: two photos, a few paragraphs and how you work. No awards or certificates unless they are really yours.',
      fields: [
        { type: 'text', id: 'studio.title', label: 'Title', help: MARK_HELP, default: 'A fitting room, and the *workroom* behind it', maxLength: 60, required: true },
        {
          type: 'longText',
          id: 'studio.text',
          label: 'Text',
          default:
            'Selvedge is two rooms on Washington Street. At the front, a fitting room with good daylight, a long mirror and somewhere to sit; behind it, the workroom — a cutting table, pressing irons and the machines.\n\nEverything is fitted on the person who will wear it, and sewn where we can see it. We take on what we can do well, and we will tell you when a garment isn’t worth altering.',
          maxLength: 900,
          rows: 7,
        },
        {
          type: 'image',
          id: 'studio.photoRoom',
          label: 'Photo of the fitting room (wide)',
          help: `The room where clients are fitted, wide (3:2). ${SAMPLE_HELP}`,
          default: {
            src: '/photos/room-fitting-1200.webp',
            alt: 'A bright fitting room with navy linen curtains, a framed photograph and three dress forms wearing a double-breasted suit, a dark jacket and a camel overcoat.',
            width: 1200,
            height: 800,
          },
          aspectRatio: 3 / 2,
        },
        {
          type: 'image',
          id: 'studio.photoWork',
          label: 'Photo of the workroom (wide)',
          help: `Where the sewing happens, wide (3:2). Remove it to show the fitting room alone. ${SAMPLE_HELP}`,
          default: {
            src: '/photos/room-work-1200.webp',
            alt: 'A tailor bends over a long white cutting table in a workroom with sewing machines, dress forms and strip lights.',
            width: 1200,
            height: 800,
          },
          aspectRatio: 3 / 2,
        },
        {
          type: 'list',
          id: 'studio.facts',
          label: 'How we work',
          itemLabel: 'Fact',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'title', label: 'Fact', default: '', maxLength: 48, required: true },
            { type: 'text', id: 'text', label: 'Detail', default: '', maxLength: 110 },
          ],
          default: [
            { title: 'Fitted on you', text: 'Never on a hanger or from a guess — pinned while you wear it.' },
            { title: 'Agreed before we start', text: 'The work and the price, written down at the fitting.' },
            { title: 'Pressed before it goes home', text: 'Every garment leaves pressed and on a hanger.' },
            { title: 'Honest about limits', text: 'If cloth or construction won’t allow it, we say so.' },
          ],
        },
      ],
    },
    {
      id: 'goodToKnow',
      label: 'Good to know',
      description: 'Practical answers before a first fitting. These are sample policies — make them yours.',
      fields: [
        { type: 'text', id: 'faq.title', label: 'Title', help: MARK_HELP, default: 'Before your *fitting*', maxLength: 48, required: true },
        {
          type: 'list',
          id: 'faq.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 10,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 120, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 600, rows: 4 },
          ],
          default: [
            {
              question: 'What should I bring?',
              answer:
                'The garment, clean and pressed if you can. For trousers and suits, bring or wear the shoes you will wear with them — a hem is pinned to the heel. For a shirt or jacket, wear what you would normally wear underneath.',
            },
            {
              question: 'How is the price worked out?',
              answer:
                'By the garment and the work: how it is made (lined, vented, cuffed, patterned), the cloth, and how many changes are needed. The prices on this page are where common work starts. We confirm the price at the fitting, before anything is cut or sewn.',
            },
            {
              question: 'Will I need more than one fitting?',
              answer:
                'Most hems, sleeves and waists need one fitting and a collection. Bigger changes — reshaping a jacket, a wedding suit, made-to-measure — usually need a second fitting. We tell you at the first and book it with you.',
            },
            {
              question: 'When will it be ready?',
              answer:
                'We give you a collection date at the fitting, once we have seen the garment and the work. Most alterations are ready within two weeks; weddings and busy seasons can take longer, so book early for a set date. We don’t promise a date before we’ve seen the garment.',
            },
            {
              question: 'I have a wedding or an event. When should I book?',
              answer:
                'At least four to six weeks before the day, so there is time for a second fitting. Tell us the date in your booking notes and we will plan the fittings back from it.',
            },
            {
              question: 'Can you work on delicate or vintage garments?',
              answer:
                'Often, yes — silk, linen, cashmere and older tailoring all need more care, and sometimes more time. Book a fitting or a repair assessment and we will look at it with you. If a garment can’t be altered without damage, we will say so.',
            },
            {
              question: 'What if I need to cancel or move my fitting?',
              answer:
                'Please let us know at least 24 hours ahead, by phone or email, so someone else can have the time. If you are running more than 10 minutes late, call us — we may need to move the fitting.',
            },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The words around the booking. Times and availability come from the engine.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Title', help: MARK_HELP, default: 'Book a *fitting*', maxLength: 48, required: true },
        {
          type: 'longText',
          id: 'book.intro',
          label: 'Introduction',
          default: 'Choose a fitting and a time. No account needed — it takes about a minute, and we read your note about the garment before we confirm.',
          maxLength: 280,
          rows: 2,
        },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Opening hours, the address, phone and email come from your business settings and opening hours.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Title', help: MARK_HELP, default: 'Find the *workroom*', maxLength: 48, required: true },
        {
          type: 'longText',
          id: 'visit.note',
          label: 'Finding us',
          default:
            'We are on Washington Street between Union Park and Worcester Street — a ground-floor door with our name on the glass. Five minutes’ walk from Union Park Street on the Silver Line; metered parking on the street. Bring garments on a hanger or folded in a bag.',
          maxLength: 500,
          rows: 4,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        {
          type: 'text',
          id: 'footer.tagline',
          label: 'Footer line',
          default: 'Alterations, fittings and made-to-measure — South End, Boston.',
          maxLength: 100,
        },
      ],
    },
  ],
});
