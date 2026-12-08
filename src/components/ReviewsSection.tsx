import { ArrowUpRight, ExternalLink, MessageCircle, Star } from 'lucide-react';
import { PROPERTY_CONFIG } from '../config/propertyConfig';
import { buildWhatsAppUrl } from '../utils/bookingUtils';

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
  const { brand, reviews, externalGalleries } = PROPERTY_CONFIG;
  const hasVerifiedReviews = reviews.length > 0;

  const averageRating = hasVerifiedReviews
    ? (
        reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length
      ).toFixed(1)
    : null;

  const feedbackWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${brand.name}, I recently stayed at your Erragadda property and would like to share my verified guest review:`
  );

  return (
    <section id="reviews" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#E8450A]">
              Guest Feedback &amp; Ratings
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-[42px] font-medium leading-[1.08] text-[#111827]">
              Verified Guest Reviews
            </h2>
          </div>

          {hasVerifiedReviews && averageRating ? (
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-medium text-[#111827] tabular-nums">
                {averageRating} / 5
              </span>
              <div className="flex flex-col gap-1">
                <StarRatingDisplay rating={Number(averageRating)} />
                <span className="text-xs text-[#64748B] tabular-nums">
                  Based on {reviews.length} verified{' '}
                  {reviews.length === 1 ? 'stay' : 'stays'}
                </span>
              </div>
            </div>
          ) : (
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#64748B]">
              Only owner-verified guest reviews are published hereâ€”ratings are never fabricated or estimated.
            </p>
          )}
        </div>

        {hasVerifiedReviews ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <StarRatingDisplay rating={review.rating} />
                    <span className="text-xs font-semibold text-[#111827] tabular-nums">
                      {review.rating.toFixed(1)} / 5
                    </span>
                  </div>

                  <blockquote className="mt-4 font-display text-xl leading-snug text-[#111827]">
                    &ldquo;{review.comment}&rdquo;
                  </blockquote>
                </div>

                <footer className="mt-6 border-t border-[#F1F5F9] pt-4">
                  <p className="text-sm font-semibold text-[#111827]">
                    {review.guestName}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]">
                    <span>{review.stayType}</span>
                    <span aria-hidden="true">Â·</span>
                    <span>{review.locationContext}</span>
                    <span aria-hidden="true">Â·</span>
                    <span>{review.stayDate}</span>
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-[#E8450A]">
                    {review.sourceLabel}
                  </p>
                </footer>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h3 className="font-display text-2xl sm:text-[28px] font-medium leading-[1.15] text-[#111827]">
                  Verified Guest Testimonials Pending Owner Confirmation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  Verified guest reviews and star ratings for {brand.name} in Erragadda are added directly once confirmed by the property owner. You can inspect live guest listings on travel platforms below or send your stay feedback via WhatsApp.
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {externalGalleries.map((listing) => (
                    <a
                      key={listing.platform}
                      href={listing.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-medium text-[#111827] transition-colors hover:border-[#111827] hover:bg-[#111827] hover:text-[#F7F4ED] whitespace-nowrap shrink-0"
                    >
                      <span>{listing.platform} Listing</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <a
                href={feedbackWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full sm:w-fit items-center justify-between sm:justify-start gap-3 rounded-sm bg-[#111827] py-2 pl-5 pr-2 text-xs font-semibold text-[#F7F4ED] transition-colors duration-150 hover:bg-[#1E293B] whitespace-nowrap shrink-0"
              >
                <span className="flex items-center gap-2">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Share Stay Review</span>
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-[#E5BA73] text-[#1E293B]">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}


