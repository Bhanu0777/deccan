import { ArrowUpRight } from 'lucide-react';
import { FacilitiesSection } from '../components/FacilitiesSection';
import { PageHeader } from '../components/PageHeader';
import { PROPERTY_CONFIG } from '../config/propertyConfig';
import { PagePath } from '../routes';

interface FacilitiesPageProps {
  onNavigate: (path: PagePath) => void;
}

const PRE_ARRIVAL_ITEMS = [
  {
    title: 'Check-in & Check-out Timings',
    detail:
      'Listings vary between 1:00 PM â€“ 2:00 PM check-in and 11:00 AM â€“ 12:00 PM check-out. Confirm your exact arrival time on WhatsApp.',
  },
  {
    title: 'Dormitory Section Policy',
    detail:
      'Ask the caretaker directly whether shared dormitory beds are mixed or gender-separated for your travel dates.',
  },
  {
    title: 'Parking & Accessibility',
    detail:
      'The property is situated on the 2nd Floor in Sanathnagar, Erragadda. Enquire in advance for two-wheeler or car parking options.',
  },
  {
    title: 'ID & Payment Terms',
    detail:
      'Carry valid government-issued photo identification at check-in and confirm accepted payment modes directly with the property.',
  },
];

export function FacilitiesPage({ onNavigate }: FacilitiesPageProps) {
  return (
    <>
      <PageHeader
        kicker="Guest Services & Operations"
        title="Facilities & Stay Guidelines"
        description="Practical essentials across air-conditioned rooms, shared dormitory floors, and 24/7 caretaker assistance in Erragadda."
        onNavigate={onNavigate}
      />

      <FacilitiesSection />

      <section className="border-t border-[#E2E8F0] bg-[#ffffff] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold text-[#E8450A]">
                Before You Arrive
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-[36px] font-medium text-[#111827]">
                Things to Confirm with the Property
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/book')}
              className="inline-flex min-h-11 w-full sm:w-fit items-center justify-between sm:justify-start gap-2.5 rounded-sm bg-[#111827] py-2 pl-5 pr-2 text-xs font-semibold text-[#ffffff] hover:bg-[#1E293B] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Ask Owner on WhatsApp</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-[#E8450A] text-[#1E293B]">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {PRE_ARRIVAL_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#E2E8F0] bg-[#ffffff] p-6"
              >
                <p className="font-display text-lg italic text-[#E8450A] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-medium text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-xs text-[#64748B]">
            {PROPERTY_CONFIG.notices.provisionalDisclaimer}
          </p>
        </div>
      </section>
    </>
  );
}

