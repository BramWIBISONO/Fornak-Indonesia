import { organization } from '../../content/organization';
import { publications } from '../../content/publications';
import { sitePath } from '../../content/sitePath';
import { tr } from '../language';

const image = (name: string, widths: number[]) => ({
  src: sitePath(`/assets/images/${name}-${widths.at(-1)}.webp`),
  srcSet: widths.map((w) => sitePath(`/assets/images/${name}-${w}.webp`) + ` ${w}w`).join(', '),
});

/** Enam program kerja dalam satu pandangan; urutannya mengikuti organization.programs. */
export function ProgramGrid() {
  const text = (i: number, name: string) => (
    <div className="mp-program__text">
      <h3>{tr(name)}</h3>
      <p>{tr(organization.programs[i])}</p>
    </div>
  );
  return (
    <ul className="mp-programs">
      <li className="is-wide is-photo">
        <img {...image('doa-bersama', [600, 880, 1320])} sizes="(max-width: 760px) 100vw, 820px" width="1320" height="564" loading="lazy" alt="" />
        {text(0, 'Ruang kebangsaan')}
      </li>
      <li className="is-red">{text(1, 'Dialog lintas iman')}</li>
      <li className="is-tint">{text(2, 'Kepemimpinan')}</li>
      <li className="is-books">
        {text(3, 'Kajian bangsa')}
        <div className="mp-program__covers" aria-hidden="true">
          {[publications[1], publications[0]].map((p) => <img key={p.slug} src={p.cover} width="480" height={p.coverHeightAt480} loading="lazy" alt="" />)}
        </div>
      </li>
      <li className="is-photo is-crowd">
        <img {...image('peserta-2023-merah', [720, 1100])} sizes="(max-width: 760px) 100vw, 560px" width="1100" height="427" loading="lazy" alt="" />
        {text(4, 'Jejaring kelembagaan')}
      </li>
      <li className="is-tall is-photo">
        <img {...image('merah-putih-sungai', [600, 900])} sizes="(max-width: 760px) 100vw, 420px" width="900" height="1347" loading="lazy" alt="" />
        {text(5, 'Pancasila')}
      </li>
    </ul>
  );
}
