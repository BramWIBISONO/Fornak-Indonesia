import { ArrowRight } from 'lucide-react';
import { tr } from '../features/language';
import type { Publication } from '../content/publications';
import { Link, type Navigate } from './Link';
export function PublicationCard({
  publication,
  navigate,
}: {
  publication: Publication;
  navigate: Navigate;
}) {
  return (
    <article className="related-volume">
      <Link to={'/publikasi/'+publication.slug} navigate={navigate} className="related-book-link">
        <div className="related-book-art"><img src={publication.cover} srcSet={publication.coverSrcSet}
          sizes="(max-width: 540px) 88px, 132px" width={480} height={publication.coverHeightAt480} alt="" loading="lazy"/></div>
        <div className="related-book-copy">
          <p className="metadata">{tr(publication.category)} · {publication.pages} {tr('halaman')}</p>
          <h3>{publication.shortTitle}</h3><p>{tr(publication.highlights[0])}</p>
          <span>{tr('Baca publikasi')} <ArrowRight size={16} aria-hidden="true"/></span>
        </div>
      </Link>
    </article>
  );
}
