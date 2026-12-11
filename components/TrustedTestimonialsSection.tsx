"use client";

import { useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { businessData, type ReviewItem } from "@/data/businessData";
import { SectionHeading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

function getReviewImages(review: ReviewItem): string[] {
  const rawList =
    review.carImageUrls && review.carImageUrls.length > 0
      ? review.carImageUrls
      : review.carImageUrl
        ? [review.carImageUrl]
        : [];

  return rawList.map((url) => url.trim()).filter(Boolean);
}

function TestimonialImageSlider({
  images,
  altBase,
}: {
  images: string[];
  altBase: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const count = images.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const currentSrc = images[safeIndex] ?? "";

  const goPrev = () => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = () => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null || count <= 1) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;
    const delta = touchStartX - endX;
    if (Math.abs(delta) > 36) {
      if (delta > 0) goNext();
      else goPrev();
    }
    setTouchStartX(null);
  };

  return (
    <div
      className="group relative aspect-[16/10] w-full overflow-hidden bg-[#E5E5E5]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <SafeImage
        key={currentSrc}
        src={currentSrc}
        alt={count > 1 ? `${altBase} (${safeIndex + 1} of ${count})` : altBase}
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />

      {count > 1 && (
        <>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent" />

          <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-black/65 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
            {safeIndex + 1} / {count}
          </span>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous vehicle image"
            className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5303]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next vehicle image"
            className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5303]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div
            className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5"
            role="tablist"
            aria-label="Vehicle photos"
          >
            {images.map((url, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={`${url}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View image ${idx + 1} of ${count}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    isActive
                      ? "w-5 bg-[#FD5303]"
                      : "w-2 bg-white/75 hover:bg-white"
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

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
            <div className="flex items-center gap-4 rounded-[4px] border border-[#D4D4D4] bg-[#F5F5F5] px-5 py-3.5 text-[#010101] shadow-xs">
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
                <div className="mt-1 text-xs font-medium text-[#222222]">
                  {trustedTestimonials.googleReviewsLabel} •{" "}
                  {trustedTestimonials.clientCountLabel}
                </div>
              </div>
            </div>
          </TextReveal>
        </div>

        {/* Top 3 Cards: Image -> 1. Name -> 2. Their Services -> 3. Stars -> 4. Feedback */}
        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-12">
          {topThree.map((review, index) => (
            <TextReveal key={review.id} delay={index * 90}>
              <article className="flex h-full flex-col overflow-hidden rounded-[6px] border border-[#D4D4D4] bg-[#F5F5F5]">
                <TestimonialImageSlider
                  images={getReviewImages(review)}
                  altBase={`${review.author} — ${review.locationOrService}`}
                />

                <div className="flex flex-1 flex-col p-6">
                  {/* 1. Name (High-contrast dark) */}
                  <div className="text-[17px] font-semibold text-[#010101]">
                    {review.author}
                  </div>

                  {/* 2. Their Services */}
                  <div className="mt-0.5 text-xs font-semibold text-neutral-600">
                    {review.locationOrService}
                  </div>

                  {/* 3. The Stars */}
                  <div className="mt-3 flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                  </div>

                  {/* 4. The Feedback (High-contrast dark body) */}
                  <p className="mt-3 text-[15px] font-normal leading-[23px] text-[#111111]">
                    {review.quote}
                  </p>
                </div>
              </article>
            </TextReveal>
          ))}
        </div>
        {/** See all reviews button */}
        
      </div>
    </section>
  );
}
