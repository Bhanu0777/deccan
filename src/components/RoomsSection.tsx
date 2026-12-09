import { useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROPERTY_CONFIG, RoomOption } from '../config/propertyConfig';
import { PropertyVisual } from './PropertyVisual';

interface RoomsSectionProps {
  selectedRoomId: string;
  onSelectRoom: (room: RoomOption) => void;
}

function RoomPhotoCarousel({
  room,
  isSelected,
}: {
  room: RoomOption;
  isSelected: boolean;
}) {
  const slides = room.images?.length
    ? room.images
    : [{ src: room.image.src, alt: room.image.alt, label: room.name }];
  const [photoIdx, setPhotoIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = slides.length;
  const activeSlide = slides[photoIdx] ?? slides[0];

  const prev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setPhotoIdx((i) => (i - 1 + total) % total);
  };

  const next = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setPhotoIdx((i) => (i + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || total <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 35) return;
    if (delta < 0) next();
    else prev();
  };

  return (
    <div
      className="relative h-56 sm:h-60 overflow-hidden bg-[#F1F5F9] touch-pan-y select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <PropertyVisual
        src={activeSlide.src}
        alt={activeSlide.alt}
        variant={room.image.visualVariant}
        className="h-full w-full"
        imgClassName="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
      />

      {/* Bottom scrim for dots & label legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
      />

      {/* Selected badge when user has chosen this room */}
      {isSelected && (
        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-[#E8450A] px-2.5 py-1.5 text-xs font-700 text-white shadow-sm">
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Selected</span>
        </div>
      )}

      {/* Price chip on photo */}
      <div className="absolute top-3 right-3 rounded-lg bg-[#0f0f0f]/80 backdrop-blur-sm px-3 py-1.5">
        <p className="font-display text-base font-800 text-white tabular-nums leading-none">
          {room.pricing.indicativeAmount}
        </p>
        <p className="text-[10px] text-white/65 leading-none mt-0.5">{room.pricing.unit}</p>
      </div>

      {/* Prev / Next arrows */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label={`Previous ${room.name} photo`}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#0f0f0f]/65 text-white backdrop-blur-sm transition-all hover:bg-[#0f0f0f]/90 active:scale-95 cursor-pointer sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label={`Next ${room.name} photo`}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#0f0f0f]/65 text-white backdrop-blur-sm transition-all hover:bg-[#0f0f0f]/90 active:scale-95 cursor-pointer sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </>
      )}

      {/* Bottom caption + dot pagination */}
      {total > 1 && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-3.5 py-2.5">
          <span className="text-[11px] font-600 text-white/90 truncate">
            {activeSlide.label} · {photoIdx + 1}/{total}
          </span>

          <div className="flex items-center gap-1" role="tablist" aria-label={`${room.name} photos`}>
            {slides.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={idx === photoIdx}
                aria-label={`Show ${s.label}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setPhotoIdx(idx);
                }}
                className="p-1 cursor-pointer"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    idx === photoIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/75'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function RoomsSection({ selectedRoomId, onSelectRoom }: RoomsSectionProps) {
  const { rooms } = PROPERTY_CONFIG;

  return (
    <section className="bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-10">
        <h2 className="font-display text-xl font-700 text-[#111827] mb-4 sm:mb-5">
          Rooms &amp; Rates
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {rooms.map((room) => {
            const isSelected = selectedRoomId === room.id;
            return (
              <article
                key={room.id}
                className={`group relative overflow-hidden rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'border-[#E8450A] ring-2 ring-[#E8450A]/20'
                    : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                }`}
              >
                <RoomPhotoCarousel room={room} isSelected={isSelected} />

                {/* Content */}
                <div
                  className={`p-4 sm:p-5 transition-colors ${
                    isSelected ? 'bg-[#FFF7F4]' : 'bg-white'
                  }`}
                >
                  <p className="text-xs text-[#64748B]">
                    {room.category} · {room.bedSummary}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-700 text-[#111827]">
                    {room.name}
                  </h3>

                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                    {room.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs text-[#64748B]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#E8450A] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectRoom(room)}
                    className={`mt-4 w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl text-sm font-700 transition-all active:scale-95 cursor-pointer ${
                      isSelected
                        ? 'bg-[#E8450A] text-white hover:bg-[#C93A08]'
                        : 'bg-[#111827] text-white hover:bg-[#E8450A]'
                    }`}
                  >
                    {isSelected && <Check className="h-4 w-4" aria-hidden="true" />}
                    <span>{isSelected ? 'Selected — Book Now' : 'Select & Book'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
