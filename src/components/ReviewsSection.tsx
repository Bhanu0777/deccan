import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  Star,
} from 'lucide-react';
import { PROPERTY_CONFIG } from '../config/propertyConfig';
import { buildWhatsAppUrl } from '../utils/bookingUtils';

type ReviewFilter = 'All' | 'Google Maps' | 'Shared Dormitory' | 'Deluxe Room';

const FILTER_TABS: Array<{ id: ReviewFilter; label: string }> = [
  { id: 'All', label: 'All Reviews' },
  { id: 'Google Maps', label: 'Google Maps' },
  { id: 'Shared Dormitory', label: 'Dormitory' },
  { id: 'Deluxe Room', label: 'Deluxe Room' },
];

function StarRatingDisplay({ rating }: { rating: number }) {
  const clamped = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div
      className="inline-flex items-center gap-0.5 text-[#E8450A]"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => (
        <Star
          key={starIndex}
          className={`h-3.5 w-3.5 ${
            starIndex <= clamped ? 'fill-[#E8450A] text-[#E8450A]' : 'text-[#E2E8F0]'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const { brand, reviews, location } = PROPERTY_CONFIG;
  const [activeFilter, setActiveFilter] = useState<ReviewFilter>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const filteredReviews = useMemo(() => {
    if (activeFilter === 'All') return reviews;
    if (activeFilter === 'Google Maps') {
      return reviews.filter((r) => r.sourceLabel.toLowerCase().includes('google maps'));
    }
    if (activeFilter === 'Shared Dormitory') {
      return reviews.filter((r) => r.stayType.toLowerCase().includes('dormitory'));
    }
    return reviews.filter((r) => r.stayType.toLowerCase().includes('deluxe'));
  }, [reviews, activeFilter]);

  const totalCount = filteredReviews.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    if (!autoPlay || totalCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalCount);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [autoPlay, totalCount]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return '0.0';
    return (
      reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length
    ).toFixed(1);
  }, [reviews]);

  const googleMapsCount = useMemo(
    () => reviews.filter((r) => r.sourceLabel.toLowerCase().includes('google maps')).length,
    [reviews]
  );

  const handlePrev = () => {
    if (totalCount <= 1) return;
    setAutoPlay(false);
    setActiveIndex((prev) => (prev - 1 + totalCount) % totalCount);
  };

  const handleNext = () => {
    if (totalCount <= 1) return;
    setAutoPlay(false);
    setActiveIndex((prev) => (prev + 1) % totalCount);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || totalCount <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) handleNext();
    else handlePrev();
  };

  const visibleDesktopCards = useMemo(() => {
    if (totalCount === 0) return [];
    const count = Math.min(3, totalCount);
    return Array.from({ length: count }, (_, offset) => {
      const idx = (activeIndex + offset) % totalCount;
      return { review: filteredReviews[idx], isPrimary: offset === 0, idx };
    });
  }, [filteredReviews, activeIndex, totalCount]);

  const feedbackWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${brand.name}, I recently stayed at your Erragadda property and would like to share my review:`
  );

  if (reviews.length === 0) {
    return null;
  }

  return (
    <section id="reviews" className="bg-[#F8FAFC] py-10 sm:py-16 border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col gap-4 border-b border-[#E2E8F0] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-600 text-[#E8450A] uppercase tracking-widest">
              Guest Testimonials
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-700 text-[#111827]">
              Ratings &amp; Verified Stays in Erragadda
            </h2>
          </div>

          {/* Aggregate Rating Summary + Google Maps Link */}
          <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3">
            <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2">
              <span className="font-display text-2xl font-800 text-[#111827] tabular-nums">
                {averageRating}
              </span>
              <div className="flex flex-col gap-0.5">
                <StarRatingDisplay rating={Number(averageRating)} />
                <span className="text-[11px] text-[#64748B] tabular-nums">
                  {reviews.length} reviews · {googleMapsCount} Google Maps
                </span>
              </div>
            </div>

            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 sm:px-4 text-xs font-600 text-[#111827] hover:border-[#E8450A] hover:text-[#E8450A] transition-colors whitespace-nowrap shrink-0"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E8450A]" aria-hidden="true" />
              <span>Live Reviews &amp; Photos on Maps</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive Controls: Single-line Scrollable Filter Tabs on Mobile + Stepper */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter guest reviews"
            className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 overflow-x-auto scrollbar-none max-w-full self-stretch sm:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-8 rounded-lg px-3 py-1.5 text-xs font-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#111827] text-white'
                      : 'text-[#64748B] hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2">
            <span className="text-xs text-[#64748B] tabular-nums mr-1">
              {String(activeIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                aria-label={autoPlay ? 'Pause review carousel' : 'Play review carousel'}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#111827] hover:border-[#CBD5E1] transition-colors cursor-pointer"
              >
                {autoPlay ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={handlePrev}
                disabled={totalCount <= 1}
                aria-label="Previous review"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#111827] hover:border-[#E8450A] hover:text-[#E8450A] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={totalCount <= 1}
                aria-label="Next review"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#111827] hover:border-[#E8450A] hover:text-[#E8450A] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Cards with Mobile Touch Swipe */}
        <div
          className="mt-4 sm:mt-5 grid grid-cols-1 gap-4 md:grid-cols-3 touch-pan-y"
          aria-live={autoPlay ? 'off' : 'polite'}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {visibleDesktopCards.map(({ review, isPrimary }, slotIndex) => (
            <article
              key={`${review.id}-${activeIndex}`}
              tabIndex={isPrimary ? undefined : 0}
              onClick={() => {
                if (!isPrimary) {
                  setAutoPlay(false);
                  setActiveIndex((activeIndex + slotIndex) % totalCount);
                }
              }}
              onKeyDown={(e) => {
                if (!isPrimary && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  setAutoPlay(false);
                  setActiveIndex((activeIndex + slotIndex) % totalCount);
                }
              }}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-5 sm:p-6 transition-all ${
                slotIndex > 0 ? 'hidden md:flex' : 'flex'
              } ${
                isPrimary
                  ? 'border-[#E8450A] shadow-sm'
                  : 'border-[#E2E8F0] hover:border-[#CBD5E1] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8450A]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <StarRatingDisplay rating={review.rating} />
                  <span className="text-xs font-700 text-[#111827] tabular-nums">
                    {review.rating.toFixed(1)} / 5
                  </span>
                </div>

                <blockquote className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#111827]">
                  &ldquo;{review.comment}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-5 pt-4 border-t border-[#F1F5F9]">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-700 text-[#111827]">{review.guestName}</p>
                  <span
                    className={`text-[11px] font-600 ${
                      review.sourceLabel.includes('Google Maps')
                        ? 'text-[#E8450A]'
                        : 'text-[#64748B]'
                    }`}
                  >
                    {review.sourceLabel}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#64748B]">
                  {review.stayType} · {review.locationContext} · {review.stayDate}
                </p>
              </footer>
            </article>
          ))}
        </div>

        {/* Slide Indicators + Share CTA */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1" role="tablist" aria-label="Choose review slide">
            {filteredReviews.map((r, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View review ${idx + 1} by ${r.guestName}`}
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveIndex(idx);
                  }}
                  className="py-2 px-1 cursor-pointer flex items-center"
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      active ? 'w-6 bg-[#E8450A]' : 'w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <a
            href={feedbackWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-600 text-[#111827] hover:text-[#E8450A] transition-colors self-start sm:self-auto"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#E8450A]" aria-hidden="true" />
            <span>Share your stay feedback</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
