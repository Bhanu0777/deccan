import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { TopBar } from './components/TopBar';
import { PROPERTY_CONFIG, RoomOption } from './config/propertyConfig';
import { HomePage } from './pages/HomePage';
import { normalizePagePath, PagePath, ROUTES } from './routes';

const RoomsPage = lazy(() =>
  import('./pages/RoomsPage').then((m) => ({ default: m.RoomsPage }))
);
const FacilitiesPage = lazy(() =>
  import('./pages/FacilitiesPage').then((m) => ({ default: m.FacilitiesPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const LocationPage = lazy(() =>
  import('./pages/LocationPage').then((m) => ({ default: m.LocationPage }))
);
const BookPage = lazy(() =>
  import('./pages/BookPage').then((m) => ({ default: m.BookPage }))
);

export default function App() {
  const [currentPath, setCurrentPath] = useState<PagePath>(() =>
    normalizePagePath(window.location.pathname)
  );
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  const [focusTrigger, setFocusTrigger] = useState(0);

  const navigate = useCallback((path: PagePath) => {
    setCurrentPath(path);
    if (window.location.pathname !== path) {
      window.history.pushState({ path }, '', path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (path === '/book') {
      setFocusTrigger((prev) => prev + 1);
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePagePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const route = ROUTES.find((r) => r.path === currentPath);
    const fullTitle = route
      ? `${PROPERTY_CONFIG.brand.name} — ${route.titleSuffix}`
      : PROPERTY_CONFIG.brand.name;

    document.title = fullTitle;

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const upsertMeta = (attr: 'property' | 'name', key: string, value: string) => {
      let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', value);
    };

    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('name', 'twitter:title', fullTitle);
  }, [currentPath]);

  const handleSelectRoom = (room: RoomOption) => {
    setSelectedRoomId(room.id);
    navigate('/book');
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111827]">
      <TopBar currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        {currentPath === '/' && (
          <HomePage
            selectedRoomId={selectedRoomId}
            onSelectRoom={handleSelectRoom}
            onNavigate={navigate}
          />
        )}
        <Suspense
          fallback={
            <div className="min-h-[60vh] bg-white" aria-busy="true" aria-label="Loading page" />
          }
        >
          {currentPath === '/rooms' && (
            <RoomsPage
              selectedRoomId={selectedRoomId}
              onSelectRoom={handleSelectRoom}
              onNavigate={navigate}
            />
          )}
          {currentPath === '/facilities' && (
            <FacilitiesPage onNavigate={navigate} />
          )}
          {currentPath === '/gallery' && <GalleryPage onNavigate={navigate} />}
          {currentPath === '/location' && <LocationPage onNavigate={navigate} />}
          {currentPath === '/book' && (
            <BookPage
              selectedRoomId={selectedRoomId}
              onRoomPreferenceChange={setSelectedRoomId}
              focusTrigger={focusTrigger}
              onNavigate={navigate}
            />
          )}
        </Suspense>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
