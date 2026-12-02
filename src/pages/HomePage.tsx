import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import { tr } from '../features/language';
import { sitePath } from '../content/sitePath';
import { organization } from '../content/organization';
import { localArticles } from '../features/journal/localArticles';
import { EditorialCover } from '../features/journal/EditorialCover';
import { ProgramExplorer } from '../features/discovery/ProgramExplorer';
import { ImpactNumber } from '../features/experience/ImpactNumber';
import { MissionExplorer } from '../features/experience/MissionExplorer';
import { PublicationShelf } from '../features/experience/PublicationShelf';
import { ArchiveSpread } from '../features/experience/ArchiveSpread';
import { JoinForum } from '../features/experience/JoinForum';
import { Link, type Navigate } from '../components/Link';

const stats = [
  { value: '185', label: 'Hamba Tuhan terlibat' },
  { value: '50+', label: 'Gereja dan organisasi Kristen' },
  { value: '2.500+', label: 'Siswa SMP/SMA/SMK se-Jawa Tengah' },
  { value: '200+', label: 'Mahasiswa dari Semarang, Yogyakarta, dan Jawa Tengah' },
];

/** Memecah kalimat menjadi kata-kata yang muncul bergantian dari bawah. */
function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span className="fn-w">
            <span style={{ '--i': i + offset } as React.CSSProperties}>{word}</span>
          </span>{' '}
        </Fragment>
      ))}
    </>
  );
}

const highlights = ['Kerajaan Surga', 'Pancasila, UUD 1945, dan Bhinneka Tunggal Ika', 'Kingdom of Heaven'];

/** Menandai frasa kunci pada pernyataan organisasi (hanya jika frasa itu ada pada teks yang tampil). */
function Highlighted({ text }: { text: string }) {
  const pattern = new RegExp('(' + highlights.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'g');
  return (
    <>
      {text.split(pattern).map((part, i) =>
        highlights.includes(part) ? <mark className="fn-hl" key={i}>{part}</mark> : part,
      )}
    </>
  );
}

const ticker = ['Bagi Tuhan, Bagi Indonesia', 'Menyatukan', 'Menyuarakan', 'Menggerakkan'];

