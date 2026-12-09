import { ArrowUpRight, MessageCircle, MapPin } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { RoomsSection } from '../components/RoomsSection';
import { PropertyVisual } from '../components/PropertyVisual';
import { ReviewsSection } from '../components/ReviewsSection';
import { PROPERTY_CONFIG, RoomOption } from '../config/propertyConfig';
import { PagePath } from '../routes';

interface HomePageProps {
  selectedRoomId: string;
  onSelectRoom: (room: RoomOption) => void;
  onNavigate: (path: PagePath) => void;
}

export function HomePage({ selectedRoomId, onSelectRoom, onNavigate }: HomePageProps) {
  const { contact, location, gallery, facilities } = PROPERTY_CONFIG;

  return (
    <>
      <HeroSection onNavigate={onNavigate} />

      {/* ── Stats bar ── */}
      <div className="bg-white border-b border-[#F1F5F9]">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 border-x border-[#F1F5F9]">
            {[
              { n: '₹499', l: 'Dorm / night' },
              { n: '₹1,299', l: 'Room / night' },
              { n: '24/7', l: 'Caretaker' },
              { n: '₹0', l: 'Booking fees' },
            ].map((s, i) => (
              <div
                key={s.l}
                className={`py-4 sm:py-5 text-center border-[#F1F5F9] ${
                  i < 2 ? 'border-b sm:border-b-0' : ''
                } ${i % 2 === 0 ? 'border-r' : ''} ${i === 1 ? 'sm:border-r' : ''}`}
              >
                <p className="font-display text-xl sm:text-2xl font-800 text-[#111827] tabular-nums">{s.n}</p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#94A3B8]">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Rooms ── */}
      <RoomsSection selectedRoomId={selectedRoomId} onSelectRoom={onSelectRoom} />

      {/* ── Gallery ── */}
      <section className="bg-[#F8FAFC] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <h2 className="font-display text-xl font-700 text-[#111827]">Property Photos</h2>
            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="flex items-center gap-1 text-xs sm:text-sm font-600 text-[#64748B] hover:text-[#E8450A] transition-colors cursor-pointer"
            >
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile: horizontal scroll strip. Desktop: masonry grid */}
          <div className="sm:hidden flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x snap-mandatory scrollbar-none">
            {gallery.slice(0, 8).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="relative flex-none w-56 h-40 overflow-hidden rounded-xl cursor-pointer snap-start bg-[#E2E8F0] text-left"
              >
                <PropertyVisual
                  src={item.src}
                  alt={item.title}
                  variant={item.visualVariant}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-3 py-2.5">
                  <p className="text-xs font-600 text-white truncate">{item.title}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="hidden sm:grid grid-cols-3 lg:grid-cols-4 gap-2.5">
            {gallery.slice(0, 8).map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('/gallery')}
                className={`group relative overflow-hidden rounded-xl cursor-pointer bg-[#E2E8F0] ${
                  i === 0 ? 'col-span-2 row-span-2' : ''
                }`}
                style={{ aspectRatio: '4/3' }}
              >
                <PropertyVisual
                  src={item.src}
                  alt={item.title}
                  variant={item.visualVariant}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Facilities ── */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-xl font-700 text-[#111827]">What's included</h2>
            <button
              type="button"
              onClick={() => onNavigate('/facilities')}
              className="flex items-center gap-1 text-sm text-[#94A3B8] hover:text-[#E8450A] transition-colors cursor-pointer"
            >
              Details <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {facilities.map((f) => (
              <div key={f.id} className="rounded-xl bg-[#F8FAFC] border border-[#F1F5F9] px-3.5 py-3">
                <p className="text-sm font-600 text-[#111827] leading-tight">{f.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Guest Testimonials & Reviews Carousel ── */}
      <ReviewsSection />

      {/* ── Book + Location ── */}
      <section className="bg-[#0f0f0f] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

            {/* CTA */}
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-800 text-white leading-tight">
                Ready to book?
              </h2>
              <p className="mt-3 text-sm text-white/40 max-w-xs leading-relaxed">
                Fill in your dates and the owner confirms directly — no fees, no login.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/book')}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#E8450A] px-6 text-sm font-700 text-white hover:bg-[#C93A08] active:scale-95 transition-all cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book on WhatsApp
                </button>
                <a
                  href={contact.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 px-6 text-sm font-500 text-white/60 hover:bg-white/5 transition-colors tabular-nums"
                >
                  {contact.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-white/8">
              <div className="h-48 sm:h-56 bg-[#1a1a1a]">
                <iframe
                  title="Deccan Dormitory location"
                  src={`https://maps.google.com/maps?q=${location.coordinates.lat},${location.coordinates.lng}&z=16&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="bg-[#161616] px-4 py-4">
                <p className="flex items-start gap-2 text-xs text-white/70 leading-relaxed">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E8450A] mt-0.5" aria-hidden="true" />
                  {location.primaryAddress}
                </p>

                <ul className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                  {location.nearbyLandmarks.map((landmark) => (
                    <li
                      key={landmark}
                      className="flex items-start gap-2 text-[11px] text-white/60 leading-snug"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#E8450A] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{landmark}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 flex flex-wrap items-center gap-4">
                  <a
                    href={location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-600 text-[#E8450A] hover:underline"
                  >
                    Open in Google Maps <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('/location')}
                    className="inline-flex items-center gap-1 text-xs text-white/60 hover:text-white transition-colors cursor-pointer"
                  >
                    Full directions <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
