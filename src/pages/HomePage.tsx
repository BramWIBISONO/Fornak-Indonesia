import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import { tr } from '../features/language';
import { sitePath } from '../content/sitePath';
import { organization } from '../content/organization';
import { localArticles } from '../features/journal/localArticles';
import { ProgramExplorer } from '../features/discovery/ProgramExplorer';
import { WavingFlag } from '../features/experience/WavingFlag';
import { ImpactNumber } from '../features/experience/ImpactNumber';
import { MissionExplorer } from '../features/experience/MissionExplorer';
import { PublicationShelf } from '../features/experience/PublicationShelf';
import { SeriesRow } from '../features/series/SeriesRow';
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

/** Pernyataan organisasi: frasa kunci ditandai, tiap kata menyala saat pembaca menggulir. */
function Statement({ text }: { text: string }) {
  const pattern = new RegExp('(' + highlights.join('|') + ')', 'g');
  let n = 0;
  const words = (part: string) => part.split(/( )/).map((w) => w === ' ' || !w ? w : <span className="mp-word" style={{ '--n': n++ } as React.CSSProperties} key={n}>{w}</span>);
  return <>{text.split(pattern).map((part, i) => highlights.includes(part) ? <mark className="fn-hl" key={i}>{words(part)}</mark> : <Fragment key={i}>{words(part)}</Fragment>)}</>;
}

export function HomePage({ navigate }: { navigate: Navigate }) {
  const [lead, ...rest] = localArticles.slice(0, 5);
  const line1 = tr("Iman yang");
  const line2 = tr("bekerja untuk");
  const line3 = tr("Indonesia.");
  const n1 = line1.split(' ').length;
  const n2 = n1 + line2.split(' ').length;
  return (
    <div className="fn-home">
      <section className="fn-hero" aria-labelledby="opening-title">
        <div className="mp-stage" aria-hidden="true">
          <img className="mp-stage__bg" src={sitePath('/assets/images/hero-latar-1920.webp')} srcSet={[800, 1280, 1920].map((w) => sitePath(`/assets/images/hero-latar-${w}.webp`) + ` ${w}w`).join(', ')} sizes="(max-width: 960px) 160vw, 88vw" width="1920" height="1284" alt="" fetchPriority="high" />
          <WavingFlag />
        </div>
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
        </div>
      </section>

      <section className="fn-statement" data-reveal>
        <div className="fn-wrap fn-statement__grid">
          <p className="fn-label">{tr("Tentang FORNAK")}</p>
          <div>
            <p className="fn-statement__text mp-lit"><Statement text={tr(organization.statement)} /></p>
            <Link to="/tentang" navigate={navigate} className="fn-link">{tr("Kenali organisasi kami")} <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <MissionExplorer />

      <section id="program-kerja" className="mp-program" aria-labelledby="program-title">
        <ProgramExplorer title={tr("Program kerja FORNAK.")} titleId="program-title" />
      </section>

      <section className="mp-event" aria-labelledby="impact-title">
        <div className="fn-wrap mp-event__head">
          <header>
            <h2 id="impact-title">
              {tr("Silaturahmi Kebangsaan Umat Kristen se-Jawa Tengah").split(/(se-Jawa Tengah)/).map((part, i) => i === 1 ? <span className="mp-nowrap" key={i}>{part}</span> : part)}
            </h2>
            <p>{tr("Digelar di Holy Stadium, Semarang, bersama Yayasan Terang Bangsa dan didukung Badan Pembinaan Ideologi Pancasila (BPIP).")}</p>
            <Link to="/publikasi/silaturahmi-kebangsaan-jawa-tengah-2023" navigate={navigate} className="fn-btn fn-btn--light">
              {tr("Baca laporan kegiatan 2023 →").replace(' →', '')} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </header>
        </div>
        <div className="mp-event__pan">
        <img
          className="mp-event__photo"
          src={sitePath("/assets/images/peserta-2023-merah-1753.webp")}
          srcSet={[720, 1100, 1753].map((w) => sitePath(`/assets/images/peserta-2023-merah-${w}.webp`) + ` ${w}w`).join(", ")}
          sizes="(max-width: 760px) 260vw, 136vw" width="1753" height="680" loading="lazy"
          alt={tr("Peserta Silaturahmi Kebangsaan di Jawa Tengah")}
        />
        </div>
        <div className="fn-wrap">
          <dl className="mp-event__stats">
            {stats.map((s) => (
              <div key={s.value}>
                <dt><ImpactNumber value={s.value} /></dt>
                <dd>{tr(s.label)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mp-chair" data-reveal>
        <div className="mp-chair__grid">
          <div className="mp-chair__photo">
            <img src={sitePath('/assets/images/ketua-umum-728.webp')} width="716" height="1312" loading="lazy" alt={tr("Foto dari halaman sambutan Ketua Umum, laporan kegiatan 2023")} />
          </div>
          <blockquote>
            <p className="mp-lit"><Statement text={tr("“Kami percaya tali silaturahmi yang terjalin ini lebih dari sekadar ikatan persaudaraan satu bangsa, tetapi juga satu iman, satu hati, dan satu tujuan.”")} /></p>
            <footer><strong>Hanny Setiawan</strong>{tr("Ketua Umum FORNAK, sambutan laporan 2023")}</footer>
          </blockquote>
        </div>
      </section>

      <section className="mp-journal" aria-labelledby="journal-title" data-reveal>
        <div className="fn-wrap">
          <header className="mp-head">
            <h2 id="journal-title">{tr("Pilihan redaksi")}</h2>
            <Link to="/jurnal" navigate={navigate} className="fn-link">{tr("Semua tulisan →")}</Link>
          </header>
          <div className="mp-journal__grid">
            <article className="mp-lead">
              <div className="mp-lead__art"><img src={sitePath('/assets/images/merah-putih-sungai-900.webp')} width="900" height="1347" loading="lazy" alt="" /></div>
              <h3><Link to={'/jurnal/' + lead.slug} navigate={navigate}>{tr(lead.title)}</Link></h3>
              <p>{tr(lead.summary)}</p>
              <p className="mp-meta">{lead.author}, {lead.readingTime} {tr("menit baca")}</p>
            </article>
            <ul className="mp-rows">
              {rest.map((a) => (
                <li key={a.slug}>
                  <h3><Link to={'/jurnal/' + a.slug} navigate={navigate}>{tr(a.title)}</Link></h3>
                  <p className="mp-meta">{tr(a.category)}, {a.readingTime} {tr("menit baca")}</p>
                  <ArrowRight size={20} aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mp-seri-lain mp-seri-lain--home" aria-labelledby="seri-title">
        <div className="fn-wrap mp-head">
          <h2 id="seri-title">{tr("Seri slide terbaru")}</h2>
          <Link to="/publikasi" navigate={navigate} className="fn-link">{tr("Semua publikasi")} <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <SeriesRow navigate={navigate} />
      </section>

      <PublicationShelf navigate={navigate} />
      <JoinForum />
    </div>
  );
}
