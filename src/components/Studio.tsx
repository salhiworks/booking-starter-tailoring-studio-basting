import type { SiteValues } from '../lib/content';
import { engine } from '../lib/engine';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { SectionMark } from './SectionMark';

/** The Live Demo and preview mode show a fictional studio: say so beside it. */
const SAMPLE_BUSINESS = __BOOKING_DEMO__ || engine.mode === 'preview';

/**
 * The workroom, on the navy of the fitting room's curtains: the fitting room
 * and the workroom behind it as two wide frames set off one another, who the
 * studio is in a few paragraphs, and how it works as four plain standards. No
 * named tailor, no awards, no years of experience: the studio speaks as "we"
 * (the owner adds names and real qualifications themselves).
 */
export function Studio({ values, ownerFields }: { values: SiteValues; ownerFields: string[] }) {
  const room = values['studio.photoRoom'];
  const work = values['studio.photoWork'];
  const facts = values['studio.facts'];
  const paragraphs = values['studio.text'].split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const sample = (id: string) => !ownerFields.includes(id);
  return (
    <section id="workroom" className="section dark workroom" aria-labelledby="workroom-title">
      <div className="page workroom__grid">
        <header className="section-head workroom__head">
          <SectionMark n={4} label="The workroom" tone="on-dark" />
          <h2 id="workroom-title">
            <Emphasis text={values['studio.title']} />
          </h2>
        </header>
        <div className="workroom__text">
          {paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? 'workroom__lead prewrap' : 'prewrap'}>
              {p}
            </p>
          ))}
          {SAMPLE_BUSINESS && (
            <p className="sample-note sample-note--on-dark">
              <span className="tag">Sample</span>
              {__BOOKING_DEMO__ ? 'This demo shows a fictional studio' : 'Preview shows a fictional studio'}: the rooms, the tailor and the clients in
              the photographs are licensed stock images from another tailoring workroom — not its own people or space.
            </p>
          )}
        </div>
        {(room || work) && (
          <div className={`workroom__photos ${room && work ? '' : 'workroom__photos--single'}`}>
            {room && (
              <figure className="workroom__room">
                <Photo image={room} sizes="(min-width: 960px) 44vw, 100vw" className="workroom__photo" />
                {sample('studio.photoRoom') && <span className="tag tag--on-photo">Sample</span>}
                <figcaption className="workroom__caption">The fitting room</figcaption>
              </figure>
            )}
            {work && (
              <figure className="workroom__work">
                <Photo image={work} sizes="(min-width: 960px) 34vw, 86vw" className="workroom__photo" />
                {sample('studio.photoWork') && <span className="tag tag--on-photo">Sample</span>}
                <figcaption className="workroom__caption">The workroom</figcaption>
              </figure>
            )}
          </div>
        )}
        {facts.length > 0 && (
          <dl className="workroom__facts">
            {facts.map((fact, i) => (
              <div key={`${i}-${fact.title}`}>
                <dt>{fact.title}</dt>
                {fact.text && <dd>{fact.text}</dd>}
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
