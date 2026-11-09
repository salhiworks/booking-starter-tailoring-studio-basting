import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, kinds, priceTerms, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';
import { SectionMark } from './SectionMark';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * Fittings & prices, straight from the engine: every name, length and price is
 * the one the booking uses. First, three plain facts the owner can edit — the
 * time shown is the fitting, "work from" is a starting price, the date comes at
 * the fitting — then the appointments in their kinds (Alterations, Weddings &
 * occasions, Made to measure, Repairs, Second fittings & collection), each row
 * with what happens, what it is for, the FITTING's length, its price in honest
 * terms (work from · appointment fee · no charge) and a Book button that opens
 * the booking with it chosen. Under the list, the owner's note about prices.
 */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  const all = services.status === 'ready' ? services.data : [];
  const groups = kinds(all);
  const terms = values['services.terms'];

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="page">
        <header className="section-head services__head">
          <SectionMark n={1} label="Fittings & prices" />
          <h2 id="services-title">
            <Emphasis text={values['services.title']} />
          </h2>
          {values['services.intro'] && <p className="section-intro">{values['services.intro']}</p>}
        </header>

        {terms.length > 0 && (
          <ul className="terms" role="list">
            {terms.map((t, i) => (
              <li className="term" key={`${i}-${t.title}`}>
                <p className="term__title">{t.title}</p>
                {t.text && <p className="term__text">{t.text}</p>}
              </li>
            ))}
          </ul>
        )}

        {services.status === 'loading' && (
          <div className="services__loading" aria-busy="true">
            <p className="sr-only" role="status">
              Loading fittings…
            </p>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="skeleton skeleton--service" aria-hidden="true" />
            ))}
          </div>
        )}

        {services.status === 'error' &&
          (services.error.code === 'NOT_CONFIGURED' ? (
            <p className="quiet-state">Our fittings and prices will be listed here soon.</p>
          ) : (
            <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
              <p>We couldn't load our fittings and prices just now.</p>
            </Notice>
          ))}

        {services.status === 'ready' && all.length === 0 && (
          <p className="quiet-state">Our fittings will be listed here soon. Call or email the studio to book in the meantime.</p>
        )}

        {all.length > 0 && (
          <div className="menu">
            {groups.map((g) => {
              const note = g.note ? values[g.note] : '';
              return (
                <section className="kind" id={`services-${g.id}`} key={g.id} aria-labelledby={`services-${g.id}-title`}>
                  <div className="kind__head">
                    <h3 className="kind__title" id={`services-${g.id}-title`}>
                      {g.label}
                    </h3>
                    {note && <p className="kind__note">{note}</p>}
                  </div>
                  <ul className="menu-list" role="list">
                    {g.services.map((s) => {
                      const { lead, suits } = splitDescription(s.description);
                      const price = priceTerms(s, locale);
                      return (
                        <li className="item" key={s.id}>
                          <div className="item__main">
                            {s.image && (
                              <img
                                className="item__thumb"
                                src={s.image.url}
                                alt={s.image.alt}
                                width={s.image.width ?? 160}
                                height={s.image.height ?? 160}
                                loading="lazy"
                                decoding="async"
                              />
                            )}
                            <h4 className="item__name">{s.name}</h4>
                            {lead && <p className="item__lead">{lead}</p>}
                            {suits.length > 0 && (
                              <p className="item__for">
                                <span className="item__for-label">For</span> {suits.join(' · ')}
                              </p>
                            )}
                          </div>
                          <dl className="item__figures">
                            <div className="item__figure">
                              <dt>Fitting</dt>
                              <dd>
                                <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                                <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                              </dd>
                            </div>
                            <div className={`item__figure item__figure--price item__figure--${price.kind}`}>
                              <dt>{price.label}</dt>
                              <dd>{price.amount}</dd>
                            </div>
                          </dl>
                          <a className="button button--small button--quiet item__book" href="#book" onClick={bookLink(onBook, s.id)}>
                            Book<span className="sr-only"> {s.name}</span>
                            <span className="button__arrow" aria-hidden="true">
                              →
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}

            {values['services.priceNote'] && (
              <aside className="price-note" aria-label="About prices">
                <span className="stitch stitch--v price-note__stitch" aria-hidden="true" />
                <p className="prewrap">{values['services.priceNote']}</p>
              </aside>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
