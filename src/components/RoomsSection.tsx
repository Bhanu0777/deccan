import { ArrowUpRight } from 'lucide-react';
import { PROPERTY_CONFIG, RoomOption } from '../config/propertyConfig';
import { PropertyVisual } from './PropertyVisual';

interface RoomsSectionProps {
  selectedRoomId: string;
  onSelectRoom: (room: RoomOption) => void;
}

export function RoomsSection({ selectedRoomId, onSelectRoom }: RoomsSectionProps) {
  const { rooms } = PROPERTY_CONFIG;

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <h2 className="font-display text-xl font-700 text-[#111827] mb-5">Rooms &amp; Rates</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {rooms.map((room) => {
            const isSelected = selectedRoomId === room.id;
            return (
              <article
                key={room.id}
                className={`group relative overflow-hidden rounded-2xl border-2 transition-all ${
                  isSelected ? 'border-[#E8450A]' : 'border-[#F1F5F9] hover:border-[#E2E8F0]'
                }`}
              >
                {/* Photo */}
                <div className="h-48 sm:h-52 overflow-hidden bg-[#F1F5F9]">
                  <PropertyVisual
                    src={room.image.src}
                    alt={room.image.alt}
                    variant={room.image.visualVariant}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Price chip on photo */}
                  <div className="absolute top-3 right-3 rounded-lg bg-[#0f0f0f]/75 backdrop-blur-sm px-3 py-1.5">
                    <p className="font-display text-base font-800 text-white tabular-nums leading-none">{room.pricing.indicativeAmount}</p>
                    <p className="text-[10px] text-white/50 leading-none mt-0.5">{room.pricing.unit}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="bg-white p-4 sm:p-5">
                  <p className="text-xs text-[#94A3B8]">{room.category} · {room.bedSummary}</p>
                  <h3 className="mt-1 font-display text-lg font-700 text-[#111827]">{room.name}</h3>

                  <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5">
                    {room.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-1.5 text-xs text-[#64748B]">
                        <span className="h-1 w-1 rounded-full bg-[#E8450A] shrink-0" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectRoom(room)}
                    className={`mt-4 w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl text-sm font-700 transition-all active:scale-95 cursor-pointer ${
                      isSelected
                        ? 'bg-[#E8450A] text-white'
                        : 'bg-[#F8FAFC] text-[#111827] hover:bg-[#E8450A] hover:text-white'
                    }`}
                  >
                    {isSelected ? 'Selected — Book Now' : 'Select & Book'}
                    <ArrowUpRight className="h-4 w-4" />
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
