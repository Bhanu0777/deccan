import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROPERTY_CONFIG } from '../config/propertyConfig';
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
            : 'bg-gradient-to-b from-[#0f0f0f]/70 to-transparent'
        }`}
      >
        {/* Safe-area top padding for notched phones */}
        <div
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10"
          style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
        >
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="font-display text-lg font-700 text-white shrink-0"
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
                  className={`text-sm transition-colors ${
                    active ? 'text-[#E8450A] font-600' : 'text-white/65 hover:text-white font-500'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => nav('/book')}
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#E8450A] px-4 text-sm font-700 text-white hover:bg-[#C93A08] active:scale-95 transition-all cursor-pointer"
            >
              Book Now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(v => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white cursor-pointer"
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
          style={{ paddingTop: 'env(safe-area-inset-top, 64px)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <div className="flex-1 flex flex-col justify-center px-8 gap-1">
            {NAV_LINKS.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between py-5 border-b border-white/8 text-2xl font-display font-700 transition-colors ${
                    active ? 'text-[#E8450A]' : 'text-white'
                  }`}
                >
                  {item.label}
                  <ArrowUpRight className="h-5 w-5 text-white/25" />
                </a>
              );
            })}
          </div>

          <div className="px-8 pb-10">
            <button
              type="button"
              onClick={() => nav('/book')}
              className="w-full h-14 flex items-center justify-center gap-2 rounded-2xl bg-[#E8450A] text-base font-700 text-white cursor-pointer active:scale-95 transition-all"
            >
              Book on WhatsApp
              <ArrowUpRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
