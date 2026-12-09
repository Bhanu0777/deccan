import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PagePath } from '../routes';

interface TopBarProps {
  currentPath: PagePath;
  onNavigate: (path: PagePath) => void;
}

const NAV_LINKS: Array<{ label: string; path: PagePath }> = [
  { label: 'Home', path: '/' },
  { label: 'Rooms', path: '/rooms' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Location', path: '/location' },
];

export function TopBar({ currentPath, onNavigate }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  // Lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const nav = (path: PagePath) => { setMobileOpen(false); onNavigate(path); };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: PagePath) => {
    e.preventDefault(); nav(path);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
          scrolled || mobileOpen
            ? 'bg-[#0f0f0f]/95 backdrop-blur-md border-b border-white/8'
            : 'bg-gradient-to-b from-[#0f0f0f]/75 to-transparent'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8 lg:px-10">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="font-display text-base sm:text-lg font-700 text-white whitespace-nowrap shrink-0"
          >
            <span className="text-[#E8450A]">Deccan</span> Dormitory
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-[#E8450A] font-600' : 'text-white/65 hover:text-white font-500'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* CTA + mobile menu button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => nav('/book')}
              className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#E8450A] px-3 sm:px-4 text-xs sm:text-sm font-700 text-white hover:bg-[#C93A08] active:scale-95 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Book Now</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(v => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white cursor-pointer active:scale-95 transition-transform"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#0f0f0f] flex flex-col md:hidden"
          style={{
            paddingTop: 'calc(64px + env(safe-area-inset-top, 0px))',
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          }}
        >
          <nav className="flex-1 flex flex-col justify-center px-6 gap-1 overflow-y-auto">
            {NAV_LINKS.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between py-4 border-b border-white/8 text-2xl font-display font-700 transition-colors ${
                    active ? 'text-[#E8450A]' : 'text-white'
                  }`}
                >
                  {item.label}
                  <ArrowUpRight className="h-5 w-5 text-white/25" aria-hidden="true" />
                </a>
              );
            })}
          </nav>

          <div className="px-6 pb-8 pt-4">
            <button
              type="button"
              onClick={() => nav('/book')}
              className="w-full h-13 flex items-center justify-center gap-2 rounded-2xl bg-[#E8450A] text-base font-700 text-white cursor-pointer active:scale-95 transition-all"
            >
              Book on WhatsApp
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
