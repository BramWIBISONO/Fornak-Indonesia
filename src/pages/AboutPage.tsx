import { ArrowRight } from 'lucide-react';
import { tr } from '../features/language';
import { sitePath } from '../content/sitePath';
import { organization } from '../content/organization';
import { MissionExplorer } from '../features/experience/MissionExplorer';
import { ProgramExplorer } from '../features/discovery/ProgramExplorer';
import { Link, type Navigate } from '../components/Link';
import { PageHero } from '../components/ui';

export function AboutPage({ navigate }: { navigate: Navigate }) {
  return (
    <>
      <PageHero
        eyebrow={tr('Tentang FORNAK')}
        photo={['doa-bersama', 880, 1320, 'segitiga', '3% 50%']}
        title={tr('Iman dan kebangsaan.')}
        intro={tr('Kenali komunitas relawan Kristen yang membangun ruang dialog dan pelayanan bagi Indonesia.')}
      />

      <div className="fn-wrap">
        <figure className="fn-bleed">
          <img
            src={sitePath('/assets/images/peserta-2023-1753.webp')}
            width={1753} height={680}
            alt={tr('Peserta Silaturahmi Kebangsaan di Jawa Tengah')}
          />
          <figcaption>{tr('Silaturahmi Kebangsaan Umat Kristen se-Jawa Tengah · Laporan 2023')}</figcaption>
        </figure>
      </div>

      <section id="identitas-fornak" className="fn-statement">
        <div className="fn-wrap fn-statement__grid">
          <p className="fn-label">{tr("Siapakah kami?")}</p>
          <div>
            <p className="fn-statement__text">{tr(organization.statement)}</p>
            <p className="fn-note">{tr("Sumber: materi profil resmi FORNAK Indonesia.")}</p>
          </div>
        </div>
      </section>

      <section className="fn-identity">
        <div className="fn-wrap fn-identity__grid">
          <img
            src={sitePath("/assets/images/fornak-logo-mark.webp")}
            width="200" height="200" loading="lazy"
            alt="Lambang resmi Forum Nasionalisme Kristen"
          />
          <div>
            <p className="fn-label">{tr("Identitas dan legalitas")}</p>
            <h2>{organization.fullName}</h2>
            <p>{organization.legalReference}</p>
            <Link to="/galeri" navigate={navigate} className="fn-link">{tr("Lihat arsip identitas resmi")} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <MissionExplorer />

      <section className="fn-section">
        <div className="fn-wrap">
          <header className="fn-sechead">
            <p className="fn-label">{tr("Program kerja")}</p>
            <h2>{tr("Enam ruang kerja FORNAK.")}</h2>
          </header>
          <ProgramExplorer />
        </div>
      </section>

      <section className="fn-timeline">
        <div className="fn-wrap">
          <h2 className="fn-timeline__title">{tr("Jejak organisasi")}</h2>
          <ol>
            <li>
              <span className="yr">2023</span>
              <div>
                <h3>{tr("Kegiatan komunitas")}</h3>
                <p>{tr("Progress Report FORNAK 2023 mencatat keterlibatan 185 hamba Tuhan dan lebih dari 50 gereja dan organisasi Kristen.")}</p>
              </div>
            </li>
            <li>
              <span className="yr">2024</span>
              <div>
                <h3>{tr("Legalitas perkumpulan")}</h3>
                <p>{organization.legalReference}</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="fn-cta">
        <div className="fn-wrap fn-cta__inner">
          <h2>{tr("Dialog dan kerja sama dengan FORNAK.")}</h2>
          <Link to="/kontak" navigate={navigate} className="fn-btn fn-btn--light">{tr("Hubungi sekretariat")} <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
