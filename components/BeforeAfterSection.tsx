"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeftRight, ChevronLeft, ChevronRight } from "lucide-react";
import { businessData, type BeforeAfterPair } from "@/data/businessData";
import { EyebrowTag, SectionHeading, SectionSubheading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

gsap.registerPlugin(ScrollTrigger);

function ScrollRevealBeforeAfterCard({ pair }: { pair: BeforeAfterPair }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [revealPercent, setRevealPercent] = useState(0);

  useEffect(() => {
    let rafId = 0;

    function updateProgress() {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      const startY = vh * 0.2;
      const endY = -vh * 0.14;
      const raw = ((startY - rect.top) / Math.max(1, startY - endY)) * 100;
      setRevealPercent(Math.max(0, Math.min(100, raw)));
    }

    function onScroll() {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateProgress);
    }

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const lineOpacity = revealPercent > 1 && revealPercent < 99 ? 1 : 0;

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-[4/4.6] w-full max-w-[440px] overflow-hidden rounded-[15px] border border-[#222222] bg-[#1B1B1B]"
    >
      <figure className="relative m-0 h-full w-full">
        <SafeImage
          src={pair.beforeImageUrl}
          alt={`${pair.label} - Before`}
          sizes="(max-width: 768px) 100vw, 440px"
          className="object-cover"
        />
        <figcaption className="pointer-events-none absolute bottom-10 right-5 rounded-[4px] bg-[#010101]/65 px-3 py-1 text-[16px] font-medium text-[#f3edd4] backdrop-blur-xs">
          Before
        </figcaption>
      </figure>

      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          clipPath: `polygon(0 0, 100% 0, 100% ${revealPercent}%, 0 ${revealPercent}%)`,
        }}
      >
        <figure className="relative m-0 h-full w-full">
          <SafeImage
            src={pair.afterImageUrl}
            alt={`${pair.label} - After`}
            sizes="(max-width: 768px) 100vw, 440px"
            className="object-cover"
          />
          <figcaption className="pointer-events-none absolute left-5 top-8 rounded-[4px] bg-[#010101]/65 px-3 py-1 text-[16px] font-medium text-[#f3edd4] backdrop-blur-xs">
            After
          </figcaption>
        </figure>
      </div>

      <div
        className="pointer-events-none absolute left-0 h-[3px] w-full bg-[#f3edd4] transition-opacity duration-150"
        style={{
          top: `calc(${revealPercent}% - ${revealPercent >= 99 ? 3 : 0}px)`,
          opacity: lineOpacity,
        }}
      />
    </div>
  );
}

export function BeforeAfterSection() {
  const { beforeAfter } = businessData;
  const [pairIndex, setPairIndex] = useState(0);
  const [sliderPercent, setSliderPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const comparisonPinRef = useRef<HTMLDivElement | null>(null);
  const afterWrapperRef = useRef<HTMLDivElement | null>(null);
  const afterImgRef = useRef<HTMLImageElement | null>(null);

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

  useEffect(() => {
    const pinEl = comparisonPinRef.current;
    const afterWrapper = afterWrapperRef.current;
    const afterImg = afterImgRef.current;
    if (!pinEl || !afterWrapper || !afterImg) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: "center center",
          end: () => "+=" + pinEl.offsetWidth,
          scrub: true,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "none" },
      });

      tl.fromTo(afterWrapper, { xPercent: 100, x: 0 }, { xPercent: 0 }).fromTo(
        afterImg,
        { xPercent: -100, x: 0 },
        { xPercent: 0 },
        0
      );
    }, pinEl);

    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, []);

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
      className="min-h-screen bg-[#010101] py-16 text-white lg:py-24"
    >
      {/* Part 1: Interactive Drag-and-Drop Before & After Comparison */}
      <div className="mx-auto w-full px-4 sm:px-8">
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

        <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center gap-5 md:flex-row md:justify-center md:gap-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous before and after comparison"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#222222] bg-[#1B1B1B] text-[#FD5303] transition-colors hover:border-[#FD5303]/60 md:flex"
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
            className={`relative aspect-[4/4.2] w-full select-none overflow-hidden rounded-[6px] border border-[#222222] bg-[#1B1B1B] touch-none sm:aspect-[16/10] ${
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
            <div className="pointer-events-none absolute inset-0 select-none">
              <SafeImage
                src={currentPair.afterImageUrl}
                alt={`${currentPair.label} - After`}
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
            </div>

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
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#222222] bg-[#1B1B1B] text-[#FD5303] transition-colors hover:border-[#FD5303]/60 md:flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Mobile Arrow Controls */}
          <div className="flex items-center justify-center gap-3 md:hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous before and after comparison"
              className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#222222] bg-[#1B1B1B] text-[#FD5303] transition-colors hover:border-[#FD5303]/60"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next before and after comparison"
              className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#222222] bg-[#1B1B1B] text-[#FD5303] transition-colors hover:border-[#FD5303]/60"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Part 2: Two Side-by-Side Vertical Scroll-Reveal Components */}
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:mt-16">
          {beforeAfter.scrollCards.slice(0, 2).map((card) => (
            <ScrollRevealBeforeAfterCard key={card.id} pair={card} />
          ))}
        </div>
      </div>

      {/* Part 3: Full-Width Horizontal GSAP ScrollTrigger Comparison */}
      <div className="mt-14 lg:mt-16">
        <div className="px-4 pb-6 text-center sm:px-8">
          <h3 className="font-mono text-[15px] font-normal uppercase tracking-[0.26px] text-[#AAAAAA]">
            {beforeAfter.fullWidthComparison.heading}
          </h3>
        </div>

        <div ref={comparisonPinRef} className="w-full px-4 sm:px-8">
          <div className="relative aspect-[16/9] max-h-[78vh] w-full overflow-hidden rounded-[22px] border border-[#222222] bg-[#1B1B1B]">
            <div className="absolute inset-0 h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={beforeAfter.fullWidthComparison.beforeImageUrl}
                alt="Before detailing"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              ref={afterWrapperRef}
              className="absolute inset-0 h-full w-full overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={afterImgRef}
                src={beforeAfter.fullWidthComparison.afterImageUrl}
                alt="After detailing"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
