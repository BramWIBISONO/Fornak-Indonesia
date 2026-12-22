import { useId, useState, type KeyboardEvent } from 'react';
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

export function ProgramExplorer({ title, titleId }: { title: string; titleId?: string }) {
  const [[active, before], setShown] = useState([0, 0]);
  const setActive = (next: number) => setShown((now) => (now[0] === next ? now : [next, now[0]]));
  const id = useId();
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = programs.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: last,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + programs.length) % programs.length;
    setActive(next);
    document.getElementById(id + '-tab-' + next)?.focus();
  };

  return (
    <div className="mp-prog">
      <div className="mp-prog__side">
      <h2 id={titleId}>{title}</h2>
      <div className="mp-prog__tabs" role="tablist" aria-orientation="vertical" aria-label={tr('Pilih program')}>
        {programs.map(({ name }, i) => (
          <button
            type="button" role="tab" key={name} id={id + '-tab-' + i}
            aria-selected={active === i} aria-controls={id + '-panel'} tabIndex={active === i ? 0 : -1}
            onKeyDown={(e) => onKeyDown(e, i)} onClick={() => setActive(i)}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i); }}
          >{tr(name)}</button>
        ))}
      </div>
      </div>
      <div className="mp-prog__panel" id={id + '-panel'} role="tabpanel" tabIndex={0} aria-labelledby={id + '-tab-' + active}>
        {programs.map(({ name, photo }, i) => (
          <div key={name} className={'mp-prog__art' + (i === active ? ' is-on' : i === before ? ' was-on' : '')} aria-hidden="true">
            {photo
              ? <img className={'is-' + photo.name} src={sitePath(`/assets/images/${photo.name}-${photo.widths.at(-1)}.webp`)} srcSet={photo.widths.map((w) => sitePath(`/assets/images/${photo.name}-${w}.webp`) + ` ${w}w`).join(', ')} sizes="(max-width: 960px) 160vw, 900px" width={photo.width} height={photo.height} loading="lazy" alt="" />
              : [getPublication('gereja-di-persimpangan-kekuasaan')!, getPublication('posisi-teologis-habakuk')!].map((p) => <img className="is-book" key={p.slug} src={p.cover} width="480" height={p.coverHeightAt480} loading="lazy" alt="" />)}
          </div>
        ))}
        <p key={active} aria-live="polite">{tr(organization.programs[active])}</p>
      </div>
    </div>
  );
}
