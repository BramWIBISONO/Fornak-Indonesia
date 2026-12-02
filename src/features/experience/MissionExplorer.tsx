import { tr } from '../language';
import { useId } from 'react';
import { organization } from '../../content/organization';
import { sitePath } from '../../content/sitePath';

export function MissionExplorer() {
  const id = useId();
  return (
    <section className="fn-vision" aria-labelledby={id + '-title'} data-reveal>
      <img className="fn-vision__wm" src={sitePath('/assets/images/fornak-logo-mark.webp')} alt="" aria-hidden="true" width="600" height="600" loading="lazy" />
      <div className="fn-wrap">
        <header className="fn-vision__head">
          <p className="fn-label">{tr("Visi & misi")}</p>
          <h2 id={id + '-title'}>{tr("Arah gerakan")} <em>FORNAK.</em></h2>
        </header>
        <blockquote className="fn-vision__quote">
          <p>{tr(organization.vision + '.')}</p>
          <footer>{tr("Visi FORNAK")}</footer>
        </blockquote>
        <ol className="fn-vision__missions">
          {organization.missions.map((m) => (
            <li key={m.number}>
              <span className="fn-vision__num" aria-hidden="true">{m.number}</span>
              <h3>{tr(m.title)}</h3>
              <p>{tr(m.title + ' ' + m.text + '.')}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
