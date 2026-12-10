"use client";

import { useRef, useState } from "react";
import { ArrowLeftRight, ChevronLeft, ChevronRight } from "lucide-react";
import { businessData } from "@/data/businessData";
import { EyebrowTag, SectionHeading, SectionSubheading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function BeforeAfterSection() {
  const { beforeAfter } = businessData;
  const [pairIndex, setPairIndex] = useState(0);
  const [sliderPercent, setSliderPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const pairs = beforeAfter.pairs;
  const currentPair = pairs[pairIndex] ?? pairs[0];
  if (!currentPair) return null;

  function updateFromClientX(clientX: number) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSliderPercent(Math.max(5, Math.min(95, raw)));
  }

  function handlePrev() {
    setPairIndex((prev) => (prev - 1 + pairs.length) % pairs.length);
  }

  function handleNext() {
    setPairIndex((prev) => (prev + 1) % pairs.length);
  }

  return (
    <section id="results" className="bg-[#010101] py-20 text-white lg:py-24">
      <div className="mx-auto px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <TextReveal>
            <EyebrowTag label={beforeAfter.eyebrow} tone="dark" centered />
          </TextReveal>
          <TextReveal delay={80} className="mt-3">
            <SectionHeading tone="dark">{beforeAfter.heading}</SectionHeading>
          </TextReveal>
          <TextReveal delay={140} className="mt-4">
            <SectionSubheading tone="dark">
              {beforeAfter.subtitle}
            </SectionSubheading>
          </TextReveal>
        </div>

        <div className="mx-auto mt-10 flex max-w-4xl items-center justify-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous before and after comparison"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#222222] bg-[#1B1B1B] text-[#FD5303] transition-colors hover:border-[#FD5303]/60"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={containerRef}
            onPointerDown={(e) => {
              isDraggingRef.current = true;
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (isDraggingRef.current) {
                updateFromClientX(e.clientX);
              }
            }}
            onPointerUp={() => {
              isDraggingRef.current = false;
            }}
            onPointerCancel={() => {
              isDraggingRef.current = false;
            }}
            className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-[4px] border border-[#222222] bg-[#1B1B1B] touch-none"
            role="slider"
            aria-label="Before and after comparison slider"
            aria-valuemin={5}
            aria-valuemax={95}
            aria-valuenow={Math.round(sliderPercent)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                setSliderPercent((p) => Math.max(5, p - 4));
              } else if (e.key === "ArrowRight") {
                setSliderPercent((p) => Math.min(95, p + 4));
              }
            }}
          >
            {/* After Layer (Full Base) */}
            <SafeImage
              src={currentPair.afterImageUrl}
              alt={`${currentPair.label} - After`}
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />

            {/* Before Layer (Clipped Left Side) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
            >
              <SafeImage
                src={currentPair.beforeImageUrl}
                alt={`${currentPair.label} - Before`}
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            {/* Subtle Corner Labels */}
            <span className="pointer-events-none absolute left-3 top-3 rounded-[3px] bg-[#010101]/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
              Before
            </span>
            <span className="pointer-events-none absolute right-3 top-3 rounded-[3px] bg-[#010101]/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
              After
            </span>

            {/* Vertical Divider & Centered Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-md"
              style={{ left: `${sliderPercent}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#010101] shadow-lg">
                <ArrowLeftRight className="h-4 w-4" />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next before and after comparison"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#222222] bg-[#1B1B1B] text-[#FD5303] transition-colors hover:border-[#FD5303]/60"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-[#666666]">
          {currentPair.label}
        </div>
      </div>
    </section>
  );
}
