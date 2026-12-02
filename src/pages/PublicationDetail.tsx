import { Suspense, lazy } from 'react';
import { ArrowRight, Download, ExternalLink, FileText } from 'lucide-react';
import { tr } from '../features/language';
import { publications, type Publication } from '../content/publications';
import { Link, type Navigate } from '../components/Link';
import { Eyebrow } from '../components/ui';
import { PublicationCard } from '../components/PublicationCard';
const PdfReader = lazy(() => import('../features/PdfReader'));

export function PublicationDetail({ publication, navigate }: { publication: Publication; navigate: Navigate }) {
  return (
    <>
      <section className="publication-hero section-ivory">
        <div className="container breadcrumb" aria-label="Breadcrumb">
          <Link to="/" navigate={navigate}>{tr("Beranda")}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/publikasi" navigate={navigate}>{tr("Publikasi")}</Link>
          <span aria-hidden="true">/</span>
          <span>{publication.shortTitle}</span>
        </div>
        <div className="container publication-hero__grid">
          <figure>
            <img
              src={publication.cover}
              srcSet={publication.coverSrcSet}
              sizes="(max-width: 760px) 76vw, 32vw"
              alt={`Sampul ${publication.title}`}
            />
          </figure>
          <div>
            <Eyebrow>{tr(publication.category)}</Eyebrow>
            <h1>{publication.title}</h1>
            {publication.author ? (
              <p className="publication-author">
                <strong>{publication.author}</strong>
                {publication.affiliation && <span>{publication.affiliation}</span>}
              </p>
            ) : (
              <p className="publication-author"><span>{tr("Penulis tidak dicantumkan pada naskah.")}</span></p>
            )}
            <div className="document-facts">
              <span><FileText aria-hidden="true" /> {publication.pages} {tr("halaman")}</span>
              <span>PDF · {publication.fileSize}</span>
            </div>
            <div className="button-row">
              <a className="button" href="#pembaca-dokumen">{tr("Baca dokumen")}</a>
              <a className="download-link" href={publication.pdf} download>
                <Download aria-hidden="true" /> {tr("Unduh PDF asli")}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="publication-summary section-space--compact">
        <div className="container publication-summary__grid">
          <div>
            <Eyebrow>{tr("Ringkasan editorial")}</Eyebrow>
            <h2>{tr("Gagasan utama")}</h2>
          </div>
          <div>
            <p className="lead-paragraph">{tr(publication.summary)}</p>
            <ul className="highlight-list">
              {publication.highlights.map((highlight) => (
                <li key={highlight}>{tr(highlight)}</li>
              ))}
            </ul>

          </div>
        </div>
      </section>

      <section id="pembaca-dokumen" className="reader-section section-space--compact section-dark">
        <div className="container reader-heading">
          <div>
            <Eyebrow>{tr("Pembaca dokumen")}</Eyebrow>
            <h2>{publication.shortTitle}</h2>
          </div>
          <a href={publication.pdf} target="_blank" rel="noreferrer" className="text-link text-link--light">
            <ExternalLink aria-hidden="true" /> {tr("Buka PDF asli")}</a>
        </div>
        <div className="container reader-frame">
          <Suspense fallback={<p>{tr("Memuat pembaca PDF…")}</p>}><PdfReader key={publication.slug} url={publication.pdf} title={publication.shortTitle} /></Suspense>
        </div>
      </section>

      <section className="related-reading" id="bacaan-terkait">
        <div className="container">
          <header><h2>{tr("Bacaan terkait")}</h2><Link to="/publikasi" navigate={navigate}>{tr("Semua publikasi")} <ArrowRight size={16}/></Link></header>
          <div className="related-reading-grid">
            {publications
              .filter((item) => item.slug !== publication.slug)
              .map((item) => (
                <PublicationCard key={item.slug} publication={item} navigate={navigate} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