export function HomePage({ navigate }: { navigate: Navigate }) {
  const [lead, ...rest] = localArticles.slice(0, 3);
  const line1 = tr("Iman yang");
  const line2 = tr("bekerja untuk");
  const line3 = tr("Indonesia.");
  const n1 = line1.split(' ').length;
  const n2 = n1 + line2.split(' ').length;
  return (
    <div className="fn-home">
      <section className="fn-hero" aria-labelledby="opening-title">
        <img className="fn-hero__wm" src={sitePath('/assets/images/fornak-logo-mark.webp')} alt="" aria-hidden="true" width="600" height="600" />
        <div className="fn-wrap fn-hero__grid">
          <div className="fn-hero__copy">
            <p className="fn-label">Forum Nasionalisme Kristen Indonesia</p>
            <h1 id="opening-title" aria-label={`${line1} ${line2} ${line3}`}>
              <span aria-hidden="true">
                <Words text={line1} /><Words text={line2} offset={n1} />
                <em><Words text={line3} offset={n2} /></em>
              </span>
            </h1>
            <p className="fn-hero__lead">
              {tr("Kami mempertemukan warga Kristen dari berbagai latar untuk berdialog, menyuarakan keadilan, dan mengambil bagian dalam kehidupan bangsa.")}
            </p>
            <div className="fn-actions">
              <a href="#bergabung" className="fn-btn">{tr("Bergabung dengan FORNAK")} <ArrowRight size={18} aria-hidden="true" /></a>
              <Link to="/jurnal" navigate={navigate} className="fn-link">{tr("Jelajahi Jurnal")} <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <ArchiveSpread />
        </div>
        <div className="fn-wrap">
          <dl className="fn-facts">
            <div><dt>{tr("Semboyan")}</dt><dd>{tr(organization.tagline)}</dd></div>
            <div><dt>{tr("Sekretariat")}</dt><dd>Surakarta, Jawa Tengah</dd></div>
            <div><dt>{tr("Badan hukum")}</dt><dd>AHU-0001708.AH.01.07.Tahun 2024</dd></div>
          </dl>
        </div>
      </section>

      <div className="fn-marquee" aria-hidden="true">
        <div className="fn-marquee__track">
          {[0, 1].map((copy) => (
            <div className="fn-marquee__set" key={copy}>
              {ticker.map((t) => (
                <span key={t}>{tr(t)}<i /></span>
              ))}
              {ticker.map((t) => (
                <span key={t + '2'}>{tr(t)}<i /></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="fn-statement" data-reveal>
        <div className="fn-wrap fn-statement__grid">
          <p className="fn-label">{tr("Tentang FORNAK")}</p>
          <div>
            <p className="fn-statement__text"><Highlighted text={tr(organization.statement)} /></p>
            <Link to="/tentang" navigate={navigate} className="fn-link">{tr("Kenali organisasi kami")} <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <MissionExplorer />

      <section id="program-kerja" className="fn-section" aria-labelledby="program-title" data-reveal>
        <div className="fn-wrap">
          <header className="fn-sechead">
            <p className="fn-label">{tr("Program")}</p>
            <h2 id="program-title">{tr("Program kerja FORNAK.")}</h2>
          </header>
          <ProgramExplorer />
        </div>
      </section>

      <section className="fn-impact" aria-labelledby="impact-title" data-reveal>
        <div className="fn-wrap">
          <header className="fn-impact__head">
            <div>
              <p className="fn-label">{tr("Jejak kerja 2023")}</p>
              <h2 id="impact-title">{tr("Silaturahmi Kebangsaan Umat Kristen se-Jawa Tengah")}</h2>
            </div>
            <p>{tr("Progress Report 2023 mencatat kehadiran hamba Tuhan, pelajar, dan mahasiswa dalam silaturahmi ini.")}</p>
          </header>
          <figure className="fn-impact__photo">
            <img
              src={sitePath("/assets/images/peserta-laporan-2023.webp")}
              width="1250" height="605"
              alt="Peserta duduk berderet dalam dokumentasi Silaturahmi Kebangsaan."
              loading="lazy"
            />
            <figcaption>{tr("Silaturahmi Kebangsaan Umat Kristen se-Jawa Tengah · Laporan 2023")}</figcaption>
          </figure>
          <dl className="fn-impact__stats">
            {stats.map((s) => (
              <div key={s.value}>
                <dt><ImpactNumber value={s.value} /></dt>
                <dd>{tr(s.label)}</dd>
              </div>
            ))}
          </dl>
          <p className="fn-impact__source">
            <Link to="/publikasi/silaturahmi-kebangsaan-jawa-tengah-2023" navigate={navigate} className="fn-link">
              {tr("Baca laporan kegiatan 2023 →")}
            </Link>
          </p>
        </div>
      </section>

      <section className="fn-journal" aria-labelledby="journal-title" data-reveal>
        <div className="fn-wrap">
          <header className="fn-journal__head">
            <div>
              <p className="fn-label">{tr("Jurnal FORNAK")}</p>
              <h2 id="journal-title">{tr("Pilihan redaksi")}</h2>
            </div>
            <Link to="/jurnal" navigate={navigate} className="fn-link">{tr("Semua tulisan →")}</Link>
          </header>
          <div className="fn-journal__grid">
            {lead && (
              <article className="fn-journal__lead">
                <div className="fn-journal__art"><EditorialCover category={lead.category} title={lead.title} /></div>
                <p className="fn-label">{tr(lead.category)}</p>
                <h3><Link to={'/jurnal/' + lead.slug} navigate={navigate}>{tr(lead.title)}</Link></h3>
                <p>{tr(lead.summary)}</p>
                <small>{lead.author} · {lead.readingTime} {tr("menit baca")}</small>
              </article>
            )}
            <div className="fn-journal__list">
              {rest.map((a) => (
                <article key={a.slug}>
                  <div className="fn-journal__thumb"><EditorialCover category={a.category} title={a.title} /></div>
                  <div>
                    <p className="fn-label">{tr(a.category)}</p>
                    <h3><Link to={'/jurnal/' + a.slug} navigate={navigate}>{tr(a.title)}</Link></h3>
                    <p>{tr(a.summary)}</p>
                    <small>{a.author} · {a.readingTime} {tr("menit baca")}</small>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PublicationShelf navigate={navigate} />
      <JoinForum />
    </div>
  );
}
