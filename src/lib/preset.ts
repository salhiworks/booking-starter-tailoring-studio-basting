import type { Preset } from '@profitstudio/booking-engine';

/**
 * Selvedge Tailoring's own preset (INTEGRATION.md §5): the sample services,
 * hours and policies preview mode shows, and the starter set the dashboard
 * offers an owner who has no services yet (<BookingAdmin presets>). Prices are
 * in US dollars, in cents.
 *
 * WHAT A BOOKING IS HERE. A booking is a FITTING (or a consultation, or a look
 * at a repair) — the time the client spends in the fitting room. It is never the
 * time the alteration takes: the work happens afterwards in the workroom, and
 * the studio agrees a collection date at the fitting. A service's length is the
 * fitting; the buffer after it is the room's reset (pins, chalk, the ticket).
 *
 * WHAT A PRICE IS HERE. The engine has one price per service, so the site uses
 * three honest shapes (src/lib/services.ts → priceTerms):
 *   - a starting price (`priceFrom: true`) = what the most common work booked
 *     at this fitting starts at ("Work from $24") — the fitting itself is free,
 *     and the real price is confirmed at the fitting, once the garment is seen;
 *   - a fixed price above zero = a fee for the appointment itself (the
 *     made-to-measure consultation), and the description says what it covers;
 *   - zero = no charge (second fittings and collection, part of work already booked).
 * The studio confirms every request (`autoConfirm: false`).
 *
 * Who a service is for is written at the end of its description after "For:",
 * separated by "·" — the website shows it as a short line.
 */
export const sitePreset = {
  id: 'tailoring-studio',
  label: 'Tailoring & Alterations Studio',
  terminology: { customer: 'client', customers: 'clients', booking: 'appointment', bookings: 'appointments' },
  previewBusiness: {
    name: 'Sample Tailoring Studio',
    currency: 'USD',
    locale: 'en-US',
    contact: {
      email: 'hello@example.com',
      phone: '+1 617-555-0100',
      address: '100 Example Street, Boston, MA',
    },
  },
  policies: {
    slotIntervalMinutes: 15,
    minNoticeMinutes: 120,
    maxAdvanceDays: 60,
    autoConfirm: false,
    requirePhone: true,
    pendingHoldMinutes: 1440,
    verificationWindowMinutes: 15,
  },
  // Fittings Tuesday to Saturday; a late Thursday for after work; closed Sunday and Monday (workroom days).
  workingHours: [
    { weekday: 2, start: '10:00', end: '18:00' },
    { weekday: 3, start: '10:00', end: '18:00' },
    { weekday: 4, start: '10:00', end: '20:00' },
    { weekday: 5, start: '10:00', end: '18:00' },
    { weekday: 6, start: '09:00', end: '16:00' },
  ],
  services: [
    {
      name: 'Trouser & Skirt Fitting',
      description:
        'We pin the hem, waist and seat on you, then the work goes to the workroom. Bring the shoes you will wear with them. A plain hem starts at the price shown; waist, seat and tapering are quoted at the fitting. For: suit and dress trousers · skirts · chinos and jeans',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 2400,
      priceFrom: true,
    },
    {
      name: 'Suit & Jacket Fitting',
      description:
        'Sleeves, waist, length and the way the back sits — pinned and chalked on you, with the trousers too if it is a suit. Shortening plain sleeves starts at the price shown; the rest depends on how the jacket is made and what has to move. For: suit jackets · blazers · waistcoats · full suits',
      durationMinutes: 40,
      bufferAfterMinutes: 10,
      priceCents: 4500,
      priceFrom: true,
    },
    {
      name: 'Coat & Outerwear Fitting',
      description:
        'Sleeves, length and buttons on heavier cloth, with the lining taken into account. Shortening sleeves starts at the price shown; length and lined work are quoted at the fitting. For: overcoats · trench and rain coats · wool jackets',
      durationMinutes: 30,
      bufferAfterMinutes: 10,
      priceCents: 5500,
      priceFrom: true,
    },
    {
      name: 'Shirt Fitting',
      description:
        'Sides taken in, sleeves shortened, a collar button moved — pinned on you so the shirt still moves with you. For: dress shirts · casual shirts',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 2000,
      priceFrom: true,
    },
    {
      name: 'Wedding & Event Suit Fitting',
      description:
        'For a suit or tuxedo you will wear on a set date. We pin everything on you and plan the fittings back from the day — book at least four weeks ahead; most need a second fitting. The price shown is where this work usually starts; we confirm it at the fitting. For: wedding suits · tuxedos · black tie',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 9000,
      priceFrom: true,
    },
    {
      name: 'Made-to-Measure Consultation',
      description:
        'A first meeting for a suit, jacket or trousers made for you: we take your measurements, go through cloth books and agree the style. The fee is for this appointment; the garment is quoted in writing before anything is cut. For: suits · jackets · trousers',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 7500,
      priceFrom: false,
    },
    {
      name: 'Repair Assessment',
      description:
        'Bring the garment and we look at it with you: linings, zips, buttons, split seams, small tears and moth holes. We quote before we start. For: tailoring · coats · everyday clothes',
      durationMinutes: 15,
      bufferAfterMinutes: 10,
      priceCents: 1800,
      priceFrom: true,
    },
    {
      name: 'Follow-up Fitting',
      description:
        'A second fitting for work we are already doing for you: we check the garment on you before the final sewing. For: garments already in our workroom',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Collection & Try-on',
      description:
        'Try the finished work on before you take it home, so anything small can be touched up on the spot. For: finished alterations',
      durationMinutes: 15,
      bufferAfterMinutes: 5,
      priceCents: 0,
      priceFrom: false,
    },
  ],
} satisfies Preset;
