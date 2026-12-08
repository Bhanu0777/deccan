import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { PROPERTY_CONFIG } from '../config/propertyConfig';
import { PagePath } from '../routes';
import { PropertyVisual } from './PropertyVisual';

interface HeroSectionProps {
  onNavigate: (path: PagePath) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { heroMedia, gallery } = PROPERTY_CONFIG;

  return (
    <section className="relative w-full overflow-hidden bg-[#0f0f0f]" style={{ minHeight: '100svh' }}>
      {/* Background photo */}
      <div className="absolute inset-0">
        <PropertyVisual
          src={heroMedia.src}
          alt={heroMedia.alt}
          variant="hero"
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/95 via-[#0f0f0f]/40 to-transparent" aria-hidden="true" />
      </div>

      {/* Content — bottom-anchored */}
      <div className="relative z-10 flex flex-col justify-end" style={{ minHeight: '100svh' }}>
        <div className="w-full max-w-6xl mx-auto px-5 pb-10 pt-24 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">

          <p className="text-xs font-500 text-white/40 tracking-widest uppercase mb-4">
            Erragadda, Hyderabad
          </p>

          <h1 className="font-display text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl font-800 tracking-tight text-white">
            Clean Stay.<br />
            <span className="text-[#E8450A]">Fair Price.</span>
          </h1>

          <p className="mt-4 text-[0.95rem] text-white/50 max-w-sm leading-relaxed">
            AC dorm beds from ₹499 · Rooms from ₹1,299 · No booking fees.
          </p>

          {/* CTAs */}
          <div className="mt-7 flex gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/book')}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#E8450A] px-5 text-sm font-700 text-white hover:bg-[#C93A08] active:scale-95 transition-all cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              Book Now
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/rooms')}
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-500 text-white/75 hover:bg-white/8 active:scale-95 transition-all cursor-pointer"
            >
              See rooms
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Photo strip — desktop only */}
          <div className="mt-10 hidden sm:flex gap-2">
            {gallery.slice(0, 4).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="group relative h-20 w-32 shrink-0 overflow-hidden rounded-lg cursor-pointer"
              >
                <PropertyVisual
                  src={item.src}
                  alt={item.title}
                  variant={item.visualVariant}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="h-20 w-28 shrink-0 rounded-lg border border-white/15 text-xs font-600 text-white/50 hover:text-white hover:border-white/35 transition-colors cursor-pointer"
            >
              All photos →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
