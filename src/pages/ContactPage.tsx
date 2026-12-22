import { FileCheck2, Globe2, Phone, ShieldCheck } from 'lucide-react';
import { tr } from '../features/language';
import { organization } from '../content/organization';
import { JoinForum } from '../features/experience/JoinForum';
import { Eyebrow, PageHero } from '../components/ui';
export function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={tr("Kontak & Kesekretariatan")}
        photo={["kepala-kontak", 560, 960, "miring", "50% 100%"]}
        title={tr("Hubungi FORNAK")}
        intro={tr("Hubungi admin FORNAK untuk informasi organisasi, kerja sama, publikasi, dan korespondensi kelembagaan.")}
      />
      <section className="contact-section section-space">
        <div className="container contact-grid">
          <div>
            <Eyebrow>{tr("Sekretariat FORNAK")}</Eyebrow>
            <h2>{tr("Hubungi kami")}</h2>
            <p>{tr("FORNAK Indonesia mengutamakan integritas dan kejelasan informasi publik. Gunakan kanal di bawah ini agar pertanyaan dan usulan kolaborasi diterima oleh pihak yang tepat.")}</p>
            <div className="contact-features">
              <div className="feature-item">
                <Phone size={20} className="feature-icon" />
                <div>
                  <strong>{tr("Admin FORNAK")}</strong>
                  <p><a href={organization.adminWhatsApp} target="_blank" rel="noreferrer">{organization.adminPhone}</a></p>
                </div>
              </div>
              <div className="feature-item">
                <Globe2 size={20} className="feature-icon" />
                <div>
                  <strong>Instagram</strong>
                  <p><a href={organization.instagram} target="_blank" rel="noreferrer">{organization.instagramHandle}</a></p>
                </div>
              </div>
              <div className="feature-item">
                <ShieldCheck size={20} className="feature-icon" />
                <div>
                  <strong>{tr("Terdaftar di Kemenkumham RI")}</strong>
                  <p>{tr("Badan hukum sah dengan nomor AHU resmi.")}</p>
                </div>
              </div>
              <div className="feature-item">
                <FileCheck2 size={20} className="feature-icon" />
                <div>
                  <strong>{tr("Dokumen & Publikasi Terverifikasi")}</strong>
                  <p>{tr("Kajian dan manifesto diterbitkan dengan integritas editorial.")}</p>
                </div>
              </div>
            </div>
          </div>
          <aside className="verification-panel">
            
            <h2>{tr("Identitas Resmi Organisasi")}</h2>
            <dl>
              <div><dt>{tr("Nama Lengkap")}</dt><dd>{organization.fullName}</dd></div>
              <div><dt>{tr("Singkatan")}</dt><dd>{organization.name}</dd></div>
              <div><dt>{tr("Semboyan")}</dt><dd><em>"{organization.tagline}"</em></dd></div>
              <div><dt>{tr("Status Badan Hukum")}</dt><dd>{organization.legalReference}</dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${organization.email}`}>{organization.email}</a></dd></div>
              <div><dt>{tr("Admin WhatsApp")}</dt><dd><a href={organization.adminWhatsApp} target="_blank" rel="noreferrer">{organization.adminPhone}</a></dd></div>
            </dl>
          </aside>
        </div>
      </section>
      <JoinForum/>

    </>
  );
}
