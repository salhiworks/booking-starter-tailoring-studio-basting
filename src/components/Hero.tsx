import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import type { OpenStatus } from '../lib/hours';
import { bookLink } from '../lib/bookLink';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** Keep in sync with the hero preloads in index.html. */
export const HERO_SIZES = '(min-width: 960px) 56vw, 100vw';

/**
 * Phones get a square crop of the same moment when the site's own default photo
 * is shown — the tailor, his hands and the pinned seam — so the frame stays
 * readable at 390 px. An owner's photo is used as it is, everywhere.
 */
const DEFAULT_HERO = '/photos/hero-fitting-1200.webp';
const PHONE_CROP = { key: '/photos/hero-fitting-square-800.webp', media: '(max-width: 959px)', sizes: '100vw' };

interface HeroProps {
  values: SiteValues;
  status: OpenStatus | null;
  /** Fields the owner has set — the photo's "Sample" label disappears once they replace it. */
  ownerFields: string[];
  onBook: StartBooking;
}

/**
 * The first screen: on the left, the words — what the studio is, a light serif
 * headline, one paragraph on how it works, Book a fitting and a link to the
 * fittings and prices, the short list of what it works on and today's hours. On
 * the right, a fitting in progress: a garment pinned on the person wearing it,
 * with the basting stitch running down the photo's edge. Phones: the words and
 * the Book button first, inside the first screen, then the photo, then the list.
 */
export function Hero({ values, ownerFields, status, onBook }: HeroProps) {
  const sample = !ownerFields.includes('hero.photo');
  const photo = values['hero.photo'];
  const pricesLabel = values['hero.pricesLabel'].trim();
  const listTitle = values['hero.listTitle'].trim();
  const list = values['hero.list'];
  return (
    <section className={`hero ${photo ? '' : 'hero--text-only'}`} id="top" aria-labelledby="hero-title">
      <div className="page hero__inner">
        <div className="hero__text">
          {values['hero.eyebrow'] && <p className="eyebrow hero__eyebrow hero__enter">{values['hero.eyebrow']}</p>}
          <h1 id="hero-title" className="hero__title hero__enter">
            <Emphasis text={values['hero.title']} />
          </h1>
          {values['hero.lede'] && <p className="hero__lede hero__enter">{values['hero.lede']}</p>}
          <div className="hero__actions hero__enter">
            <a className="button button--large" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
              <span className="button__arrow" aria-hidden="true">
                →
              </span>
            </a>
            {pricesLabel && (
              <a className="quiet-link hero__prices" href="#services">
                {pricesLabel}
                <span aria-hidden="true">&nbsp;↓</span>
              </a>
            )}
          </div>
          {status && (
            <p className="open-status hero__status hero__enter" data-open={status.open}>
              <span className="open-status__dot" aria-hidden="true" />
              {status.text}
            </p>
          )}
        </div>

        {photo && (
          <figure className="hero__visual">
            <Photo image={photo} sizes={HERO_SIZES} priority className="hero__photo" small={photo.src === DEFAULT_HERO ? PHONE_CROP : undefined} />
            {sample && <span className="tag tag--on-photo">Sample</span>}
          </figure>
        )}

        {list.length > 0 && listTitle && (
          <div className="hero__list hero__enter">
            <p className="hero__list-title">{listTitle}</p>
            <ul role="list">
              {list.map((item, i) => (
                <li key={`${i}-${item.text}`}>{item.text}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
