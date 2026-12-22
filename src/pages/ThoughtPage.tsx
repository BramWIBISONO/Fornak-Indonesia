import { ArrowRight } from 'lucide-react';
import { tr } from '../features/language';
import { THOUGHT_STUDIES } from '../content/thoughtStudies';
import { getPublication } from '../content/publications';
import { Link, type Navigate } from '../components/Link';
import { PageHero } from '../components/ui';

export function ThoughtPage({ navigate }: { navigate: Navigate }) {
  return (
    <>
      <PageHero eyebrow={tr("Pemikiran & kajian")} photo={["kepala-pemikiran", 560, 960, "miring"]} title={tr("Gereja dalam kehidupan publik")} intro={tr("Dua kajian tentang suara kenabian, kekuasaan, dan tanggung jawab gereja bagi bangsa.")} />
      {THOUGHT_STUDIES.map((study) => {
        const book = getPublication(study.slug);
        return (
          <article className="mp-study" key={study.slug}>
            <div className="fn-wrap mp-study__grid">
              {book && (
                <div className="mp-book__cover">
                  <img className="mp-book__page" src={book.firstPage} width={640} height={907} loading="lazy" alt="" />
                  <img className="mp-book__front" src={book.cover} srcSet={book.coverSrcSet} sizes="(max-width: 760px) 70vw, 420px" width={480} height={book.coverHeightAt480} loading="lazy" alt="" />
                </div>
              )}
              <div>
                <p className="mp-study__topic">{tr(study.category)}</p>
                <h2>{tr(study.title)}</h2>
                <p className="mp-study__thesis">{tr(study.keyThesis)}</p>
                <Link to={'/publikasi/' + study.slug} navigate={navigate} className="fn-btn">{tr("Baca publikasi lengkap →").replace(' →', '')} <ArrowRight size={18} aria-hidden="true" /></Link>
                <details>
                  <summary>{tr("Pokok pembahasan")}</summary>
                  {study.corePoints.map((point) => (
                    <section key={point.heading}>
                      <h3>{tr(point.heading.replace(/^\d+\. /, ''))}</h3>
                      <p>{tr(point.description)}</p>
                    </section>
                  ))}
                </details>
              </div>
            </div>
          </article>
        );
      })}
    </>
  );
}
