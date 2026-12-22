import { Link, type Navigate } from '../../components/Link';
import { series, seriesPath, slideSrc, slideSrcSet } from '../../content/series';
import { tr } from '../language';

/** Deretan sampul seri slide; bergeser ke samping dan menembus tepi layar. */
export function SeriesRow({ navigate, except }: { navigate: Navigate; except?: string }) {
  return (
    <ul className="mp-seri">
      {series.filter((s) => s.slug !== except).map((s) => (
        <li key={s.slug} style={{ '--rasio': s.ratio } as React.CSSProperties}>
          <Link to={seriesPath(s)} navigate={navigate}>
            <img src={slideSrc(s, 1, 640)} srcSet={slideSrcSet(s, 1)} sizes="(max-width: 760px) 68vw, 400px" width={1080} height={Math.round(1080 / s.ratio)} loading="lazy" alt="" />
            <h3>{tr(s.title)}</h3>
            <p>{s.author}, {s.slides} {tr('slide')}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
