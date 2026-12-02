import { tr } from '../language';
import { useState, type MouseEvent } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { publications } from '../../content/publications';

export function PublicationShelf({ navigate }: { navigate: (to: string) => void }) {
  const [index, setIndex] = useState(0);
  const book = publications[index];
  function follow(e: MouseEvent<HTMLAnchorElement>) {
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(e.currentTarget.pathname);
  }
  return (
    <section className="fn-library" data-reveal>
      <div className="fn-wrap">
        <header className="fn-library__head">
          <div>
            <p className="fn-label">{tr("Perpustakaan digital")}</p>
            <h2>{tr("Publikasi")} <em>FORNAK.</em></h2>
          </div>
          <a className="fn-link" href="/publikasi" onClick={follow}>{tr("Semua publikasi")} <ArrowRight size={17} aria-hidden="true" /></a>
        </header>

        <div className="fn-library__stage">
          <div className="fn-library__book">
            <a href={'/publikasi/' + book.slug} onClick={follow} aria-label={'Baca ' + book.title}>
              <img
                key={book.slug}
                width={480}
                height={book.coverHeightAt480}
                src={book.cover}
                srcSet={book.coverSrcSet}
                sizes="(max-width: 760px) 70vw, 340px"
                loading="lazy"
                alt={'Sampul ' + book.shortTitle}
              />
            </a>
          </div>
          <div className="fn-library__info" aria-live="polite">
            <p className="fn-label">{tr(book.category)} · {book.pages} {tr("halaman")}</p>
            <h3>{book.title}</h3>
            {book.author && <strong>{book.author}</strong>}
            <p>{tr(book.highlights[0])}</p>
            <div className="fn-actions">
              <a className="fn-btn" href={'/publikasi/' + book.slug} onClick={follow}>{tr("Baca publikasi")} <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="fn-link" href={book.pdf} download><Download size={16} aria-hidden="true" /> {tr("Unduh PDF")}</a>
            </div>
          </div>
        </div>

        <div className="fn-library__picker" role="group" aria-label={tr("Pilih publikasi")}>
          {publications.map((b, i) => (
            <button key={b.slug} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
              <span>0{i + 1}</span>
              {b.shortTitle}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
