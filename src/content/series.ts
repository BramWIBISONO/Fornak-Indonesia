import { sitePath } from './sitePath';

/** Seri slide yang pertama kali terbit di Facebook. Naskah teksnya ada di naskah/<slug>.txt. */
export type Series = {
  slug: string;
  title: string;
  author: string;
  date: string;
  topic: string;
  slides: number;
  /** Lebar dibagi tinggi slide. */
  ratio: number;
  source: string;
  summary: string;
};

const post = (fbid: string, set: string) => `https://www.facebook.com/photo/?fbid=${fbid}&set=pcb.${set}`;

export const series: Series[] = [
  {
    slug: 'pertumbuhan-tak-terasa',
    title: 'Ketika Pertumbuhan Tak Lagi Terasa Seperti Pertumbuhan',
    author: 'Hanny Setiawan',
    date: '2026-12-20',
    topic: 'Ekonomi',
    slides: 17,
    ratio: 0.8,
    source: post('122346531158238799', '122346531230238799'),
    summary: 'Dua belas angka dari Indonesia Economic Outlook 2027 karya LPEM FEB UI, dari nilai tukar rupiah sampai belanja daerah.',
  },
  {
    slug: 'ketahanan-ekonomi-melemah',
    title: 'Ketahanan Ekonomi Indonesia Sedang Melemah',
    author: 'INN Indonesia',
    date: '2026-12-09',
    topic: 'Ekonomi',
    slides: 20,
    ratio: 1,
    source: post('122344586882238799', '122344586918238799'),
    summary: 'Tiga indikator struktural yang perlu diperhatikan pemerintah dan investor, berdasarkan penilaian DBS Group Research.',
  },
  {
    slug: 'tubuh-kristus-hanya-satu',
    title: 'Tubuh Kristus Hanya Satu',
    author: 'Hanny Setiawan',
    date: '2026-12-05',
    topic: 'Teologi',
    slides: 17,
    ratio: 0.8,
    source: post('122343932426238799', '122343932540238799'),
    summary: 'Kesatuan gereja di tengah perbedaan tradisi, dibaca dari doa Yesus dalam Yohanes 17.',
  },
  {
    slug: 'peta-gerakan-pentakosta',
    title: 'Peta Gerakan Pentakosta Indonesia',
    author: 'Hanny Setiawan',
    date: '2026-12-05',
    topic: 'Sejarah gereja',
    slides: 20,
    ratio: 0.8,
    source: post('122343873950238799', '122343874070238799'),
    summary: 'Tujuh kota yang menandai awal gerakan Pentakosta di Nusantara, dari Temanggung sampai Batavia.',
  },
  {
    slug: 'one-heart',
    title: 'One Heart',
    author: 'Pdt. Dr. Hanny Setiawan',
    date: '2026-12-05',
    topic: 'Kepemimpinan',
    slides: 16,
    ratio: 0.8,
    source: post('122343822758238799', '122343822830238799'),
    summary: 'Tiga prinsip untuk membangun kesatuan hati: buka hati, hancurkan tembok, bangun jembatan.',
  },
];

export const seriesPath = (s: Series) => '/publikasi/seri/' + s.slug;
export const getSeries = (slug: string) => series.find((s) => s.slug === slug);
export const slideSrc = (s: Series, n: number, width: 640 | 1080) =>
  sitePath(`/assets/seri/${s.slug}/${String(n).padStart(2, '0')}-${width}.webp`);
export const slideSrcSet = (s: Series, n: number) => `${slideSrc(s, n, 640)} 640w, ${slideSrc(s, n, 1080)} 1080w`;
