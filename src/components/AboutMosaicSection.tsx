import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROPERTY_CONFIG } from '../config/propertyConfig';
import { PagePath } from '../routes';
import { PropertyVisual } from './PropertyVisual';

interface AboutMosaicSectionProps {
  onNavigate: (path: PagePath) => void;
}

export function AboutMosaicSection({ onNavigate }: AboutMosaicSectionProps) {
  const { brand, highlights, gallery } = PROPERTY_CONFIG;
  const featuredLounge = gallery[0];
  const leftCards = highlights.slice(0, 2);
  const rightCards = highlights.slice(2, 4);

  return (
    <section id="stay" className="bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E8450A]/10 px-3 py-1">
          <span className="text-xs font-semibold text-[#E8450A] uppercase tracking-wide">{brand.aboutKicker}</span>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-700 leading-tight text-[#111827]">
              {brand.aboutStatement}
            </h2>
            <p className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#64748B]">
              {brand.aboutSupportText}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/book')}
            className="inline-flex min-h-11 w-full sm:w-fit items-center justify-between sm:justify-start gap-3 rounded-md bg-[#111827] py-2 pl-5 pr-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E8450A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book Your Stay</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Stats bento grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-stretch">
          {/* Left stat cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {leftCards.map((item) => (
              <div
                key={item.label}
                className="relative min-h-[148px] overflow-hidden rounded-xl bg-[#111827] p-4 text-white"
              >
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="text-3xl sm:text-4xl font-700 text-white tabular-nums font-display">
                    {item.metric}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <p className="mt-0.5 text-xs text-white/60">{item.sublabel}</p>
                  </div>
                </div>
                {/* Background photo */}
                <div className="absolute inset-0 opacity-20">
                  <PropertyVisual
                    src={item.src}
                    alt={item.alt}
                    variant={item.visualVariant}
                    className="h-full w-full"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Centre feature photo */}
          <div className="relative min-h-[260px] lg:col-span-4 lg:min-h-full overflow-hidden rounded-xl bg-[#1E293B]">
            <PropertyVisual
              src={featuredLounge?.src ?? ''}
              alt={featuredLounge?.title ?? 'Deccan Dormitory common area'}
              variant="lounge"
              className="h-full min-h-[260px] w-full"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/50 to-transparent p-5 text-white">
              <p className="text-xs font-medium text-[#E8450A] uppercase tracking-wide">
                Erragadda · Sanathnagar
              </p>
              <p className="mt-1 font-display text-xl font-700">
                {featuredLounge?.title ?? 'Guest Common Area'}
              </p>
            </div>
          </div>

          {/* Right stat cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {rightCards.map((item) => (
              <div
                key={item.label}
                className="relative min-h-[148px] overflow-hidden rounded-xl bg-[#111827] p-4 text-white"
              >
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="text-3xl sm:text-4xl font-700 text-white tabular-nums font-display">
                    {item.metric}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <p className="mt-0.5 text-xs text-white/60">{item.sublabel}</p>
                  </div>
                </div>
                <div className="absolute inset-0 opacity-20">
                  <PropertyVisual
                    src={item.src}
                    alt={item.alt}
                    variant={item.visualVariant}
                    className="h-full w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick feature checklist */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {['AC Rooms & Dorms', 'Free Wi-Fi', 'Daily Housekeeping', 'Power Backup',
            '24/7 Caretaker', 'CCTV Security', 'Luggage Assistance', 'Near Bombay Highway'].map((feat) => (
            <div key={feat} className="flex items-center gap-2 text-sm text-[#374151]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E8450A]" aria-hidden="true" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
