import { tr } from '../features/language';
import { organization } from '../content/organization';
import { Link, type Navigate } from './Link';
import { Wordmark } from './Wordmark';

export function Footer({ navigate }: { navigate: Navigate }) {
  return (
    <footer className="fn-footer">
      <div className="fn-wrap fn-footer__lead">
        <p className="fn-footer__motto">
          {tr("Bagi Tuhan,")} <em>{tr("bagi Indonesia.")}</em>
        </p>
        <div className="fn-footer__id">
          <Wordmark inverse />
          <p>{tr(organization.statement)}</p>
        </div>
      </div>

      <div className="fn-wrap fn-footer__cols">
        <div>
          <h2>{tr("Organisasi")}</h2>
          <Link to="/tentang" navigate={navigate}>{tr("Tentang FORNAK")}</Link>
          <Link to="/kegiatan" navigate={navigate}>{tr("Dokumentasi")}</Link>
          <Link to="/kontak" navigate={navigate}>{tr("Kontak")}</Link>
        </div>
        <div>
          <h2>{tr("Pengetahuan")}</h2>
          <Link to="/pemikiran" navigate={navigate}>{tr("Pemikiran & Kajian")}</Link>
          <Link to="/jurnal" navigate={navigate}>{tr("Jurnal FORNAK")}</Link>
          <Link to="/publikasi" navigate={navigate}>{tr("Publikasi")}</Link>
          <Link to="/galeri" navigate={navigate}>{tr("Galeri")}</Link>
        </div>
        <div>
          <h2>{tr("Sekretariat Resmi")}</h2>
          <p><strong>{tr("Alamat:")}</strong> {organization.address}</p>
          <a href={`mailto:${organization.email}`}>{organization.email}</a>
          <a href={organization.adminWhatsApp}>WhatsApp {organization.adminPhone}</a>
          <a href={organization.instagram} target="_blank" rel="noreferrer">Instagram {organization.instagramHandle}</a>
        </div>
      </div>

      <div className="fn-wrap fn-footer__base">
        <span>© 2026 FORNAK Indonesia</span>
        <span>AHU-0001708.AH.01.07.Tahun 2024</span>
      </div>
    </footer>
  );
}
