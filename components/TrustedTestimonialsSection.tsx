import { Star } from "lucide-react";
import { businessData } from "@/data/businessData";
import { SectionHeading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function TrustedTestimonialsSection() {
  const { trustedTestimonials, reviews, socialProof } = businessData;
  const topThree = reviews.slice(0, 3);

  return (
    <section
      id="reviews"
      className="flex min-h-screen flex-col justify-center bg-white py-16 text-[#010101] lg:py-24"
    >
      <div className="mx-auto w-full px-4 sm:px-8">
        {/* Header: Single Heading + Google 5-Star / 30+ Clients Widget */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <TextReveal>
            <SectionHeading tone="light">
              {trustedTestimonials.heading}
            </SectionHeading>
          </TextReveal>

          <TextReveal delay={140}>
            <div className="flex items-center gap-4 rounded-[4px] border border-[#E5E5E5] bg-[#F8F8F8] px-5 py-3.5 text-[#010101] shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white shadow-2xs">
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-label="Google">
                  <path
                    fill="#4285F4"
                    d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-1 2.3-2 3v2.5h3.2c1.9-1.7 3.1-4.3 3.1-7.3z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 22c2.7 0 5-.9 6.7-2.5l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-4.9-1.8-5.7-4.2H3v2.6C4.7 19.8 8.1 22 12 22z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M6.3 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H3C2.4 8.9 2 10.4 2 12s.4 3.1 1 4.4l3.3-2.6z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 2.9 14.7 2 12 2 8.1 2 4.7 4.2 3 7.6l3.3 2.6C7.1 7.8 9.3 6 12 6z"
                  />
                </svg>
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-[#010101]">
                    {socialProof.googleRating}
                  </span>
                </div>
                <div className="mt-1 text-xs font-medium text-[#666666]">
                  {trustedTestimonials.googleReviewsLabel} •{" "}
                  {trustedTestimonials.clientCountLabel}
                </div>
              </div>
            </div>
          </TextReveal>
        </div>

        {/* Top 3 Car Image + Customer Feedback Cards (No car model names) */}
        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-12">
          {topThree.map((review, index) => (
            <TextReveal key={review.id} delay={index * 90}>
              <article className="flex h-full flex-col overflow-hidden rounded-[4px] border border-[#E5E5E5] bg-[#F8F8F8]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5E5E5]">
                  <SafeImage
                    src={review.carImageUrl}
                    alt={`${review.author} — ${review.locationOrService}`}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-[16px] leading-[24px] text-[#010101]">
                      {review.quote}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E5E5E5] pt-4">
                    <div>
                      <div className="text-sm font-medium text-[#FD5303]">
                        {review.author}
                      </div>
                      <div className="text-xs text-[#666666]">
                        {review.locationOrService}
                      </div>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#666666]">
                      {trustedTestimonials.verifiedBadgeLabel}
                    </span>
                  </div>
                </div>
              </article>
            </TextReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
