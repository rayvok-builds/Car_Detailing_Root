import { CheckCircle2, MapPin, Star } from "lucide-react";
import { businessData } from "@/data/businessData";

export function ReviewsAndAreasSection() {
  const { reviews, serviceAreas, socialProof } = businessData;

  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              {socialProof.trustPillText}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              {socialProof.googleRating}★ ({socialProof.reviewCount} Google Reviews)
            </h2>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
            >
              <div>
                <div className="flex items-center gap-0.5" aria-label={`${review.rating}/5`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="mt-4 text-base font-medium leading-snug text-[#0F172A]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-5 border-t border-slate-200/80 pt-3.5">
                <p className="font-heading text-sm font-bold text-[#0F172A]">
                  {review.author}
                </p>
                <p className="text-xs text-slate-500">{review.locationOrService}</p>
                <span className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  {review.dateLabel}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Service Areas */}
        <div className="mt-16 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="font-heading text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              {serviceAreas.heading}
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
              {serviceAreas.subtext}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            {serviceAreas.areas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#0F172A] shadow-xs"
              >
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
