import { formatMoney } from '@profitstudio/booking-engine';
import type { Service } from '@profitstudio/booking-engine';

/**
 * The fitting menu's kinds, its honest price terms, and who each service is for.
 *
 * The engine (2.0.0-beta.3) has no service categories and no per-service
 * metadata, and a service's id is a database UUID this site cannot know when it
 * is built — so everything here is read from the service's own engine data:
 *
 *   1. its KIND (Alterations · Weddings & occasions · Made to measure · Repairs ·
 *      Second fittings & collection), from its NAME against the rules below —
 *      first match wins, strongest signal first ("Follow-up Fitting" is a second
 *      fitting even though it says "fitting"; "Wedding & Event Suit Fitting" is an
 *      occasion, not an everyday suit fitting); if the name has no tailoring words,
 *      its DESCRIPTION; otherwise "More appointments";
 *   2. its PRICE TERMS (priceTerms): a starting price is what the WORK starts at,
 *      a fixed price above zero is a FEE for the appointment, zero is no charge,
 *      no price is quoted at the fitting — see src/lib/preset.ts;
 *   3. who it is for: the part of its description after "For:" (or "Suits:" /
 *      "Good for:"), split at "·" — written by the owner in Dashboard → Services.
 *
 * A booking is the FITTING, never the time the work takes: durations are labelled
 * as the fitting's length everywhere. A stable category field or a separate
 * "work from" price needs an engine version — see
 * docs/ENGINE-PROPOSAL-tailoring.md in the Niche Pack workspace.
 */
export type KindId = 'alter' | 'occasion' | 'measure' | 'repair' | 'follow' | 'more';

/** Content fields that belong to a kind (src/content/site.ts). */
export type KindNote =
  | 'services.noteAlter'
  | 'services.noteOccasion'
  | 'services.noteMeasure'
  | 'services.noteRepair'
  | 'services.noteFollow';

interface KindRule {
  id: KindId;
  label: string;
  note: KindNote | null;
  match: RegExp;
}

