import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { SectionMark } from './SectionMark';

const STEPS = [1, 2, 3, 4] as const;
type N = (typeof STEPS)[number];
const key = <S extends string>(n: N, suffix: S) => `experience.step${n}${suffix}` as `experience.step${N}${S}`;

/**
 * How a fitting works: talk it through, pinned on you, the work-price-date
 * agreed, try-on at collection — four steps joined by one basting stitch, each
 * with its photo. Under them, one honest line about what an online booking
 * covers (the fitting — not the job). Desktop: four columns with the stitch
 * running through the numbers; phones: a column with the stitch down the left
 * and the photo beside each step.
 */
export function Experience({ values, ownerFields }: { values: SiteValues; ownerFields: string[] }) {
  const steps = STEPS.map((n) => ({
    n,
    when: values[key(n, 'When')].trim(),
    title: values[key(n, 'Title')],
    text: values[key(n, 'Text')],
    photo: values[key(n, 'Photo')],
    sample: !ownerFields.includes(key(n, 'Photo')),
  }));
  const note = values['experience.note'].trim();
  return (
    <section id="fitting" className="section fitting" aria-labelledby="fitting-title">
      <div className="page">
        <header className="section-head fitting__head">
          <SectionMark n={3} label="A fitting" />
          <h2 id="fitting-title">
            <Emphasis text={values['experience.title']} />
          </h2>
          {values['experience.intro'] && <p className="section-intro">{values['experience.intro']}</p>}
        </header>
        <ol className="steps" role="list">
          {steps.map((s) => (
            <li className={`step ${s.photo ? '' : 'step--no-photo'}`} key={s.n}>
              <p className="step__when">
                <span className="step__n" aria-hidden="true">
                  {s.n}
                </span>
                {s.when && <span className="step__label">{s.when}</span>}
              </p>
              {s.photo && (
                <figure className="step__visual">
                  <Photo image={s.photo} sizes="(min-width: 960px) 22vw, 36vw" className="step__photo" />
                  {s.sample && <span className="tag tag--on-photo">Sample</span>}
                </figure>
              )}
              <div className="step__text">
                <h3 className="step__title">{s.title}</h3>
                {s.text && <p className="step__body prewrap">{s.text}</p>}
              </div>
            </li>
          ))}
        </ol>
        {note && (
          <p className="fitting__note">
            <span className="fitting__note-label">What a booking covers</span>
            <span className="prewrap">{note}</span>
          </p>
        )}
      </div>
    </section>
  );
}
