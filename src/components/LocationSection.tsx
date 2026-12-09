import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PROPERTY_CONFIG } from '../config/propertyConfig';
import { PagePath } from '../routes';
import { buildWhatsAppUrl } from '../utils/bookingUtils';

interface LocationSectionProps {
  onNavigate?: (path: PagePath) => void;
}

export function LocationSection({ onNavigate }: LocationSectionProps) {
  const { brand, contact, location } = PROPERTY_CONFIG;
  const [copiedField, setCopiedField] = useState<'address' | 'coords' | null>(null);

  const coordString = `${location.coordinates.lat}, ${location.coordinates.lng}`;
  const embedMapUrl = `https://maps.google.com/maps?q=${location.coordinates.lat},${location.coordinates.lng}&z=17&output=embed`;
  const quickChatUrl = buildWhatsAppUrl(
    `Hello ${brand.name}, I need directions or have a question about room availability.`
  );

  const handleCopy = async (text: string, field: 'address' | 'coords') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <section id="location" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#E8450A]">
                Address &amp; Contact
              </p>
              <h2 className="mt-1.5 font-display text-3xl sm:text-[34px] font-medium leading-[1.1] text-[#111827]">
                Find {brand.name}
              </h2>

              <div className="mt-6 space-y-3 border-b border-[#F1F5F9] pb-5">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#111827]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-medium leading-relaxed text-[#111827]">
                      {location.primaryAddress}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      {location.alternateAddressNote}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pl-0 sm:pl-7">
                  <button
                    type="button"
                    onClick={() => handleCopy(location.primaryAddress, 'address')}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#111827] transition-colors hover:border-[#111827] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#111827]" aria-hidden="true" />
                        <span>Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(coordString, 'coords')}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium text-[#111827] transition-colors hover:border-[#111827] cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                  >
                    {copiedField === 'coords' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#111827]" aria-hidden="true" />
                        <span>Coords Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{coordString}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-[#64748B]">Check-in (Indicative)</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#111827] tabular-nums">
                      {contact.checkInTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#64748B]">Check-out (Indicative)</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#111827] tabular-nums">
                      {contact.checkOutTime}
                    </p>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[#64748B]">
                  {contact.timingNote}
                </p>

                <ul className="space-y-1.5 border-t border-[#F1F5F9] pt-4 text-xs text-[#64748B]">
                  {location.nearbyLandmarks.map((landmark) => (
                    <li key={landmark} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#E8450A]">—</span>
                      <span>{landmark}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3 border-t border-[#F1F5F9] pt-5">
              <a
                href={contact.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#111827] px-4 py-2 text-xs font-semibold text-[#111827] transition-colors hover:bg-[#111827] hover:text-[#F7F4ED] whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{contact.phoneDisplay}</span>
              </a>

              <a
                href={quickChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#111827] px-4 py-2 text-xs font-semibold text-[#F7F4ED] transition-colors hover:bg-[#1E293B] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('/book')}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#111827] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Booking Form</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white lg:col-span-7">
            <div className="relative h-72 sm:h-80 lg:min-h-[360px] flex-1 bg-[#F1F5F9]">
              <iframe
                title={`${brand.name} location on Google Maps`}
                src={embedMapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-[#F1F5F9] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-lg font-medium text-[#111827]">
                  {location.neighborhood}, {location.city}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B] tabular-nums">
                  Coordinates: {coordString}
                </p>
              </div>

              <a
                href={location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#111827] hover:bg-[#111827] hover:text-[#F7F4ED] whitespace-nowrap shrink-0"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