const RULES: KindRule[] = [
  {
    id: 'follow',
    label: 'Second fittings & collection',
    note: 'services.noteFollow',
    match: /\b(follow-?up|second fitting|re-?fitting|final fitting|collection|collect|pick-?up|try-?on)\b/i,
  },
  {
    id: 'measure',
    label: 'Made to measure',
    note: 'services.noteMeasure',
    match: /\b(made[-\s]to[-\s]measure|bespoke|mtm|custom[-\s]made|cloth selection)\b/i,
  },
  {
    id: 'occasion',
    label: 'Weddings & occasions',
    note: 'services.noteOccasion',
    match: /\b(wedding|bridal|bride|groom(?:'s|s)?|event|occasion|black[-\s]tie|tuxedo|prom|gala|formal)\b/i,
  },
  {
    id: 'repair',
    label: 'Repairs',
    note: 'services.noteRepair',
    match: /\b(repairs?|mend(?:ing)?|zips?|zippers?|linings?|buttons?|tears?|moth|darn(?:ing)?|patch(?:es|ing)?|reweav(?:e|ing))\b/i,
  },
  {
    id: 'alter',
    label: 'Alterations',
    note: 'services.noteAlter',
    match: /\b(alteration|alter|fitting|hem(?:s|ming)?|trousers?|pants|skirts?|jackets?|suits?|blazers?|coats?|outerwear|shirts?|dress(?:es)?|sleeves?|waist|taper(?:ing)?|take in|let out)\b/i,
  },
];

const MORE = { id: 'more', label: 'More appointments', note: null } as const;

/** The order kinds are shown in. */
const ORDER: KindId[] = ['alter', 'occasion', 'measure', 'repair', 'follow', 'more'];

export interface Kind {
  id: KindId;
  label: string;
  note: KindNote | null;
  services: Service[];
}

export function kindOf(service: Pick<Service, 'name' | 'description'>): KindRule | typeof MORE {
  const byName = RULES.find((rule) => rule.match.test(service.name));
  if (byName) return byName;
  const { lead } = splitDescription(service.description);
  return RULES.find((rule) => rule.match.test(lead)) ?? MORE;
}

/**
 * Kept for the shared booking flow: tailoring services carry no size, so the
 * name always comes back whole.
 */
export function splitName(name: string): { base: string; size: string | null } {
  return { base: name, size: null };
}

/** Services in their kinds, keeping the owner's display order inside each; empty kinds are left out. */
export function kinds(services: readonly Service[]): Kind[] {
  const map = new Map<KindId, Kind>();
  for (const service of services) {
    const rule = kindOf(service);
    let k = map.get(rule.id);
    if (!k) {
      k = { id: rule.id, label: rule.label, note: rule.note, services: [] };
      map.set(rule.id, k);
    }
    k.services.push(service);
  }
  return ORDER.flatMap((id) => (map.has(id) ? [map.get(id)!] : []));
}

/**
 * "We pin the hem… For: suit trousers · skirts" →
 * { lead: "We pin the hem…", suits: ["suit trousers", "skirts"] }.
 * Without "For:" the whole description is the lead and the list is empty.
 */
export function splitDescription(description: string | null | undefined): { lead: string; suits: string[] } {
  const text = (description ?? '').trim();
  const match = /(?:^|[\s.])(?:for|suits|suited to|good for|ideal for|best for)\s*:\s*/i.exec(text);
  if (!match) return { lead: text, suits: [] };
  const lead = text.slice(0, match.index + (match[0].startsWith('.') ? 1 : 0)).trim();
  const suits = text
    .slice(match.index + match[0].length)
    .split(/\s*[·•;]\s*|\s+\|\s+/)
    .map((item) => item.trim().replace(/\.$/, ''))
    .filter(Boolean);
  return { lead, suits };
}

/** "20 min", "1 h", "1 h 15 min" — the length of the fitting, straight from the engine. */
export function durationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** The same, for screen readers. */
export function durationSpoken(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${minutes} minutes`;
  const hours = `${h} hour${h > 1 ? 's' : ''}`;
  return m ? `${hours} ${m} minutes` : hours;
}

type PriceInput = Pick<Service, 'priceCents' | 'priceFrom' | 'currency'>;

/** Whole dollars print without ".00" — "$24", not "$24.00". */
const money = (cents: number, currency: string, locale: string) => formatMoney(cents, currency, locale).replace(/([.,])00(?!\d)/, '');

/**
 * What the engine's price MEANS on this site (src/lib/preset.ts):
 *   from    → the alteration work starts at this amount (the fitting itself is free)
 *   fee     → a fee for the appointment itself
 *   free    → no charge
 *   request → no price: quoted at the fitting
 */
export interface PriceTerms {
  kind: 'from' | 'fee' | 'free' | 'request';
  /** Small label above or before the amount. */
  label: string;
  /** The amount, or the words standing in for it. */
  amount: string;
}

export function priceTerms(service: PriceInput, locale: string): PriceTerms {
  if (service.priceCents === null) return { kind: 'request', label: 'Price', amount: 'Quoted at the fitting' };
  if (service.priceCents === 0) return { kind: 'free', label: 'Price', amount: 'No charge' };
  const amount = money(service.priceCents, service.currency, locale);
  return service.priceFrom ? { kind: 'from', label: 'Work from', amount } : { kind: 'fee', label: 'Appointment fee', amount };
}

/** One line: "work from $24", "$75 appointment fee", "No charge", "Quoted at the fitting". */
export function priceLabel(service: PriceInput, locale: string): string {
  const t = priceTerms(service, locale);
  if (t.kind === 'from') return `work from ${t.amount}`;
  if (t.kind === 'fee') return `${t.amount} appointment fee`;
  return t.amount;
}

/** Short form for the booking picker: "from $24", "$75 fee", "No charge". */
export function shortPrice(service: PriceInput, locale: string): string {
  const t = priceTerms(service, locale);
  if (t.kind === 'from') return `from ${t.amount}`;
  if (t.kind === 'fee') return `${t.amount} fee`;
  return t.amount;
}
