import { ArrowRight } from 'lucide-react';
import { tr } from '../features/language';
import { sitePath } from '../content/sitePath';
import { gallery } from '../content/gallery';
import { getPublication } from '../content/publications';
import { Link, type Navigate } from '../components/Link';
import { Eyebrow, PageHero, SectionHeading } from '../components/ui';
export function DocumentationPage({ navigate }: { navigate: Navigate }) {
  return (
    <>
      <PageHero
        eyebrow={tr("Kegiatan & dokumentasi")}
        photo={["kepala-kegiatan", 560, 900]}
        title={tr("Arsip organisasi")}
        intro={tr("Telusuri foto arsip, pernyataan sikap, dan gagasan yang menyertai perjalanan FORNAK.")}
      />
      <section className="container report-entry report-feature" aria-labelledby="report-2023-title"><div>
        <p className="minimal-kicker">{tr("Laporan kegiatan · 2023")}</p>
        <h2 id="report-2023-title">{tr("Silaturahmi Kebangsaan Umat Kristen se-Jawa Tengah")}</h2>
        <p>{tr("Menurut laporan kegiatan 2023, sebanyak 185 hamba Tuhan dari 50+ gereja dan organisasi Kristen hadir bersama 2.500+ siswa SMP/SMA/SMK se-Jawa Tengah dan 200+ mahasiswa.")}</p>
        <Link to="/publikasi/silaturahmi-kebangsaan-jawa-tengah-2023" navigate={navigate} className="minimal-text-link">{tr("Baca laporan lengkap")} <ArrowRight aria-hidden="true" /></Link></div><img src={getPublication('silaturahmi-kebangsaan-jawa-tengah-2023')!.cover} alt="Sampul laporan Silaturahmi Kebangsaan Jawa Tengah 2023" loading="lazy"/>
      </section>
      <div className="container archive-photo mp-wide"><figure><img src={sitePath("/assets/images/peserta-2023-1753.webp")} width="1753" height="680" alt="Peserta duduk bersama dalam dokumentasi kegiatan Jawa Tengah." /><figcaption>{tr("Dokumentasi dari laporan Silaturahmi Kebangsaan Umat Kristen se-Jawa Tengah 2023, halaman 4.")}</figcaption></figure></div><section className="documentation-feature section-space">
        <div className="container documentation-feature__grid">
          <figure>
            <img
              src={sitePath("/assets/images/komitmen-membangun-indonesia-1120.webp")}
              srcSet={[sitePath("/assets/images/komitmen-membangun-indonesia-640.webp 640w"), sitePath("/assets/images/komitmen-membangun-indonesia-1120.webp 1120w")].join(", ")}
              sizes="(max-width: 760px) 80vw, 36vw"
              alt="Komitmen FORNAK untuk berkontribusi membangun Indonesia yang lebih baik."
            />
          </figure>
          <div>
            <Eyebrow>{tr("Pernyataan FORNAK")}</Eyebrow>
            <h2>{tr("Komitmen membangun Indonesia yang lebih baik.")}</h2>
            <p>{tr("Materi ini menempatkan peran gereja, dialog lintas unsur bangsa, kepemimpinan berintegritas, sikap kritis, dan Indonesia sebagai rumah bersama sebagai bagian dari komitmen FORNAK.")}</p>
            
            <Link to="/galeri" navigate={navigate} className="button">{tr("Lihat seluruh arsip")}</Link>
          </div>
        </div>
      </section>
      <section className="archive-strip section-space--compact section-ivory">
        <div className="container">
          <SectionHeading
            eyebrow={tr("Pilihan arsip")}
            title={tr("Pernyataan, manifesto, dan infografik.")}
          />
          <div className="archive-grid">
            {gallery.slice(4, 10).map((item) => (
              <figure key={item.slug}>
                <img src={item.src} srcSet={item.srcSet} loading="lazy" alt={item.alt} />
                <figcaption><span>{tr(item.category)}</span>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
