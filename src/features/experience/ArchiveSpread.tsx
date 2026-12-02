import { sitePath } from '../../content/sitePath';
import { tr } from '../language';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const photos = [
  { file: 'komunitas.jpg', caption: 'Kebersamaan dalam komunitas', alt: 'Peserta berkumpul dan saling merangkul dalam koleksi foto FORNAK.', w: 490, h: 490 },
  { file: 'pertemuan.jpg', caption: 'Pertemuan dalam arsip FORNAK', alt: 'Para peserta berdiri bersama di ruang pertemuan.', w: 405, h: 273 },
  { file: 'merah-putih.jpg', caption: 'Merah Putih di alam terbuka', alt: 'Seorang pembawa bendera berdiri di atas batu dengan latar perbukitan.', w: 294, h: 442 },
  { file: 'pengibaran.jpg', caption: 'Merah Putih di ruang pertemuan', alt: 'Bendera Merah Putih terbentang di atas panggung.', w: 285, h: 381 },
];

/** Kolase arsip: foto bertumpuk seperti cetakan yang disematkan; klik untuk membawa ke depan. */
export function ArchiveSpread() {
  const [front, setFront] = useState(0);
  const n = photos.length;
  const step = (amount: number) => setFront((i) => (i + amount + n) % n);
  const current = photos[front];

  return (
    <figure className="fn-collage" aria-label={tr("Pilihan foto arsip FORNAK")}>
      <div className="fn-collage__stage">
        {photos.map((p, i) => {
          const rank = (i - front + n) % n;
          return (
            <button
              key={p.file}
              type="button"
              className="fn-print"
              data-rank={rank}
              aria-label={tr(p.caption)}
              aria-current={rank === 0}
              tabIndex={rank === 0 ? -1 : 0}
              onClick={() => setFront(i)}
            >
              <img
                src={sitePath('/assets/images/arsip-') + p.file}
                width={p.w}
                height={p.h}
                alt={rank === 0 ? p.alt : ''}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                draggable={false}
              />
            </button>
          );
        })}

        <div className="fn-seal" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <defs><path id="fn-seal-path" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs>
            <text><textPath href="#fn-seal-path" startOffset="0" textLength="292" lengthAdjust="spacing">BAGI TUHAN · BAGI INDONESIA ·</textPath></text>
          </svg>
          <img src={sitePath('/assets/images/logo-fornak-144.webp')} alt="" width="52" height="52" />
        </div>
      </div>

      <figcaption>
        <div aria-live="polite">
          <small>{tr("Arsip visual FORNAK")}</small>
          <strong>{tr(current.caption)}</strong>
        </div>
        <div className="fn-photo__ctl">
          <button type="button" aria-label={tr("Foto sebelumnya")} onClick={() => step(-1)}><ArrowLeft aria-hidden="true" /></button>
          <span>{String(front + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
          <button type="button" aria-label={tr("Foto berikutnya")} onClick={() => step(1)}><ArrowRight aria-hidden="true" /></button>
        </div>
      </figcaption>
    </figure>
  );
}
