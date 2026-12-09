"use client";

import { businessData } from "@/data/businessData";
import { DynamicIcon } from "./DynamicIcon";
import { useQuoteSelection } from "./QuoteSelectionContext";
import { SafeImage } from "./SafeImage";

export function ServicesSection() {
  const { services, brand } = businessData;
  const { selectServiceAndScroll } = useQuoteSelection();

  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
            {brand.tagline}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            {brand.name} {brand.city}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-slate-300 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <SafeImage
                  src={service.imageUrl}
                  alt={service.title}
                  fallbackIcon={service.iconName}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute left-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#0F172A]/85 text-white shadow-xs backdrop-blur-sm">
                  <DynamicIcon name={service.iconName} className="h-5 w-5 text-white" />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-bold tracking-tight text-[#0F172A]">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-snug text-slate-600">
                  {service.shortDescription}
                </p>

                <button
                  type="button"
                  onClick={() => selectServiceAndScroll(service.id)}
                  className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
                >
                  {service.ctaLabel}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
