import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { sitePath, routePath } from './content/sitePath';
import { useLocale, tr } from './features/language';
import { organization } from './content/organization';
import { getPublication } from './content/publications';
import { structuredData, siteOrigin, pages } from './content/seo';
import { InnReader } from './features/journal/InnReader';
import { innOpinions } from './features/journal/innIndex';
import { getLocalArticle, JournalArticlePage, JournalPage } from './features/journal/JournalPage';
import { FornakAssistant } from './features/chatbot/FornakAssistant';
import { useScrollReveal } from './features/experience/useScrollReveal';
import { SeriesPage } from './features/series/SeriesPage';
import { getSeries } from './content/series';
import type { Navigate } from './components/Link';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ThoughtPage } from './pages/ThoughtPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { PublicationDetail } from './pages/PublicationDetail';
import { DocumentationPage } from './pages/DocumentationPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { NotFound } from './pages/NotFound';
function RouteView({ path, navigate }: { path: string; navigate: Navigate }) {
  if (path === '/') return <HomePage navigate={navigate} />;
  if (path === '/tentang') return <AboutPage navigate={navigate} />;
  if (path === '/pemikiran') return <ThoughtPage navigate={navigate} />;
  if (path === '/jurnal') return <JournalPage navigate={navigate} />;
  if (path === '/publikasi') return <PublicationsPage navigate={navigate} />;
  if (path.startsWith('/publikasi/seri/')) {
    const item = getSeries(path.slice('/publikasi/seri/'.length));
    return item ? <SeriesPage key={item.slug} item={item} navigate={navigate} /> : <NotFound navigate={navigate} />;
  }
  if (path === '/kegiatan') return <DocumentationPage navigate={navigate} />;
  if (path === '/galeri') return <GalleryPage />;
  if (path === '/kontak') return <ContactPage />;
  if (path.startsWith('/publikasi/')) {
    const publication = getPublication(path.split('/').filter(Boolean).at(-1) ?? '');
    if (publication) return <PublicationDetail publication={publication} navigate={navigate} />;
  }
  if (path.startsWith('/jurnal/opini/')) {
    const slug=path.slice('/jurnal/opini/'.length);
    return innOpinions.some(a=>a.slug===slug) ? <InnReader key={slug} slug={slug} navigate={navigate}/> : <NotFound navigate={navigate}/>;
  }
  if (path.startsWith('/jurnal/')) {
    const article = getLocalArticle(path.split('/').filter(Boolean).at(-1) ?? '');
    if (article) return <JournalArticlePage article={article} navigate={navigate} />;
  }
  return <NotFound navigate={navigate} />;
}

export default function App() {
  useLocale();
  const [path, setPath] = useState(() => routePath(window.location.pathname));
  useScrollReveal(path);

  useEffect(() => {
    const onPopState = () => setPath(routePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = pages[path] ?? {title:'FORNAK Indonesia', description:organization.statement};
    document.title = meta.title;
    const canonical=document.querySelector('link[rel="canonical"]');
    canonical?.setAttribute('href',siteOrigin+path);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content',siteOrigin+path);
    document.querySelector('meta[property="og:type"]')?.setAttribute('content',path.startsWith('/jurnal/')?'article':'website');
    const schema=document.getElementById('page-schema');
    if(schema)schema.textContent=JSON.stringify(structuredData(path));
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [path]);

  const navigate: Navigate = (nextPath) => {
    if (nextPath === path) {
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      return;
    }
    window.history.pushState({}, '', sitePath(nextPath));
    const show = () => {
      flushSync(() => setPath(nextPath));
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById('main-content')?.focus({ preventScroll: true });
    };
    // Peralihan halus antarhalaman; browser lama langsung berpindah seperti biasa.
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(show);
    else show();
  };

  return (
    <>
      <a className="skip-link" href="#main-content">{tr("Lewati ke konten utama")}</a>
      <Header path={path} navigate={navigate} />
      <main id="main-content" tabIndex={-1}>
        <RouteView path={path} navigate={navigate} />
      </main>
      <Footer navigate={navigate} />
      <FornakAssistant navigate={navigate} />
    </>
  );
}
