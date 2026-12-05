import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { PageRoute } from './types/agency';

interface RouteState {
  page: PageRoute;
  slug: string | null;
}

function parseHashRoute(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) {
    return { page: 'home', slug: null };
  }
  const [segment, subSlug] = raw.split('/');
  const validPages: PageRoute[] = [
    'home',
    'services',
    'work',
    'about',
    'insights',
    'contact',
  ];
  const matchedPage = validPages.includes(segment as PageRoute)
    ? (segment as PageRoute)
    : 'home';

  return {
    page: matchedPage,
    slug: subSlug || null,
  };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: PageRoute, slug?: string | null) => {
    const nextHash =
      page === 'home'
        ? '#/'
        : slug
          ? `#/${page}/${slug}`
          : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ page, slug: slug ?? null });
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const toggleServiceSelection = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        currentPage={route.page}
        onNavigate={(page) => navigate(page)}
        selectedServicesCount={selectedServiceIds.length}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage onNavigate={(page, slug) => navigate(page, slug)} />
        )}
        {route.page === 'services' && (
          <ServicesPage
            selectedServiceIds={selectedServiceIds}
            onToggleService={toggleServiceSelection}
            onNavigate={(page) => navigate(page)}
          />
        )}
        {route.page === 'work' && (
          <WorkPage
            selectedSlug={route.slug}
            onSelectStudy={(slug) => navigate('work', slug)}
            onNavigate={(page) => navigate(page)}
          />
        )}
        {route.page === 'about' && (
          <AboutPage onNavigate={(page) => navigate(page)} />
        )}
        {route.page === 'insights' && (
          <InsightsPage
            selectedSlug={route.slug}
            onSelectArticle={(slug) => navigate('insights', slug)}
            onNavigate={(page) => navigate(page)}
          />
        )}
        {route.page === 'contact' && (
          <ContactPage
            selectedServiceIds={selectedServiceIds}
            onToggleService={toggleServiceSelection}
            onClearServices={() => setSelectedServiceIds([])}
          />
        )}
      </main>

      <Footer onNavigate={(page) => navigate(page)} />
    </div>
  );
}
