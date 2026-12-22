import { tr } from '../language';
import { useId } from 'react';
import { organization } from '../../content/organization';
import { sitePath } from '../../content/sitePath';

export function MissionExplorer() {
  const id = useId();
  return (
    <section className="mp-vision" aria-labelledby={id + '-title'}>
      <div className="mp-vision__text">
        <h2 id={id + '-title'}>{tr(organization.vision + '.')}</h2>
        <ol>
          {organization.missions.map((m) => (
            <li key={m.number}>
              <h3>{tr(m.title)}</h3>
              <p>{tr(m.title + ' ' + m.text + '.')}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="mp-chain" aria-hidden="true">
        {organization.missions.map((m) => (
          <img key={m.number} src={sitePath(`/assets/images/misi-${m.title.toLowerCase()}-880.webp`)} width="880" height="727" loading="lazy" alt="" />
        ))}
      </div>
    </section>
  );
}
