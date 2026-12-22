import { useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { tr } from '../features/language';
import { publications } from '../content/publications';
import { Link, type Navigate } from '../components/Link';
import { PageHero } from '../components/ui';
import { SeriesRow } from '../features/series/SeriesRow';

export function PublicationsPage({ navigate }: { navigate: Navigate }) {
  const [query, setQuery] = useState('');
  const matches = publications.filter((p) =>
    [p.title, p.category, p.author].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <PageHero
        eyebrow={tr("Publikasi FORNAK")}
        title={tr("Perpustakaan digital")}
        art={<div className="mp-fan" aria-hidden="true">{[publications[2], publications[1], publications[0]].map((p) => <img key={p.slug} src={p.cover} width={480} height={p.coverHeightAt480} alt="" />)}</div>}
        intro={tr("Baca dan unduh kajian FORNAK tentang gereja, kekuasaan, dan kehidupan berbangsa.")}
      />

      <section id="koleksi" className="fn-section fn-section--tight">
        <div className="fn-wrap">
          <div className="fn-catalog__bar">
            <label className="fn-search">
              <span>{tr("Cari publikasi")}</span>
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tr("Judul, topik, atau penulis")} />
            </label>
            <p role="status">
              {matches.length} {tr("publikasi")} · {tr("PDF asli · Akses terbuka")}
            </p>
          </div>

          {matches.length === 0 && <p>{tr("Belum ada publikasi yang cocok. Coba kata lain.")}</p>}

          <div className="fn-catalog">
            {matches.map((publication, index) => (
              <article key={publication.slug}>
                <Link navigate={navigate} to={'/publikasi/' + publication.slug} className="fn-catalog__cover">
                  <img
                    src={publication.cover}
                    srcSet={publication.coverSrcSet}
                    width={480} height={publication.coverHeightAt480}
                    sizes="(max-width: 760px) 60vw, 280px"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    alt={`Sampul ${publication.title}`}
                  />
                </Link>
                <div className="fn-catalog__body">
                  <p className="fn-label">{tr(publication.category)} · {publication.pages} {tr("halaman ·")} {publication.fileSize}</p>
                  <h2><Link to={'/publikasi/' + publication.slug} navigate={navigate}>{publication.title}</Link></h2>
                  {publication.author && <p className="fn-catalog__by">{publication.author}</p>}
                  <p>{tr(publication.summary)}</p>
                  <div className="fn-actions">
                    <Link to={`/publikasi/${publication.slug}`} navigate={navigate} className="fn-btn">{tr("Baca publikasi")} <ArrowRight size={17} aria-hidden="true" /></Link>
                    <a href={publication.pdf} className="fn-link" download><Download size={16} aria-hidden="true" /> {tr("Unduh PDF")}</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="seri" className="mp-seri-lain" aria-labelledby="seri-title">
        <div className="fn-wrap mp-head">
          <h2 id="seri-title">{tr("Seri slide")}</h2>
          <p>{tr("Bacaan singkat yang bisa digeser, lengkap dengan naskah teksnya.")}</p>
        </div>
        <SeriesRow navigate={navigate} />
      </section>
    </>
  );
}
