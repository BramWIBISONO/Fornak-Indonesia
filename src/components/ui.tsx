import type { ReactNode } from 'react';
import { sitePath } from '../content/sitePath';

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="fn-label">{children}</p>;
}

export function SectionHeading({ title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <header className="fn-sechead">
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </header>
  );
}

/** Foto kepala halaman: [nama berkas, lebar kecil, lebar besar, bentuk, posisi].
    'segitiga' = motif tumpal; 'miring' = potongan diagonal untuk foto yang isinya penuh sampai tepi. */
export type HeadPhoto = [name: string, small: number, large: number, shape?: 'segitiga' | 'miring', position?: string];

export function PageHero({ title, intro, photo, art, children }: {
  eyebrow?: string;
  title: string;
  intro: string;
  photo?: HeadPhoto;
  art?: ReactNode;
  children?: ReactNode;
}) {
  const file = (w: number) => sitePath(`/assets/images/${photo?.[0]}-${w}.webp`);
  return (
    <section className={'fn-pagehead' + (photo || art ? ' has-art' : '')}>
      <div className="fn-wrap">
        <div className="fn-pagehead__copy">
          <h1>{title}</h1>
          <p className="fn-pagehead__intro">{intro}</p>
          {children}
        </div>
      </div>
      {photo && (
        <img
          className={'mp-tumpal' + (photo[3] === 'miring' ? ' is-miring' : '')}
          style={{ objectPosition: photo[4] }}
          src={file(photo[2])}
          srcSet={`${file(photo[1])} ${photo[1]}w, ${file(photo[2])} ${photo[2]}w`}
          sizes="(max-width: 760px) 80vw, 640px"
          alt=""
          fetchPriority="high"
        />
      )}
      {art}
    </section>
  );
}
