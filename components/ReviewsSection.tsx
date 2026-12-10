"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { businessData } from "@/data/businessData";
import { EyebrowTag, SectionHeading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function ReviewsSection() {
  const { reviewsSection, reviews } = businessData;
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = Math.min(3, reviews.length);
  const visibleReviews = Array.from({ length: visibleCount }).map(
    (_, offset) => reviews[(startIndex + offset) % reviews.length]
  );

  function handlePrev() {
    setStartIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }

  function handleNext() {
    setStartIndex((prev) => (prev + 1) % reviews.length);
  }

  return (
    <section id="reviews" className="bg-[#010101] py-20 text-white lg:py-24">
      <div className="mx-auto px-5 sm:px-8">
        {/* Header with Prev / Next Buttons */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <TextReveal>
              <EyebrowTag label={reviewsSection.eyebrow} tone="dark" />
            </TextReveal>
            <TextReveal delay={80} className="mt-3">
              <SectionHeading tone="dark">
                {reviewsSection.heading}
              </SectionHeading>
            </TextReveal>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#222222] bg-[#1B1B1B] text-[#FD5303] transition-colors hover:border-[#FD5303]/60"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#222222] bg-[#1B1B1B] text-[#FD5303] transition-colors hover:border-[#FD5303]/60"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3 Review Cards */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex min-h-[260px] flex-col justify-between rounded-[4px] border border-[#222222] bg-[#1B1B1B] p-6"
            >
              <p className="text-[13px] leading-[1.6] text-[#E5E5E5] sm:text-sm">
                {review.quote}
              </p>

              <div className="mt-10 flex items-end justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-[#FD5303]">
                    {review.author}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#AAAAAA]">
                    {review.locationOrService}
                  </div>
                </div>

                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[3px] border border-[#222222] bg-[#010101]">
                  <SafeImage
                    src={review.avatarUrl}
                    alt={review.author}
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
