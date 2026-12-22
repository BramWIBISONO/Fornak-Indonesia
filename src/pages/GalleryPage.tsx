import { type RefObject, useEffect, useMemo, useRef, useState } from 'react';
import { Eye, Search, X } from 'lucide-react';
import { tr } from '../features/language';
import { gallery, type GalleryItem } from '../content/gallery';
import { PageHero } from '../components/ui';
export function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const tileRef = useRef<HTMLButtonElement>(null);
  useEffect(()=>{if(activeIndex===null)tileRef.current?.focus({preventScroll:true})},[activeIndex]);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(gallery.map((g) => g.category)));
    return ['Semua', ...cats];
  }, []);

  const filtered = useMemo(() => {
    let list = gallery;
    if (selectedCategory !== 'Semua') {
      list = list.filter((item) => item.category === selectedCategory);
    }
    const value = query.trim().toLocaleLowerCase('id');
    if (!value) return list;
    return list.filter((item) =>
      `${item.title} ${item.category}`.toLocaleLowerCase('id').includes(value),
    );
  }, [query, selectedCategory]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') {
        setActiveIndex((index) => (index === null ? null : (index + 1) % filtered.length));
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((index) =>
          index === null ? null : (index - 1 + filtered.length) % filtered.length,
        );
      }
    };
    document.body.classList.add('modal-open');
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, filtered.length]);

  const active = activeIndex === null ? null : filtered[activeIndex];

  return (
    <>
      <PageHero
        eyebrow={tr("Galeri & Arsip Visual")}
        photo={["kepala-tentang", 560, 774]}
        title={tr("Dokumentasi Visual & Pernyataan Publik")}
        intro={tr("Telusuri manifesto, pernyataan sikap, dan materi visual FORNAK menurut topik.")}
      />
      <section className="gallery-section section-space">
        <div className="container">
          <div className="gallery-toolbar">
            <label className="gallery-search">
              <Search aria-hidden="true" />
              <span className="sr-only">{tr("Cari arsip visual")}</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={tr("Cari berdasarkan judul atau topik...")}
              />
            </label>
            <div className="category-chips" role="group" aria-label={tr("Filter kategori arsip")}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  aria-pressed={selectedCategory === cat}
                  type="button"
                  className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="gallery-meta-bar">
            <p className="gallery-count" aria-live="polite">{tr("Menampilkan")} <strong>{filtered.length}</strong> {tr("arsip visual")}</p>
          </div>

          <div className="masonry-grid">
            {filtered.map((item, index) => (
              <button
                type="button"
                className="gallery-tile"
                key={item.slug}
                onClick={event => {tileRef.current=event.currentTarget;setActiveIndex(index)}}
                aria-label={`Buka ${item.title}`}
              >
                <div className="gallery-tile__img-wrap">
                  <img src={item.src} srcSet={item.srcSet} loading="lazy" alt="" />
                  <span className="gallery-tile__overlay">
                    <Eye size={20} /> {tr("Perbesar")}</span>
                </div>
                <div className="gallery-tile__content">
                  <small>{tr(item.category)}</small>
                  <h3>{item.title}</h3>
                </div>
              </button>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="empty-state">
              <Search size={32} />
              <p>{tr("Tidak ada arsip yang cocok dengan kata kunci atau filter saat ini.")}</p>
              <button
                type="button"
                className="button button--light"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('Semua');
                }}
              >{tr("Reset Filter")}</button>
            </div>
          )}
        </div>
      </section>
      {active && (
        <Lightbox
          item={active}
          index={activeIndex ?? 0}
          total={filtered.length}
          closeRef={closeButtonRef}
          onClose={() => setActiveIndex(null)}
          onPrevious={() =>
            setActiveIndex((index) =>
              index === null ? null : (index - 1 + filtered.length) % filtered.length,
            )
          }
          onNext={() =>
            setActiveIndex((index) => (index === null ? null : (index + 1) % filtered.length))
          }
        />
      )}
    </>
  );
}

function Lightbox({
  item,
  index,
  total,
  closeRef,
  onClose,
  onPrevious,
  onNext,
}: {
  item: GalleryItem;
  index: number;
  total: number;
  closeRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}) {
  const touchStart=useRef<{x:number;y:number}|null>(null);
  const dialogRef=useRef<HTMLDialogElement>(null);
  const [zoomed,setZoomed]=useState(false);
  useEffect(()=>{const el=dialogRef.current;el?.showModal();return ()=>el?.close()},[]);
  useEffect(()=>setZoomed(false),[item.slug]);
  return (
    <dialog ref={dialogRef} onCancel={e=>{e.preventDefault();onClose()}} className="lightbox"  aria-labelledby="lightbox-title">
      <div className="lightbox__top">
        <span>{index + 1} / {total}</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={tr("Tutup galeri")}>
          <X aria-hidden="true" />
        </button>
      </div>
      <div className="lightbox__body">
        <div tabIndex={0} role="region" aria-label={tr("Gambar arsip")} className={zoomed ? "lightbox-image zoomed" : "lightbox-image"} onTouchStart={e=>{touchStart.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchEnd={e=>{const start=touchStart.current;if(!start||zoomed)return;const dx=e.changedTouches[0].clientX-start.x;if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.y)) {if(dx>0)onPrevious();else onNext()}touchStart.current=null}}> <img src={item.src} srcSet={item.srcSet} alt={item.alt} /></div>
        <div className="lightbox__caption">
          <p>{tr(item.category)}</p>
          <h2 id="lightbox-title">{item.title}</h2>
          <div className="lightbox__controls"><a className="archive-download" href={item.src} download>{tr("Unduh gambar")}</a>
            <button type="button" aria-pressed={zoomed} onClick={()=>setZoomed(!zoomed)}>{tr("Perbesar gambar")}</button><button type="button" onClick={onPrevious}>{tr("Sebelumnya")}</button>
            <button type="button" onClick={onNext}>{tr("Berikutnya")}</button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
