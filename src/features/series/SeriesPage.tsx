import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, type Navigate } from '../../components/Link';
import { seriesPath, slideSrc, slideSrcSet, type Series } from '../../content/series';
import { tr, useLocale } from '../language';
import { SeriesRow } from './SeriesRow';

const naskah = import.meta.glob<string>('../../content/naskah/*.txt', { query: '?raw', import: 'default' });

/** Naskah memakai penanda sederhana per baris: "## " subjudul, "> " kutipan, "- " butir, "1. " urutan. */
function Naskah({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const lines = text.split(/\r?\n/).filter(Boolean);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const mark = line.startsWith('- ') ? '- ' : line.startsWith('1. ') ? '1. ' : '';
    if (mark) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith(mark)) items.push(lines[i++].slice(mark.length));
      i--;
      const List = mark === '- ' ? 'ul' : 'ol';
      out.push(<List key={i}>{items.map((item) => <li key={item}>{item}</li>)}</List>);
    } else if (line.startsWith('## ')) out.push(<h3 key={i}>{line.slice(3)}</h3>);
    else if (line.startsWith('> ')) out.push(<blockquote key={i}><p>{line.slice(2)}</p></blockquote>);
    else out.push(<p key={i}>{line}</p>);
  }
  return <>{out}</>;
}

export function SeriesPage({ item, navigate }: { item: Series; navigate: Navigate }) {
  const locale = useLocale();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [text, setText] = useState('');

  useEffect(() => {
    let current = true;
    void naskah[`../../content/naskah/${item.slug}.txt`]?.().then((t) => { if (current) setText(t); });
    return () => { current = false; };
  }, [item.slug]);

  const go = (n: number) => {
    const el = track.current;
    const slide = el?.children[Math.max(0, Math.min(item.slides - 1, n))] as HTMLElement | undefined;
    if (!el || !slide) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2, behavior: calm ? 'instant' : 'smooth' });
  };
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const middle = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let gap = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const slide = c as HTMLElement;
      const d = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - middle);
      if (d < gap) { gap = d; best = i; }
    });
    setActive(best);
  };
  const onKey = (e: KeyboardEvent) => {
    const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: item.slides - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to);
  };

  const day = new Date(item.date + 'T00:00:00').toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <section className="mp-putar" aria-labelledby="seri-title">
        <div className="fn-wrap mp-putar__head">
          <div>
            <Link to="/publikasi" navigate={navigate} className="fn-link"><ArrowLeft size={16} aria-hidden="true" /> {tr('Publikasi')}</Link>
            <h1 id="seri-title">{tr(item.title)}</h1>
          </div>
          <div>
            <p>{tr(item.summary)}</p>
            <p className="mp-putar__by"><strong>{item.author}</strong>, <time dateTime={item.date}>{day}</time></p>
          </div>
        </div>
        <div className="mp-putar__track" ref={track} tabIndex={0} role="region" aria-label={tr('Slide, geser atau pakai tombol panah')} onScroll={onScroll} onKeyDown={onKey} style={{ '--rasio': item.ratio } as React.CSSProperties}>
          {Array.from({ length: item.slides }, (_, i) => (
            <img
              key={i} src={slideSrc(item, i + 1, 1080)} srcSet={slideSrcSet(item, i + 1)}
              sizes="(max-width: 760px) 84vw, 620px" width={1080} height={Math.round(1080 / item.ratio)}
              className={i === active ? 'is-on' : ''} loading={i < 3 ? 'eager' : 'lazy'} decoding="async"
              alt={`${tr('Slide')} ${i + 1}`} onClick={() => i !== active && go(i)}
            />
          ))}
        </div>
        <div className="fn-wrap mp-putar__bar">
          <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label={tr('Slide sebelumnya')}><ArrowLeft aria-hidden="true" /></button>
          <p aria-live="polite"><strong>{active + 1}</strong> / {item.slides}</p>
          <button type="button" onClick={() => go(active + 1)} disabled={active === item.slides - 1} aria-label={tr('Slide berikutnya')}><ArrowRight aria-hidden="true" /></button>
          <span className="mp-putar__line" aria-hidden="true"><i style={{ transform: `scaleX(${(active + 1) / item.slides})` }} /></span>
          <a className="fn-link" href="#naskah">{tr('Baca sebagai teks')}</a>
          <a className="fn-link" href={item.source} target="_blank" rel="noreferrer">{tr('Unggahan asli di Facebook')}</a>
        </div>
      </section>

      <section className="mp-naskah" id="naskah" aria-labelledby="naskah-title">
        <div className="fn-wrap">
          <header>
            <h2 id="naskah-title">{tr('Isi seri dalam teks')}</h2>
            {locale !== 'id' && <p>{tr('Naskah ini ditulis dalam bahasa Indonesia.')}</p>}
          </header>
          <div className="mp-naskah__body" lang="id"><Naskah text={text} /></div>
        </div>
      </section>

      <section className="mp-seri-lain" aria-labelledby="seri-lain-title">
        <div className="fn-wrap mp-head"><h2 id="seri-lain-title">{tr('Seri lainnya')}</h2></div>
        <SeriesRow navigate={navigate} except={item.slug} />
      </section>
    </>
  );
}
