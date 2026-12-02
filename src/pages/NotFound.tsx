import { tr } from '../features/language';
import { Link, type Navigate } from '../components/Link';
import { Eyebrow } from '../components/ui';
export function NotFound({ navigate }: { navigate: Navigate }) {
  return (
    <section className="not-found section-space">
      <div className="container">
        <Eyebrow>404</Eyebrow>
        <h1>{tr("Halaman tidak ditemukan.")}</h1>
        <p>{tr("Alamat yang Anda buka tidak tersedia dalam struktur situs FORNAK.")}</p>
        <Link to="/" navigate={navigate} className="button">{tr("Kembali ke beranda")}</Link>
      </div>
    </section>
  );
}
