import { ArrowRight, Download } from 'lucide-react';
import { Link, type Navigate } from '../../components/Link';
import { publications } from '../../content/publications';
import { tr } from '../language';

export function PublicationShelf({ navigate }: { navigate: Navigate }) {
  return (
    <section className="mp-shelf" aria-labelledby="shelf-title" data-reveal>
      <div className="fn-wrap">
        <header className="mp-head">
          <h2 id="shelf-title">{tr('Publikasi FORNAK')}</h2>
          <Link className="fn-link" to="/publikasi" navigate={navigate}>{tr('Semua publikasi')} <ArrowRight size={17} aria-hidden="true" /></Link>
        </header>
        <div className="mp-shelf__grid">
          {publications.map((book, i) => (
            <article key={book.slug} className={i === 0 ? 'mp-book is-lead' : 'mp-book'}>
              <Link to={'/publikasi/' + book.slug} navigate={navigate} className="mp-book__cover">
                <img src={book.cover} srcSet={book.coverSrcSet} sizes={i === 0 ? '(max-width: 760px) 60vw, 330px' : '170px'} width={480} height={book.coverHeightAt480} loading="lazy" alt={book.shortTitle} />
              </Link>
              <div className="mp-book__copy">
                <h3><Link to={'/publikasi/' + book.slug} navigate={navigate}>{i === 0 ? book.title : book.shortTitle}</Link></h3>
                <p className="mp-meta">{book.author ? book.author + ', ' : ''}{book.pages} {tr('halaman')}</p>
                {i === 0 && <p>{tr(book.summary)}</p>}
                <div className="fn-actions">
                  <Link className={i === 0 ? 'fn-btn' : 'fn-link'} to={'/publikasi/' + book.slug} navigate={navigate}>{tr('Baca publikasi')}</Link>
                  <a className="fn-link" href={book.pdf} download><Download size={16} aria-hidden="true" /> {tr('Unduh PDF')}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
