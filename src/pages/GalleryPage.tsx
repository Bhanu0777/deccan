import { ArrowUpRight } from 'lucide-react';
import { GallerySection } from '../components/GallerySection';
import { PageHeader } from '../components/PageHeader';
import { PagePath } from '../routes';

interface GalleryPageProps {
  onNavigate: (path: PagePath) => void;
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  return (
    <>
      <PageHeader
        kicker="Visual Tour & Listing Galleries"
        title="Property Photographs & Spaces"
        description="Inspect lounge seating, room layouts, and reception spaces, or open verified travel platform galleries for additional property photos."
        onNavigate={onNavigate}
      />

      <GallerySection />

      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-medium text-[#111827]">
              Want Current Room Photos Before Booking?
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Submit an enquiry or message the property desk directly to request up-to-date photos of available beds and rooms.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/book')}
            className="inline-flex min-h-11 w-full sm:w-fit items-center justify-between sm:justify-start gap-2.5 rounded-sm bg-[#111827] py-2 pl-5 pr-2 text-xs font-semibold text-[#ffffff] hover:bg-[#1E293B] cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Send Booking Enquiry</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-[#E8450A] text-[#1E293B]">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </section>
    </>
  );
}

