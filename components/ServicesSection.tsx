"use client";

import { useEffect, useRef, useState } from "react";
import { businessData } from "@/data/businessData";
import {
  CtaButton,
  EyebrowTag,
  SectionHeading,
  SectionSubheading,
} from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function ServicesSection() {
  const { services, servicesSection } = businessData;
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scales, setScales] = useState<number[]>(() => services.map(() => 1));

  useEffect(() => {
    let rafId = 0;

    function updateScales() {
      const nextScales = services.map((_, index) => {
        const currentEl = cardRefs.current[index];
        const nextEl = cardRefs.current[index + 1];
        if (!currentEl || !nextEl) return 1;

        const currentRect = currentEl.getBoundingClientRect();
        const nextRect = nextEl.getBoundingClientRect();

        const overlapStart = currentRect.bottom;
        const distance = nextRect.top - currentRect.top;
        if (nextRect.top >= overlapStart || distance <= 0) return 1;

        const progress = Math.max(
          0,
          Math.min(1, 1 - distance / Math.max(1, currentRect.height))
        );
        return 1 - progress * 0.045;
      });

      setScales(nextScales);
    }

    function onScroll() {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateScales);
    }

    updateScales();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [services]);

  return (
    <section
      id="services"
      className="min-h-screen bg-[#010101] py-20 text-white lg:py-28"
    >
      <div className="mx-auto w-full px-4 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <TextReveal>
            <EyebrowTag label={servicesSection.eyebrow} tone="dark" centered />
          </TextReveal>
          <TextReveal delay={80} className="mt-3">
            <SectionHeading tone="dark">{servicesSection.heading}</SectionHeading>
          </TextReveal>
          <TextReveal delay={140} className="mt-4">
            <SectionSubheading tone="dark">
              {servicesSection.subtitle}
            </SectionSubheading>
          </TextReveal>
        </div>

        {/* Full-Width Scroll-Stacking Service Cards */}
        <div className="relative mt-12 space-y-8 pb-8 sm:mt-16 sm:space-y-12 lg:pb-16">
          {services.map((service, index) => {
            const topOffset = 72 + index * 22;
            const scale = scales[index] ?? 1;

            return (
              <div
                key={service.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                style={{
                  top: `${topOffset}px`,
                  zIndex: index + 1,
                }}
                className="md:sticky"
              >
                <article
                  style={{
                    transform: `scale(${scale})`,
                    transformOrigin: "top center",
                  }}
                  className={`rounded-[6px] border bg-[#1B1B1B] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-transform duration-150 ease-out sm:p-10 lg:min-h-[500px] lg:p-12 ${
                    service.badge ? "border-[#FD5303]/70" : "border-[#222222]"
                  }`}
                >
                  {/* Main Card Body: Image First on Mobile, Content First on Desktop */}
                  <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
                    <div className="order-1 relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#222222] bg-[#010101] lg:order-2 lg:col-span-6 lg:aspect-[16/11]">
                      <SafeImage
                        src={service.imageUrl}
                        alt={service.title}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>

                    <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-6">
                      <div>
                        <div className="mb-3 flex flex-wrap items-center gap-3">
                          <span className="font-mono text-sm font-semibold uppercase tracking-[0.08em] text-[#FD5303]">
                            {service.priceLabel}
                          </span>
                          {service.badge && (
                            <span className="rounded-[3px] bg-[#FD5303] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                              {service.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="font-heading text-2xl font-normal tracking-[-0.025em] text-white sm:text-3xl lg:text-[40px] lg:leading-[44px]">
                          <span className="mr-3 font-mono text-[#FD5303]">
                            {service.number}
                          </span>
                          {service.title}
                        </h3>
                        <p className="mt-4 text-[17px] font-normal leading-[24px] tracking-[0.26px] text-[#AAAAAA]">
                          {service.shortDescription}
                        </p>
                      </div>

                      {/* What's Included */}
                      <div className="mt-7 border-t border-[#222222] pt-6">
                        <div className="mb-3 font-mono text-xs uppercase tracking-[0.12em] text-[#666666]">
                          {servicesSection.includedLabel}
                        </div>
                        <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                          {service.includedItems.map((item) => (
                            <div
                              key={item}
                              className="flex items-center gap-2.5 text-[15px] text-[#E5E5E5]"
                            >
                              <span className="font-mono text-base leading-none text-[#FD5303]">
                                +
                              </span>
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8">
                        <CtaButton
                          label={service.ctaLabel}
                          href={service.whatsappUrl}
                          external
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
