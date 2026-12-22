import { tr } from '../language';
import { useId, type CSSProperties } from 'react';
import { organization } from '../../content/organization';
import { sitePath } from '../../content/sitePath';

export function MissionExplorer() {
  const id = useId();
  return (
    <section className="fn-vision" aria-labelledby={id + '-title'} data-reveal>
      <div className="fn-wrap">
        <header className="fn-vision__head">
          <h2 id={id + '-title'}>{tr("Visi & misi")}</h2>
        </header>
        <blockquote className="fn-vision__quote">
          <p>{tr(organization.vision + '.')}</p>
          <footer>{tr("Visi FORNAK")}</footer>
        </blockquote>
      </div>
      <div className="mp-misi">
        <ol className="fn-vision__missions">
        {organization.missions.map((m, i) => (
          <li key={m.number} style={{ '--n': i } as CSSProperties}>
            <img src={sitePath(`/assets/images/misi-${m.title.toLowerCase()}-880.webp`)} width="880" height="727" loading="lazy" alt="" />
            <h3>{tr(m.title)}</h3>
            <p>{tr(m.title + ' ' + m.text + '.')}</p>
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
