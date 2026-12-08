import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { RoomsSection } from '../components/RoomsSection';
import { PROPERTY_CONFIG, RoomOption } from '../config/propertyConfig';
import { PagePath } from '../routes';

interface RoomsPageProps {
  selectedRoomId: string;
  onSelectRoom: (room: RoomOption) => void;
  onNavigate: (path: PagePath) => void;
}

export function RoomsPage({
  selectedRoomId,
  onSelectRoom,
  onNavigate,
}: RoomsPageProps) {
  const { rooms, contact } = PROPERTY_CONFIG;

  return (
    <>
      <PageHeader
        kicker="Stay Options & Indicative Tariffs"
        title="Rooms & Dormitory Accommodation"
        description="Compare private deluxe rooms and shared air-conditioned bunk beds. Select any option below to pre-fill your WhatsApp booking enquiry."
        onNavigate={onNavigate}
      />

      <RoomsSection selectedRoomId={selectedRoomId} onSelectRoom={onSelectRoom} />

      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#E8450A]">
                Quick Comparison
              </p>
              <h2 className="mt-1.5 font-display text-3xl sm:text-[36px] font-medium text-[#111827]">
                Stay Specifications at a Glance
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/book')}
              className="inline-flex min-h-11 w-full sm:w-fit items-center justify-between sm:justify-start gap-2.5 rounded-sm bg-[#111827] py-2 pl-5 pr-2 text-xs font-semibold text-[#ffffff] hover:bg-[#1E293B] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Check Availability on WhatsApp</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-[#E8450A] text-[#1E293B]">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>

          {/* Mobile stacked comparison cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:hidden">
            {rooms.map((room) => (
              <div
                key={room.id}
                className="rounded-xl border border-[#E2E8F0] bg-[#ffffff] p-5"
              >
                <div className="flex items-baseline justify-between gap-2 border-b border-[#F1F5F9] pb-3">
                  <h3 className="font-display text-2xl font-medium text-[#111827]">
                    {room.name}
                  </h3>
                  <span className="font-display text-xl font-medium text-[#111827] tabular-nums">
                    {room.pricing.indicativeAmount}
                  </span>
                </div>
                <dl className="mt-3 space-y-2 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#64748B]">Bed Setup</dt>
                    <dd className="font-medium text-[#111827]">{room.bedSummary}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#64748B]">Space / Size</dt>
                    <dd className="font-medium text-[#111827]">{room.areaSummary}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#64748B]">Max Guests</dt>
                    <dd className="font-medium text-[#111827] tabular-nums">
                      Up to {room.maxGuests}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#64748B]">Tariff Unit</dt>
                    <dd className="text-[#64748B]">{room.pricing.unit}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          {/* Desktop/tablet architectural table */}
          <div className="mt-8 hidden sm:block overflow-x-auto rounded-xl border border-[#E2E8F0] bg-[#ffffff]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]/60 text-xs font-semibold text-[#64748B]">
                <tr>
                  <th className="px-6 py-4">Accommodation</th>
                  <th className="px-6 py-4">Bed Setup</th>
                  <th className="px-6 py-4">Space / Size</th>
                  <th className="px-6 py-4">Max Guests</th>
                  <th className="px-6 py-4">Indicative Tariff</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] text-[#111827]">
                {rooms.map((room) => (
                  <tr key={room.id}>
                    <td className="px-6 py-4 font-display text-lg font-medium">{room.name}</td>
                    <td className="px-6 py-4 text-[#64748B]">{room.bedSummary}</td>
                    <td className="px-6 py-4 text-[#64748B]">{room.areaSummary}</td>
                    <td className="px-6 py-4 tabular-nums text-[#64748B]">
                      Up to {room.maxGuests}
                    </td>
                    <td className="px-6 py-4 font-semibold text-[#111827] tabular-nums">
                      {room.pricing.indicativeAmount}{' '}
                      <span className="text-xs font-normal text-[#64748B]">
                        {room.pricing.unit}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#64748B]">
            Standard check-in starts around {contact.checkInTime} and check-out around {contact.checkOutTime}. Confirm gender-separated dormitory availability, taxes, and exact tariff directly with the owner before arrival.
          </p>
        </div>
      </section>
    </>
  );
}

