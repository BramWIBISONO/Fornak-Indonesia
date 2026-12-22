import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { LanguagePicker, tr } from '../features/language';
import { SiteSearch } from '../features/discovery/SiteSearch';
import { Link, type Navigate } from './Link';
import { Wordmark } from './Wordmark';

const navItems = [
  { label: 'Beranda', path: '/' },
  { label: 'Tentang', path: '/tentang' },
  { label: 'Pemikiran', path: '/pemikiran' },
  { label: 'Jurnal FORNAK', path: '/jurnal' },
  { label: 'Publikasi', path: '/publikasi' },
  { label: 'Dokumentasi', path: '/kegiatan' },
  { label: 'Galeri', path: '/galeri' },
  { label: 'Kontak', path: '/kontak' },
];

const desktopMenus = [
  { label: 'Tentang', items: [navItems[1]] },
  { label: 'Jurnal FORNAK', items: [navItems[3]] },
  { label: 'Perpustakaan', items: [navItems[2], navItems[4]] },
  { label: 'Arsip', items: [navItems[5], navItems[6]] },
];

export function Header({ path, navigate }: { path: string; navigate: Navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [group, setGroup] = useState('');
  const [compact, setCompact] = useState(false);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      setCompact(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      headerRef.current?.style.setProperty('--p', String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [path]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); menuTrigger.current?.focus(); }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const closeGroup = () => setGroup('');
  const current = (route: string) => (route === '/' ? path === '/' : route === path || path.startsWith(route + '/'));

  return (
    <header ref={headerRef} className={compact ? 'fn-header is-compact' : 'fn-header'}>
      <div className="fn-header__inner">
        <Link to="/" navigate={navigate} className="fn-brand">
          <Wordmark />
          <span className="sr-only">{tr("Beranda FORNAK Indonesia")}</span>
        </Link>

        <nav
          className="fn-nav"
          aria-label={tr("Navigasi utama")}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) closeGroup(); }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.currentTarget.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
              closeGroup();
            }
          }}
        >
          {desktopMenus.map(({ label, items }) =>
            items.length === 1 ? (
              <Link key={label} to={items[0].path} navigate={navigate} onClick={closeGroup} className={current(items[0].path) ? 'is-active' : ''}>
                {tr(label)}
              </Link>
            ) : (
              <div className="fn-nav__group" key={label}>
                <button
                  type="button"
                  className={items.some((i) => current(i.path)) ? 'is-active' : ''}
                  aria-expanded={group === label}
                  onClick={() => setGroup(group === label ? '' : label)}
                >
                  {tr(label)} <ChevronDown size={15} aria-hidden="true" />
                </button>
                {group === label && (
                  <div className="fn-nav__pop">
                    {items.map((i) => (
                      <Link key={i.path} to={i.path} navigate={navigate} onClick={closeGroup}>{tr(i.label)}</Link>
                    ))}
                  </div>
                )}
              </div>
            ),
          )}
        </nav>

        <div className="fn-util">
          <LanguagePicker />
          <SiteSearch navigate={navigate} />
          <Link to="/kontak" navigate={navigate} className="fn-btn fn-btn--sm fn-util__cta">{tr("Kontak")}</Link>
          <button
            ref={menuTrigger}
            type="button"
            className="fn-menu-btn"
            aria-label={tr(menuOpen ? 'Tutup menu' : 'Buka menu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="fn-mobile" aria-label={tr("Navigasi seluler")}>
          {navItems.map((item, i) => (
            <Link
              key={item.path}
              to={item.path}
              navigate={navigate}
              className={path === item.path ? 'is-active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              {tr(item.label)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
