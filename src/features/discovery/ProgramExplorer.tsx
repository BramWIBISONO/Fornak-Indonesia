import { useId, useState } from 'react';
import { organization } from '../../content/organization';
import { getPublication } from '../../content/publications';
import { sitePath } from '../../content/sitePath';
import { tr } from '../language';

type Photo = { name: string; widths: number[]; width: number; height: number };
/** Urutannya mengikuti organization.programs. Tanpa foto berarti menampilkan sampul buku. */
const programs: { name: string; photo?: Photo }[] = [
  { name: 'Ruang kebangsaan', photo: { name: 'doa-bersama', widths: [600, 880, 1320], width: 1320, height: 564 } },
  { name: 'Dialog lintas iman', photo: { name: 'kepala-kontak', widths: [560, 960], width: 960, height: 794 } },
  { name: 'Kepemimpinan', photo: { name: 'ketua-umum', widths: [420, 728], width: 716, height: 1312 } },
  { name: 'Kajian bangsa' },
  { name: 'Jejaring kelembagaan', photo: { name: 'peserta-2023', widths: [720, 1100, 1753], width: 1753, height: 680 } },
  { name: 'Pancasila', photo: { name: 'merah-putih-sungai', widths: [600, 900], width: 900, height: 1347 } },
];

/** Enam kartu berjajar; kartu yang disentuh kursor atau ditekan melebar dan menampilkan penjelasannya. */
export function ProgramExplorer({ title, titleId }: { title: string; titleId?: string }) {
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <div className="fn-wrap bd-prog">
      <h2 id={titleId}>{title}</h2>
      <ul>
        {programs.map(({ name, photo }, i) => (
          <li key={name} className={i === active ? 'is-on' : ''} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i); }}>
            <div className="bd-prog__art" aria-hidden="true">
              {photo
                ? <img className={'is-' + photo.name} src={sitePath(`/assets/images/${photo.name}-${photo.widths.at(-1)}.webp`)} srcSet={photo.widths.map((w) => sitePath(`/assets/images/${photo.name}-${w}.webp`) + ` ${w}w`).join(', ')} sizes="(max-width: 960px) 160vw, 1100px" width={photo.width} height={photo.height} loading="lazy" alt="" />
                : [getPublication('gereja-di-persimpangan-kekuasaan')!, getPublication('posisi-teologis-habakuk')!].map((p) => <img className="is-book" key={p.slug} src={p.cover} width="480" height={p.coverHeightAt480} loading="lazy" alt="" />)}
            </div>
            <div className="bd-prog__copy">
              <h3><button type="button" aria-expanded={i === active} aria-controls={id + '-' + i} onClick={() => setActive(i)}>{tr(name)}</button></h3>
              <p id={id + '-' + i} hidden={i !== active}>{tr(organization.programs[i])}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
