"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { businessData } from "@/data/businessData";
import { EyebrowTag, SectionHeading } from "./BrandElements";
import { TextReveal } from "./TextReveal";

export function FaqSection() {
  const { faqSection, faqItems } = businessData;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="flex min-h-screen flex-col justify-center bg-[#E5E5E5] py-20 text-[#010101] lg:py-28"
    >
      <div className="mx-auto w-full px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <TextReveal>
            <EyebrowTag label={faqSection.eyebrow} tone="light" centered />
          </TextReveal>
          <TextReveal delay={80} className="mt-3">
            <SectionHeading tone="light">{faqSection.heading}</SectionHeading>
          </TextReveal>
        </div>

        {/* 2-Column Accordion Grid */}
        <div className="mx-auto mt-12 grid max-w-4xl gap-x-10 md:grid-cols-2">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="border-b border-[#CCCCCC]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#FD5303]"
                >
                  <span className="text-xs font-medium md:text-[20px] text-[#010101] sm:text-[13px]">
                    {item.question}
                  </span>
                  <span className="shrink-0 text-[#FD5303]">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-4 pr-6 text-xs leading-relaxed text-[#666666]">
                    {item.shortAnswer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
