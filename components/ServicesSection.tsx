"use client";

import { useState } from "react";
import { businessData } from "@/data/businessData";
import {
  CtaButton,
  EyebrowTag,
  SectionHeading,
  SectionSubheading,
} from "./BrandElements";
import { useQuoteSelection } from "./QuoteSelectionContext";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function ServicesSection() {
  const { services, servicesSection } = businessData;
  const { selectServiceAndScroll } = useQuoteSelection();
  const [activeId, setActiveId] = useState(services[0]?.id ?? "");

  const activeService =
    services.find((item) => item.id === activeId) ?? services[0];

  if (!activeService) return null;

  return (
    <section
      id="services"
      className="flex min-h-screen flex-col justify-center bg-[#010101] py-20 text-white lg:py-28"
    >
      <div className="mx-auto w-full px-5 sm:px-8">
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

        {/* Interactive Selector + Detail Card */}
        <div className="mt-12 grid items-start gap-8 lg:mt-16 lg:grid-cols-12">
          {/* Left Numbered List */}
          <div className="space-y-1 lg:col-span-4">
            {services.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`flex w-full items-center gap-4 rounded-[4px] px-4 py-4 text-left transition-colors ${
                    isActive
                      ? "border border-[#222222] bg-[#1B1B1B]"
                      : "border border-transparent border-b-[#222222] hover:bg-[#1B1B1B]/40"
                  }`}
                >
                  <span
                    className={`font-mono text-sm ${
                      isActive ? "text-[#FD5303]" : "text-[#666666]"
                    }`}
                  >
                    {service.number}
                  </span>
                  <span
                    className={`text-[15px] font-medium ${
                      isActive ? "text-[#FD5303]" : "text-[#AAAAAA]"
                    }`}
                  >
                    {service.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Featured Detail Card */}
          <div className="rounded-[4px] border border-[#222222] bg-[#1B1B1B] p-6 sm:p-8 lg:col-span-8">
            <div className="grid items-start gap-6 md:grid-cols-12">
              <div className="flex flex-col justify-between md:col-span-6">
                <div>
                  <h3 className="font-heading text-2xl font-normal tracking-[-0.02em] text-white sm:text-[28px]">
                    {activeService.title}
                  </h3>
                  <p className="mt-3 text-[17px] font-normal leading-[22px] tracking-[0.26px] text-[#AAAAAA]">
                    {activeService.shortDescription}
                  </p>
                </div>

                <div className="mt-8">
                  <div className="font-heading text-xl font-normal tracking-[-0.02em] text-white sm:text-2xl">
                    {activeService.priceLabel}
                  </div>
                  <div className="mt-4">
                    <CtaButton
                      label={activeService.ctaLabel}
                      onClick={() => selectServiceAndScroll(activeService.id)}
                    />
                  </div>
                </div>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#010101] md:col-span-6">
                <SafeImage
                  src={activeService.imageUrl}
                  alt={activeService.title}
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="my-6 border-t border-[#222222]" />

            <div>
              <div className="mb-3 text-xs font-medium text-[#AAAAAA]">
                What&apos;s Included:
              </div>
              <div className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {activeService.includedItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[#E5E5E5]"
                  >
                    <span className="font-mono text-sm leading-none text-[#FD5303]">
                      +
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
