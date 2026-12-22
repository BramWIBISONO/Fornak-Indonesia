import { tr } from '../features/language';
import { THOUGHT_STUDIES } from '../content/thoughtStudies';
import { Link, type Navigate } from '../components/Link';
import { PageHero } from '../components/ui';
export function ThoughtPage({ navigate }: { navigate: Navigate }) {
  return <><PageHero eyebrow={tr("Pemikiran & kajian")} photo={["kepala-pemikiran", 560, 960, "miring"]} title={tr("Gereja dalam kehidupan publik")} intro={tr("Dua kajian tentang suara kenabian, kekuasaan, dan tanggung jawab gereja bagi bangsa.")} />
    <section className="section-space container study-topics">{THOUGHT_STUDIES.map(study => <article key={study.slug}><p className="minimal-meta">{tr(study.category)}</p><h2>{tr(study.title)}</h2><p>{tr(study.keyThesis)}</p><details><summary>{tr("Pokok pembahasan")}</summary>{study.corePoints.map(point => <section key={point.heading}><h3>{tr(point.heading.replace(/^\d+\. /, ''))}</h3><p>{tr(point.description)}</p></section>)}</details><Link to={'/publikasi/'+study.slug} navigate={navigate}>{tr("Baca publikasi lengkap →")}</Link></article>)}</section></>;
}
