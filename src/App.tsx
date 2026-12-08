import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { TopBar } from './components/TopBar';
import { PROPERTY_CONFIG, RoomOption } from './config/propertyConfig';
import { BookPage } from './pages/BookPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LocationPage } from './pages/LocationPage';
import { RoomsPage } from './pages/RoomsPage';
import { normalizePagePath, PagePath, ROUTES } from './routes';

export default function App() {
  const [currentPath, setCurrentPath] = useState<PagePath>(() =>
    normalizePagePath(window.location.pathname)
  );
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    PROPERTY_CONFIG.rooms[0]?.id ?? 'Any Available Room / Dormitory'
  );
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
    if (route) {
      document.title = `${PROPERTY_CONFIG.brand.name} — ${route.titleSuffix}`;
    }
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
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
