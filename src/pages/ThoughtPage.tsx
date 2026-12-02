import { tr } from '../features/language';
import { THOUGHT_STUDIES } from '../content/thoughtStudies';
import { EditorialCover } from '../features/journal/EditorialCover';
import { Link, type Navigate } from '../components/Link';
import { PageHero } from '../components/ui';
export function ThoughtPage({ navigate }: { navigate: Navigate }) {
  return <><PageHero eyebrow={tr("Pemikiran & kajian")} artwork={<EditorialCover category="Sejarah & Transformasi"/>} title={tr("Gereja dalam kehidupan publik")} intro={tr("Dua kajian tentang suara kenabian, kekuasaan, dan tanggung jawab gereja bagi bangsa.")} />
    <section className="section-space container study-topics">{THOUGHT_STUDIES.map(study => <article key={study.slug}><p className="minimal-meta">{study.category}</p><h2>{study.title}</h2><p>{study.keyThesis}</p><details><summary>{tr("Pokok pembahasan")}</summary>{study.corePoints.map(point => <section key={point.heading}><h3>{point.heading}</h3><p>{point.description}</p></section>)}</details><Link to={'/publikasi/'+study.slug} navigate={navigate}>{tr("Baca publikasi lengkap →")}</Link></article>)}</section></>;
}
