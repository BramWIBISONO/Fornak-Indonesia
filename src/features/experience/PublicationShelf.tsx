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
        <div className="mp-shelf__row">
          {publications.map((book) => (
            <article key={book.slug} className="mp-book">
              <Link to={'/publikasi/' + book.slug} navigate={navigate} className={'mp-book__cover' + (book.coverHeightAt480 < 610 ? ' is-pendek' : '')}>
                <img className="mp-book__page" src={book.firstPage} width={640} height={907} loading="lazy" alt="" />
                <img className="mp-book__front" src={book.cover} srcSet={book.coverSrcSet} sizes="(max-width: 760px) 70vw, 340px" width={480} height={book.coverHeightAt480} loading="lazy" alt={book.shortTitle} />
              </Link>
              <h3><Link to={'/publikasi/' + book.slug} navigate={navigate}>{book.shortTitle}</Link></h3>
              <p>{book.author ? book.author + ', ' : ''}{book.pages} {tr('halaman')}</p>
              <div className="fn-actions">
                <Link className="fn-btn fn-btn--light" to={'/publikasi/' + book.slug} navigate={navigate}>{tr('Baca publikasi')}</Link>
                <a className="fn-link" href={book.pdf} download><Download size={16} aria-hidden="true" /> {tr('Unduh PDF')}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
