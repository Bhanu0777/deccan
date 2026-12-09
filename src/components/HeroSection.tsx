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
    <section className="relative w-full overflow-hidden bg-[#0f0f0f] min-h-[82svh] sm:min-h-[100svh] flex flex-col justify-end">
      {/* Background photo */}
      <div className="absolute inset-0">
        <PropertyVisual
          src={heroMedia.src}
          alt={heroMedia.alt}
          variant="hero"
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/55 to-[#0f0f0f]/20" aria-hidden="true" />
      </div>

      {/* Content — bottom-anchored */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 pb-8 pt-24 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
        <p className="text-[11px] sm:text-xs font-500 text-white/55 tracking-widest uppercase mb-3 sm:mb-4">
          Erragadda, Hyderabad
        </p>

        <h1 className="font-display text-[2.35rem] leading-[1.06] sm:text-6xl lg:text-7xl font-800 tracking-tight text-white">
          Clean Stay.<br />
          <span className="text-[#E8450A]">Fair Price.</span>
        </h1>

        <p className="mt-3.5 sm:mt-4 text-sm sm:text-[0.95rem] text-white/65 max-w-sm leading-relaxed">
          AC dorm beds from ₹499 · Rooms from ₹1,299 · No booking fees.
        </p>

        {/* CTAs */}
        <div className="mt-6 sm:mt-7 grid grid-cols-2 sm:flex gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/book')}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#E8450A] px-4 sm:px-5 text-sm font-700 text-white hover:bg-[#C93A08] active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Book Now</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/rooms')}
            className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/5 px-4 sm:px-5 text-sm font-500 text-white/85 hover:bg-white/10 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            <span>See rooms</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Photo strip — swipeable on mobile, inline row on desktop */}
        <div className="mt-7 sm:mt-10 flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible snap-x snap-mandatory scrollbar-none">
          {gallery.slice(0, 4).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="group relative h-16 w-24 sm:h-20 sm:w-32 shrink-0 overflow-hidden rounded-lg cursor-pointer snap-start border border-white/10"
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
            className="h-16 w-24 sm:h-20 sm:w-28 shrink-0 rounded-lg border border-white/15 bg-white/5 text-xs font-600 text-white/65 hover:text-white hover:border-white/35 transition-colors cursor-pointer snap-start whitespace-nowrap"
          >
            All photos →
          </button>
        </div>
      </div>
    </section>
  );
}
