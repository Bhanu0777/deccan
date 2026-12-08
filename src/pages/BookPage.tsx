import { MapPin, Phone, ExternalLink, Clock } from 'lucide-react';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { PROPERTY_CONFIG } from '../config/propertyConfig';
import { PagePath } from '../routes';

interface BookPageProps {
  selectedRoomId: string;
  onRoomPreferenceChange: (roomId: string) => void;
  focusTrigger: number;
  onNavigate: (path: PagePath) => void;
}

export function BookPage({ selectedRoomId, onRoomPreferenceChange, focusTrigger }: BookPageProps) {
  const { brand, contact, location, rooms } = PROPERTY_CONFIG;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* Page header */}
      <div className="bg-[#0f0f0f] pt-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-10 sm:py-14">
          <h1 className="font-display text-3xl sm:text-4xl font-800 text-white">
            Book your stay
          </h1>
          <p className="mt-2 text-sm text-white/40 max-w-sm">
            Owner confirms directly on WhatsApp — no fees, no account.
          </p>

          {/* Quick info strip */}
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href={contact.phoneHref}
              className="flex items-center gap-2 text-sm text-white/55 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#E8450A]" />
              {contact.phoneDisplay}
            </a>
            <span className="flex items-center gap-2 text-sm text-white/55">
              <Clock className="h-3.5 w-3.5 text-[#E8450A]" />
              In {contact.checkInTime} · Out {contact.checkOutTime}
            </span>
            <span className="flex items-center gap-2 text-sm text-white/55">
              <MapPin className="h-3.5 w-3.5 text-[#E8450A]" />
              {location.neighborhood}
            </span>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">

          {/* Form — full width on mobile, 2/3 on desktop */}
          <div className="lg:col-span-2">
            <BookingEnquiryForm
              selectedRoomId={selectedRoomId}
              onRoomPreferenceChange={onRoomPreferenceChange}
              focusTrigger={focusTrigger}
            />
          </div>

          {/* Sidebar — below form on mobile, sticky on desktop */}
          <aside className="space-y-3 lg:sticky lg:top-20">

            {/* Rates */}
            <div className="rounded-2xl bg-white border border-[#F1F5F9] p-5">
              <p className="text-xs font-700 text-[#94A3B8] uppercase tracking-widest mb-3">Rates</p>
              <div className="space-y-3">
                {rooms.map((room) => (
                  <div key={room.id} className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-600 text-[#111827]">{room.name}</p>
                      <p className="text-xs text-[#94A3B8]">{room.bedSummary}</p>
                    </div>
                    <p className="font-display font-800 text-lg text-[#111827] tabular-nums shrink-0">
                      {room.pricing.indicativeAmount}
                      <span className="font-400 text-xs text-[#94A3B8]">
                        {' '}/{room.category === 'Shared Dormitory' ? 'bed' : 'night'}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 pt-3 border-t border-[#F1F5F9] text-[11px] text-[#94A3B8]">
                Indicative — confirmed by owner before check-in.
              </p>
            </div>

            {/* Contact + Directions */}
            <div className="rounded-2xl bg-white border border-[#F1F5F9] p-5 space-y-3">
              <a
                href={contact.phoneHref}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-colors"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E8450A] shrink-0">
                  <Phone className="h-4 w-4 text-white" />
                </span>
                <div>
                  <p className="text-xs text-[#94A3B8]">Call / WhatsApp</p>
                  <p className="text-sm font-700 text-[#111827] tabular-nums">{contact.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-colors"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#111827] shrink-0">
                  <MapPin className="h-4 w-4 text-white" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#94A3B8]">Address</p>
                  <p className="text-sm font-600 text-[#111827] leading-tight truncate">{location.neighborhood}, {location.city}</p>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8] shrink-0" />
              </a>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
}
