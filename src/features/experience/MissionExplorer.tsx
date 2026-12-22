import { useId, type CSSProperties } from 'react';
import { organization } from '../../content/organization';
import { sitePath } from '../../content/sitePath';
import { tr } from '../language';

/** Visi, lalu tiga kartu misi yang saling menumpuk saat halaman digulir. */
export function MissionExplorer() {
  const id = useId();
  return (
    <section className="bd-misi" aria-labelledby={id + '-title'}>
      <div className="fn-wrap">
        <header className="bd-misi__head">
          <h2 id={id + '-title'}>{tr('Visi & misi')}</h2>
          <p>{tr(organization.vision + '.')}</p>
        </header>
        <ol>
          {organization.missions.map((m, i) => (
            <li key={m.number} style={{ '--n': i } as CSSProperties}>
              <div>
                <h3>{tr(m.title)}</h3>
                <p>{tr(m.title + ' ' + m.text + '.')}</p>
              </div>
              <img src={sitePath(`/assets/images/kartu-${m.title.toLowerCase()}.webp`)} loading="lazy" alt="" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
