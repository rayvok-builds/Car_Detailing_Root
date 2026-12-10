"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, ChevronLeft, ChevronRight } from "lucide-react";
import { businessData } from "@/data/businessData";
import { EyebrowTag, SectionHeading, SectionSubheading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function BeforeAfterSection() {
  const { beforeAfter } = businessData;
  const [pairIndex, setPairIndex] = useState(0);
  const [sliderPercent, setSliderPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const pairs = beforeAfter.pairs;
  const currentPair = pairs[pairIndex] ?? pairs[0];

  function updateFromClientX(clientX: number) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSliderPercent(Math.max(5, Math.min(95, raw)));
  }

  useEffect(() => {
    if (!isDragging) return;

    function handlePointerMove(e: PointerEvent) {
      updateFromClientX(e.clientX);
    }

    function handleMouseMove(e: MouseEvent) {
      updateFromClientX(e.clientX);
    }

    function stopDragging() {
      setIsDragging(false);
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("mouseup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("mouseup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
    };
  }, [isDragging]);

  if (!currentPair) return null;

  function handlePrev() {
    setPairIndex((prev) => (prev - 1 + pairs.length) % pairs.length);
  }

  function handleNext() {
    setPairIndex((prev) => (prev + 1) % pairs.length);
  }

  return (
    <section
      id="results"
      className="flex min-h-screen flex-col justify-center bg-[#010101] py-20 text-white lg:py-24"
    >
      <div className="mx-auto w-full px-5 sm:px-8">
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
              e.preventDefault();
              setIsDragging(true);
              updateFromClientX(e.clientX);
            }}
            onMouseDown={(e) => {
              e.preventDefault();
              setIsDragging(true);
              updateFromClientX(e.clientX);
            }}
            className={`relative aspect-[16/10] w-full select-none overflow-hidden rounded-[4px] border border-[#222222] bg-[#1B1B1B] touch-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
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
            <div className="pointer-events-none absolute inset-0 select-none">
              <SafeImage
                src={currentPair.afterImageUrl}
                alt={`${currentPair.label} - After`}
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            {/* Before Layer (Clipped Left Side) */}
            <div
              className="pointer-events-none absolute inset-0 select-none overflow-hidden"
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
              <div
                className={`absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#010101] shadow-lg ${
                  isDragging ? "scale-105 cursor-grabbing" : "cursor-grab"
                }`}
              >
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
