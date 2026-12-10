"use client";

import { useEffect, useRef } from "react";
import { businessData } from "@/data/businessData";
import { EyebrowTag, SectionHeading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

function ParallaxWorkCard({
  src,
  alt,
  aspectClass,
  sizes,
  speed = 28,
}: {
  src: string;
  alt: string;
  aspectClass: string;
  sizes: string;
  speed?: number;
}) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    function updateParallax() {
      const frame = frameRef.current;
      const inner = innerRef.current;
      if (!frame || !inner) return;

      const rect = frame.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = viewportHeight / 2;
      const normalized = Math.max(
        -1,
        Math.min(1, (viewportCenter - elementCenter) / viewportHeight)
      );
      const offsetY = normalized * speed;
      inner.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
    }

    function onScroll() {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateParallax);
    }

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [speed]);

  return (
    <div
      ref={frameRef}
      className={`relative ${aspectClass} overflow-hidden rounded-[16px] border border-[#222222] bg-[#1B1B1B]`}
    >
      <div
        ref={innerRef}
        className="relative -top-[10%] h-[120%] w-full will-change-transform"
      >
        <SafeImage
          src={src}
          alt={alt}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    </div>
  );
}

export function RecentWorkSection() {
  const { recentWork } = businessData;

  const tallLeft = recentWork.items.find((i) => i.placement === "tall-left");
  const wideRight = recentWork.items.find((i) => i.placement === "wide-right");
  const centerWide = recentWork.items.find((i) => i.placement === "center-wide");
  const bottomLeft = recentWork.items.find((i) => i.placement === "bottom-left");
  const bottomRight = recentWork.items.find((i) => i.placement === "bottom-right");

  return (
    <section className="flex min-h-screen flex-col justify-center bg-[#010101] py-20 text-white lg:py-28">
      <div className="mx-auto w-full px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <TextReveal>
            <EyebrowTag label={recentWork.eyebrow} tone="dark" centered />
          </TextReveal>
          <TextReveal delay={80} className="mt-3">
            <SectionHeading tone="dark">{recentWork.heading}</SectionHeading>
          </TextReveal>
        </div>

        <div className="mt-14 space-y-14 lg:space-y-16">
          {/* Row 1: Tall Left + Wide Right */}
          <div className="grid items-start gap-8 md:grid-cols-12">
            {tallLeft && (
              <div className="md:col-span-4">
                <ParallaxWorkCard
                  src={tallLeft.imageUrl}
                  alt={tallLeft.title}
                  aspectClass="aspect-[3/4]"
                  sizes="(max-width: 768px) 100vw, 380px"
                  speed={34}
                />
                <div className="mt-3 text-sm font-normal text-[#E5E5E5]">
                  {tallLeft.title}
                </div>
              </div>
            )}

            {wideRight && (
              <div className="md:col-span-6 md:col-start-7">
                <div className="mb-3 text-sm font-normal text-[#E5E5E5]">
                  {wideRight.title}
                </div>
                <ParallaxWorkCard
                  src={wideRight.imageUrl}
                  alt={wideRight.title}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, 560px"
                  speed={26}
                />
              </div>
            )}
          </div>

          {/* Row 2: Centered Wide */}
          {centerWide && (
            <div className="mx-auto max-w-xl">
              <ParallaxWorkCard
                src={centerWide.imageUrl}
                alt={centerWide.title}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 768px) 100vw, 576px"
                speed={32}
              />
              <div className="mt-3 text-sm font-normal text-[#E5E5E5]">
                {centerWide.title}
              </div>
            </div>
          )}

          {/* Row 3: Bottom Left + Bottom Right */}
          <div className="grid items-end gap-8 md:grid-cols-12">
            {bottomLeft && (
              <div className="md:col-span-5">
                <ParallaxWorkCard
                  src={bottomLeft.imageUrl}
                  alt={bottomLeft.title}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, 480px"
                  speed={28}
                />
                <div className="mt-3 text-sm font-normal text-[#E5E5E5]">
                  {bottomLeft.title}
                </div>
              </div>
            )}

            {bottomRight && (
              <div className="md:col-span-5 md:col-start-8">
                <div className="mb-3 text-sm font-normal text-[#E5E5E5]">
                  {bottomRight.title}
                </div>
                <ParallaxWorkCard
                  src={bottomRight.imageUrl}
                  alt={bottomRight.title}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, 480px"
                  speed={36}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
