import { lazy, Suspense, useEffect } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { PawPrint } from 'lucide-react';
import { disclaimers, journalArticles, pageMeta, products, type PageId } from './content/lovepuppy';
import { SiteFooter, SiteHeader, CookieNotice } from './components/SiteChrome';
import { pageTransition, prefersReducedMotion } from './lib/motion';
import { PageLink } from './components/Primitives';
import { FloatingActionBar } from './components/FloatingActionBar';
import { PageLoader } from './components/PageLoader';
import { ErrorBoundary } from './components/ErrorBoundary';

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })));
const AboutPage = lazy(() => import('./pages/CommunityPages').then((module) => ({ default: module.AboutPage })));
const ContactPage = lazy(() => import('./pages/CommunityPages').then((module) => ({ default: module.ContactPage })));
const JournalPage = lazy(() => import('./pages/CommunityPages').then((module) => ({ default: module.JournalPage })));
const ProductsPage = lazy(() => import('./pages/CommunityPages').then((module) => ({ default: module.ProductsPage })));
const VeterinarianPage = lazy(() => import('./pages/CommunityPages').then((module) => ({ default: module.VeterinarianPage })));
const MicrobesPage = lazy(() => import('./pages/SciencePages').then((module) => ({ default: module.MicrobesPage })));
const ResearchPage = lazy(() => import('./pages/SciencePages').then((module) => ({ default: module.ResearchPage })));
const SciencePage = lazy(() => import('./pages/SciencePages').then((module) => ({ default: module.SciencePage })));
const GutTestPage = lazy(() => import('./pages/TestPages').then((module) => ({ default: module.GutTestPage })));
const HowItWorksPage = lazy(() => import('./pages/TestPages').then((module) => ({ default: module.HowItWorksPage })));
const ReportPage = lazy(() => import('./pages/TestPages').then((module) => ({ default: module.ReportPage })));

const pageIds: PageId[] = [
  'home',
  'gut-test',
  'report',
  'how-it-works',
  'science',
  'microbes',
  'research',
  'products',
  'journal',
  'about',
  'vets',
  'contact',
];

const legacyPathAliases: Record<string, PageId> = {
  '/pillars': 'science',
  '/education': 'science',
  '/events': 'research',
  '/events/preventive-integrative-wellness-2026': 'research',
  '/events/preventive-integrative-wellness-2025': 'research',
  '/membership': 'products',
};

function SiteExperience() {
  const location = useLocation();
  const routePath = location.pathname.replace(/\/+$/, '') || '/';
  const rawPage = routePath === '/'
    ? location.hash.slice(1).split('#')[0] || 'home'
    : legacyPathAliases[routePath] ?? routePath.slice(1);
  const product = products.find((item) => item.slug === rawPage);
  const article = journalArticles.find((item) => item.slug === rawPage);
  const page = pageIds.find((id) => id === rawPage) ?? (product ? 'products' : article ? 'journal' : null);
  const legal = rawPage === 'privacy' || rawPage === 'terms';
  const anchorTarget = routePath === '/' ? location.hash.slice(1).split('#')[1] : location.hash.slice(1);

  useEffect(() => {
    const meta = page ? pageMeta[page] : legal ? {
      title: `${rawPage === 'privacy' ? 'Privacy' : 'Terms'} | LovePuppy`,
      description: rawPage === 'privacy' ? disclaimers.cookie : disclaimers.short,
    } : {
      title: 'Page not found | LovePuppy',
      description: 'This LovePuppy page could not be found. Explore canine gut wellness from our home page.',
    };
    document.title = meta.title;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute('content', meta.description);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
      ?.setAttribute('content', meta.title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
      ?.setAttribute('content', meta.description);
  }, [legal, page, rawPage]);

  const viewKey = rawPage;

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById('main-content');
        main?.focus({ preventScroll: true });
        main?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }}>Skip to content</a>
      <SiteHeader active={page} key={`header-${location.key}`} />
      <AnimatePresence mode="wait">
        <motion.main
          id="main-content"
          className="page-main"
          key={viewKey}
          tabIndex={-1}
          variants={pageTransition}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <ErrorBoundary>
            <Suspense fallback={<PageLoader />}>
              {page === 'home' && <HomePage />}
              {page === 'gut-test' && <GutTestPage />}
              {page === 'report' && <ReportPage />}
              {page === 'how-it-works' && <HowItWorksPage />}
              {page === 'science' && <SciencePage />}
              {page === 'microbes' && <MicrobesPage />}
              {page === 'research' && <ResearchPage />}
              {page === 'products' && <ProductsPage product={product?.slug} />}
              {page === 'journal' && <JournalPage article={article?.slug} />}
              {page === 'about' && <AboutPage />}
              {page === 'vets' && <VeterinarianPage />}
              {page === 'contact' && <ContactPage />}
              {(rawPage === 'privacy' || rawPage === 'terms') && (
                <LegalNotice kind={rawPage} />
              )}
              {!page && !legal && <PageNotFound />}
              <RouteScroll anchorTarget={anchorTarget} navigationKey={location.key} />
            </Suspense>
          </ErrorBoundary>
        </motion.main>
      </AnimatePresence>
      <SiteFooter />
      <FloatingActionBar active={page} key={location.key} />
      <CookieNotice />
    </MotionConfig>
  );
}

function RouteScroll({ anchorTarget, navigationKey }: { anchorTarget?: string; navigationKey: string }) {
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
      if (anchorTarget) {
        document.getElementById(anchorTarget)?.scrollIntoView({ behavior, block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [anchorTarget, navigationKey]);

  return null;
}

function LegalNotice({ kind }: { kind: 'privacy' | 'terms' }) {
  const privacy = kind === 'privacy';
  return (
    <section className="page-error">
      <div className="container--narrow">
        <p className="eyebrow">{privacy ? 'PRIVACY' : 'WELLNESS NOTICE'}</p>
        <h1>{privacy ? 'Your information matters.' : 'A note on wellness information.'}</h1>
        <p>
          {privacy
            ? 'This site uses no tracking cookies. Details you send through our forms are used only to respond to your enquiry.'
            : 'LovePuppy microbiome testing is an informational wellness assessment. It does not replace veterinary consultation, diagnosis or treatment. Products are not intended to diagnose, treat, cure or prevent any disease.'}
        </p>
      </div>
    </section>
  );
}

function PageNotFound() {
  return (
    <section className="page-error" aria-labelledby="not-found-title">
      <div className="container--narrow">
        <PawPrint className="page-error__icon" size={44} aria-hidden="true" />
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1 id="not-found-title">This page has wandered off.</h1>
        <p>The link may be out of date. Head back home and try again.</p>
        <div className="page-error__actions">
          <PageLink className="button button--solid" to="home">Back to Home</PageLink>
          <PageLink className="button button--outline" to="contact">Contact LovePuppy</PageLink>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<SiteExperience />} />
    </Routes>
  );
}
