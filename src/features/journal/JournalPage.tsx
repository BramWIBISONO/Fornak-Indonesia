import { sitePath } from '../../content/sitePath';
import { ArrowUpRight } from 'lucide-react';
import { tr, useLocale } from '../language';
import { useEffect, useRef, useMemo, useState, type MouseEvent } from 'react';
import { innOpinions, innOpinionSource } from './innIndex';
import { getLocalArticle, localArticles } from './localArticles';
import type { LocalArticle } from './types';
import { PageHero } from '../../components/ui';
import './journal.css';

type Navigate = (path: string) => void;

const formatDate = (value?: string) => {
  if (!value) return tr('Naskah FORNAK');
  return new Intl.DateTimeFormat(document.documentElement.lang, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${value}T00:00:00`));
};

function InternalLink({
  to,
  navigate,
  children,
  className = '',
}: {
  to: string;
  navigate: Navigate;
  children: React.ReactNode;
  className?: string;
}) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(to);
  };
  return <a href={sitePath(to)} onClick={onClick} className={className}>{children}</a>;
}

/** Foto untuk tulisan yang punya gambar sendiri; tulisan lain tampil sebagai petak bermotif. */
const photos: Record<string, { name: string; widths: number[]; width: number; height: number }> = {
  'indonesia-memanggil-tiga-pilar-bangsa': { name: 'merah-putih-sungai', widths: [600, 900], width: 900, height: 1347 },
  'indonesia-di-dalam-tangan-tuhan': { name: 'doa-bersama', widths: [600, 880, 1320], width: 1320, height: 564 },
  'bangsa-yang-dahulu-menerima-kini-mengutus': { name: 'kepala-kegiatan', widths: [560, 900], width: 900, height: 903 },
};
const [lead, ...rest] = localArticles;
const essays = [...rest.filter((a) => photos[a.slug]), ...rest.filter((a) => !photos[a.slug])];

function EssayPhoto({ slug, sizes, eager }: { slug: string; sizes: string; eager?: boolean }) {
  const p = photos[slug];
  if (!p) return null;
  const src = (w: number) => sitePath(`/assets/images/${p.name}-${w}.webp`);
  return <img className={'jr-photo is-' + p.name} src={src(p.widths[p.widths.length - 1])} srcSet={p.widths.map((w) => `${src(w)} ${w}w`).join(', ')} sizes={sizes} width={p.width} height={p.height} loading={eager ? 'eager' : 'lazy'} alt="" />;
}

const PAGE = 24;
const years = Array.from(new Set(innOpinions.map((a) => a.date.slice(0, 4)))).sort().reverse();

export function JournalPage({ navigate }: { navigate: Navigate }) {
  const locale = useLocale();
  const [query, setQuery] = useState(() => new URLSearchParams(location.search).get('q') || '');
  const [year, setYear] = useState('');
  const [order, setOrder] = useState('new');
  const [visible, setVisible] = useState(PAGE);

  useEffect(() => {
    const url = new URL(location.href);
    if (query) url.searchParams.set('q', query); else url.searchParams.delete('q');
    history.replaceState(history.state, '', url);
  }, [query]);

  const matching = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('id-ID');
    return innOpinions.filter((a) => !term || `${a.title} ${tr(a.title)} ${a.author}`.toLocaleLowerCase('id-ID').includes(term));
  }, [query, locale]);
  const filtered = useMemo(() => matching
    .filter((a) => !year || a.date.startsWith(year))
    .sort((a, b) => order === 'title' ? tr(a.title).localeCompare(tr(b.title), locale) : order === 'old' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)),
  [matching, year, order, locale]);

  // Urutan judul tampil sebagai satu daftar; urutan tanggal dikelompokkan per tahun.
  const groups = useMemo(() => {
    const out: { year: string; items: typeof filtered }[] = [];
    for (const a of filtered.slice(0, visible)) {
      const y = order === 'title' ? '' : a.date.slice(0, 4);
      if (out[out.length - 1]?.year !== y) out.push({ year: y, items: [] });
      out[out.length - 1].items.push(a);
    }
    return out;
  }, [filtered, visible, order]);
  const dayMonth = (value: string) => new Intl.DateTimeFormat(document.documentElement.lang, order === 'title' ? { day: 'numeric', month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short' }).format(new Date(value + 'T00:00:00'));
  const meta = (a: LocalArticle) => [a.author, a.date && formatDate(a.date), `${a.readingTime} ${tr('menit baca')}`.replace(/ /g, '\u00a0')].filter(Boolean).join('\u00a0· ');

  return (
    <div className="journal-page">
      <PageHero
        photo={['misi-menyuarakan', 560, 880]}
        title={tr("Jurnal FORNAK")}
        intro={tr("Ruang untuk renungan kebangsaan, kajian publik, dan percakapan kritis yang mendorong gereja mengambil bagian dalam transformasi bangsa.")}
      >
        <div className="fn-actions">
          <a className="fn-btn fn-btn--light" href="#naskah-pilihan">{tr("Baca pilihan redaksi ↓")}</a>
          <a className="fn-link" href="#indeks-opini">{tr("Arsip opini")}</a>
        </div>
      </PageHero>

      <section id="naskah-pilihan" className="jr-essays" aria-labelledby="jr-essays-title">
        <div className="fn-wrap">
          <h2 id="jr-essays-title">{tr("Tulisan pilihan")}</h2>
          <article className="jr-lead">
            <div className="jr-lead__copy">
              <p className="jr-topic">{tr(lead.category)}</p>
              <h3><InternalLink to={`/jurnal/${lead.slug}`} navigate={navigate}>{tr(lead.title)}</InternalLink></h3>
              {lead.subtitle && <p className="jr-lead__deck">{tr(lead.subtitle)}</p>}
              <p>{tr(lead.summary)}</p>
              <p className="jr-meta">{meta(lead)}</p>
            </div>
            <EssayPhoto slug={lead.slug} sizes="(max-width: 760px) 100vw, 560px" eager />
          </article>
          <div className="jr-grid">
            {essays.map((a) => (
              <article key={a.slug} className={photos[a.slug] ? 'jr-card has-photo' : 'jr-card'}>
                {photos[a.slug] && <div className="jr-card__art"><EssayPhoto slug={a.slug} sizes="(max-width: 760px) 100vw, 640px" /></div>}
                <div className="jr-card__copy">
                  <p className="jr-topic">{tr(a.category)}</p>
                  <h3><InternalLink to={`/jurnal/${a.slug}`} navigate={navigate}>{tr(a.title)}</InternalLink></h3>
                  <p>{tr(a.summary)}</p>
                  <p className="jr-meta">{meta(a)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="indeks-opini" className="jr-archive" aria-labelledby="jr-archive-title">
        <div className="fn-wrap jr-archive__grid">
          <div className="jr-panel" role="search">
            <h2 id="jr-archive-title">{tr("Opini INN Indonesia")}</h2>
            <p>{tr("Baca seluruh naskah opini di sini, dengan kredit penulis dan tautan ke sumber asli.")}</p>
            <label>{tr("Cari judul atau penulis")}
              <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setVisible(PAGE); }} placeholder={tr("Contoh: demokrasi, gereja, Hanny")} />
            </label>
            <div className="jr-years" role="group" aria-label={tr("Tahun terbit")}>
              {['', ...years].map((y) => (
                <button type="button" key={y} aria-pressed={year === y} onClick={() => { setYear(y); setVisible(PAGE); }}>
                  {y || tr('Semua tahun')} <small>{y ? matching.filter((a) => a.date.startsWith(y)).length : matching.length}</small>
                </button>
              ))}
            </div>
            <label>{tr("Urutkan")}
              <select value={order} onChange={(e) => { setOrder(e.target.value); setVisible(PAGE); }}>
                <option value="new">{tr("Terbaru")}</option><option value="old">{tr("Terlama")}</option><option value="title">{tr("Judul A–Z")}</option>
              </select>
            </label>
            <a href={innOpinionSource} target="_blank" rel="noreferrer" className="fn-link">{tr("Buka kanal sumber")} <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>

          <div className="jr-list">
            <p role="status" className="jr-count">{filtered.length ? `${filtered.length} ${tr('artikel ditemukan')}` : tr('Tidak ada tulisan yang cocok.')}</p>
            {groups.map((g) => (
              <section key={g.year} aria-label={g.year || tr('Judul A–Z')}>
                {g.year && <h3 className="jr-year">{g.year}</h3>}
                <ol>
                  {g.items.map((a) => (
                    <li key={a.slug}>
                      <time dateTime={a.date}>{dayMonth(a.date)}</time>
                      <div>
                        <InternalLink to={'/jurnal/opini/' + a.slug} navigate={navigate}>{tr(a.title)}</InternalLink>
                        <span>{a.author} · {a.minutes} {tr('menit baca')}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
            {visible < filtered.length && (
              <button type="button" className="fn-btn" onClick={() => setVisible((n) => n + PAGE)}>{tr("Muat artikel berikutnya")} ({filtered.length - visible})</button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export function JournalArticlePage({ article, navigate }: { article: LocalArticle; navigate: Navigate }) {
  const locale=useLocale();
  const [showOriginal,setShowOriginal]=useState(false);
  const originalLanguage=article.language==='en'?'en':'id';
  const readingLanguage=showOriginal?originalLanguage:locale;
  const read=(text:string)=>showOriginal?text:tr(text);
  const sections=article.language==='bilingual'&&!showOriginal?article.sections.filter((_,i)=>locale==='en'?i===1:i===0):article.sections;
  const body = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLProgressElement>(null);
  useEffect(() => {
    const update = () => {
      if (!body.current || !bar.current) return;
      const rect = body.current.getBoundingClientRect();
      bar.current.value = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / rect.height));
    };
    update();
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [article.slug]);
  return (
    <article className="article-page"><progress className="read-progress" ref={bar} max="1" aria-label={tr("Progres membaca")} />
      <header className="article-hero" data-reveal>
        <div className="article-shell">
          <InternalLink to="/jurnal" navigate={navigate} className="article-back">{tr("Kembali ke Jurnal FORNAK")}</InternalLink>
          <p className="minimal-kicker">{tr(article.category)}</p>
          <h1 lang={readingLanguage}>{read(article.title)}</h1>
          {article.subtitle && <p className="article-hero__subtitle">{read(article.subtitle)}</p>}
          <div className="article-byline">
            <span>{article.author}</span>
            <span>{formatDate(article.date)}</span>
            <span>{article.readingTime} {tr("menit baca")}</span>
            {locale!==originalLanguage && <button className="original-toggle" aria-pressed={showOriginal} onClick={()=>setShowOriginal(!showOriginal)}>{tr(showOriginal?'Terjemahan artikel':'Naskah asli')}</button>}
          </div>
          {photos[article.slug] && <div className={'jr-cover is-' + photos[article.slug].name}><EssayPhoto slug={article.slug} sizes="(max-width: 1320px) 100vw, 1240px" eager /></div>}
        </div>
      </header>
      <div className="article-shell article-layout">
        <aside>
          <p>{tr("Gagasan utama")}</p>
          <strong>{tr(article.summary)}</strong>
          {sections.filter(s => s.heading).length > 1 && <nav aria-label={tr("Daftar isi")}><p>{tr("Dalam tulisan ini")}</p>{sections.map((s,i) => s.heading && <a key={i} href={'#bagian-'+i}>{read(s.heading)}</a>)}</nav>}
          <a href={'https://wa.me/?text='+encodeURIComponent(article.title+' '+window.location.href.split('#')[0])} target="_blank" rel="noreferrer">{tr("Bagikan via WhatsApp")}</a>
          <a href="https://instagram.com/fornak.id" target="_blank" rel="noreferrer">{tr("Ikuti @fornak.id")}</a>
        </aside>
        <div className="article-body" lang={readingLanguage} ref={body}>
          {sections.map((section, index) => (
            <section id={`bagian-${index}`} key={`${article.slug}-${index}`} data-reveal>
              {section.heading && <h2>{read(section.heading)}</h2>}
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{read(paragraph)}</p>)}
              {section.quote && <blockquote>{read(section.quote)}</blockquote>}
            </section>
          ))}
          <footer className="article-endnote">
            <p>{tr("Baca juga")}</p>{localArticles.filter(a => a.slug !== article.slug).slice(0,2).map(a => <InternalLink key={a.slug} navigate={navigate} to={`/jurnal/${a.slug}`}>{tr(a.title)}</InternalLink>)}
            <span>{article.author} · {formatDate(article.date)}</span>
          </footer>
        </div>
      </div>
    </article>
  );
}

export { getLocalArticle };
