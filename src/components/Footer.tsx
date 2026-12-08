import { PROPERTY_CONFIG } from '../config/propertyConfig';
import { PagePath } from '../routes';

interface FooterProps {
  onNavigate: (path: PagePath) => void;
}

const NAV: Array<{ label: string; path: PagePath }> = [
  { label: 'Home', path: '/' },
  { label: 'Rooms', path: '/rooms' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Location', path: '/location' },
  { label: 'Book', path: '/book' },
];

export function Footer({ onNavigate }: FooterProps) {
  const { brand, contact, location } = PROPERTY_CONFIG;

  return (
    <footer className="bg-[#0f0f0f] border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 py-12">
        <div className="flex flex-col sm:flex-row justify-between gap-8">

          {/* Brand + contact */}
          <div>
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); onNavigate('/'); }}
              className="font-display text-lg font-700 text-white"
            >
              <span className="text-[#E8450A]">Deccan</span> Dormitory
            </a>
            <p className="mt-2 text-xs text-white/35 max-w-xs leading-relaxed">
              {location.neighborhood}, {location.city}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={contact.phoneHref}
                className="text-sm font-600 text-white/60 hover:text-white transition-colors tabular-nums"
              >
                {contact.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-600 text-[#E8450A] hover:text-[#C93A08] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2 content-start">
            {NAV.map((p) => (
              <a
                key={p.path}
                href={p.path}
                onClick={(e) => { e.preventDefault(); onNavigate(p.path); }}
                className="text-sm text-white/40 hover:text-white transition-colors"
              >
                {p.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/20">
          <p>Rates are indicative — confirm on WhatsApp before booking.</p>
          <p className="shrink-0">&copy; {new Date().getFullYear()} {brand.name}</p>
        </div>
      </div>
    </footer>
  );
}
