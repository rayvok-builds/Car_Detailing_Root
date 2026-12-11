"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { businessData, type RecentWorkItem } from "@/data/businessData";
import { EyebrowTag, SectionHeading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

function isLikelyVideoUrl(url: string): boolean {
  return (
    /\.(mp4|webm|mov|m4v|ogg)(\?|#|$)/i.test(url) ||
    /\/video\/upload\//i.test(url)
  );
}

function resolveRecentWorkMedia(item: RecentWorkItem) {
  const imageCandidate = item.imageUrl?.trim() ?? "";
  const videoCandidate = item.videoUrl?.trim() ?? "";
  const galleryCandidates = (item.imageUrls ?? [])
    .map((u) => u.trim())
    .filter(Boolean);

  const nonVideoGallery = galleryCandidates.filter((u) => !isLikelyVideoUrl(u));
  const fallbackImages =
    nonVideoGallery.length > 0
      ? nonVideoGallery
      : imageCandidate && !isLikelyVideoUrl(imageCandidate)
        ? [imageCandidate]
        : [];

  if (item.mediaType === "video") {
    const videoSrc =
      videoCandidate ||
      (isLikelyVideoUrl(imageCandidate) ? imageCandidate : "") ||
      galleryCandidates.find((u) => isLikelyVideoUrl(u)) ||
      imageCandidate;

    return {
      isVideo: Boolean(videoSrc),
      videoSrc,
      posterSrc: fallbackImages[0] ?? "",
      images: fallbackImages,
    };
  }

  if (videoCandidate) {
    return {
      isVideo: true,
      videoSrc: videoCandidate,
      posterSrc: fallbackImages[0] ?? "",
      images: fallbackImages,
    };
  }

  if (galleryCandidates.length === 0 && isLikelyVideoUrl(imageCandidate)) {
    return {
      isVideo: true,
      videoSrc: imageCandidate,
      posterSrc: "",
      images: [] as string[],
    };
  }

  return {
    isVideo: false,
    videoSrc: "",
    posterSrc: "",
    images: fallbackImages,
  };
}

function RecentWorkImageGrid({
  images,
  title,
  sizes,
  onSelectImage,
}: {
  images: string[];
  title: string;
  sizes: string;
  onSelectImage: (index: number) => void;
}) {
  const visibleImages = images.slice(0, 4);
  const extraCount = images.length - 4;
  const isThree = visibleImages.length === 3;

  return (
    <div
      className={`grid h-full w-full gap-1.5 bg-[#010101] p-1.5 ${
        visibleImages.length >= 2 ? "grid-cols-2" : "grid-cols-1"
      } ${visibleImages.length >= 3 ? "grid-rows-2" : ""}`}
    >
      {visibleImages.map((src, idx) => {
        const spanClass = isThree && idx === 0 ? "row-span-2" : "";
        const isOverflowTile = idx === 3 && extraCount > 0;

        return (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => onSelectImage(idx)}
            aria-label={`View ${title} image ${idx + 1} of ${images.length}`}
            className={`group/tile relative h-full w-full overflow-hidden rounded-[10px] bg-[#1B1B1B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5303] ${spanClass}`}
          >
            <SafeImage
              src={src}
              alt={`${title} — photo ${idx + 1}`}
              sizes={sizes}
              className="object-cover transition-transform duration-500 group-hover/tile:scale-105"
            />
            {isOverflowTile && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-lg font-semibold text-white backdrop-blur-[1px] transition-colors group-hover/tile:bg-black/50">
                +{extraCount}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

function ParallaxWorkCard({
  item,
  aspectClass,
  sizes,
  speed = 28,
  onOpenLightbox,
}: {
  item: RecentWorkItem;
  aspectClass: string;
  sizes: string;
  speed?: number;
  onOpenLightbox: (title: string, images: string[], startIndex: number) => void;
}) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const { isVideo, videoSrc, posterSrc, images } = resolveRecentWorkMedia(item);
  const showVideo = isVideo && Boolean(videoSrc) && !videoFailed;
  const isMultiImageGrid = !showVideo && images.length > 1;

  useEffect(() => {
    setVideoFailed(false);
  }, [videoSrc]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !showVideo) return;
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.play().catch(() => {
      // Autoplay fallback handled gracefully
    });
  }, [showVideo, videoSrc]);

  useEffect(() => {
    if (isMultiImageGrid) return;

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
  }, [speed, isMultiImageGrid]);

  return (
    <div
      ref={frameRef}
      className={`relative ${aspectClass} overflow-hidden rounded-[16px] border border-[#222222] bg-[#1B1B1B]`}
    >
      {isMultiImageGrid ? (
        <RecentWorkImageGrid
          images={images}
          title={item.title}
          sizes={sizes}
          onSelectImage={(index) => onOpenLightbox(item.title, images, index)}
        />
      ) : (
        <div
          ref={innerRef}
          className="relative -top-[10%] h-[120%] w-full will-change-transform"
        >
          {showVideo ? (
            <video
              ref={videoRef}
              key={videoSrc}
              src={videoSrc}
              poster={posterSrc || undefined}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={item.title}
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <SafeImage
              src={images[0] ?? ""}
              alt={item.title}
              sizes={sizes}
              className="object-cover"
            />
          )}
        </div>
      )}
    </div>
  );
}

export function RecentWorkSection() {
  const { recentWork } = businessData;
  const [lightbox, setLightbox] = useState<{
    title: string;
    images: string[];
    index: number;
  } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.images.length) % prev.images.length,
              }
            : null
        );
      } else if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.images.length }
            : null
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const openLightbox = (title: string, images: string[], startIndex: number) => {
    setLightbox({ title, images, index: startIndex });
  };

  const tallLeft = recentWork.items.find((i) => i.placement === "tall-left");
  const wideRight = recentWork.items.find((i) => i.placement === "wide-right");
  const centerWide = recentWork.items.find((i) => i.placement === "center-wide");
  const bottomLeft = recentWork.items.find((i) => i.placement === "bottom-left");
  const bottomRight = recentWork.items.find((i) => i.placement === "bottom-right");

  const featuredIds = new Set(
    [tallLeft, wideRight, centerWide, bottomLeft, bottomRight]
      .filter((i): i is RecentWorkItem => Boolean(i))
      .map((i) => i.id)
  );
  const extraItems = recentWork.items.filter((i) => !featuredIds.has(i.id));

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
                  item={tallLeft}
                  aspectClass="aspect-[3/4]"
                  sizes="(max-width: 768px) 100vw, 380px"
                  speed={34}
                  onOpenLightbox={openLightbox}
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
                  item={wideRight}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, 560px"
                  speed={26}
                  onOpenLightbox={openLightbox}
                />
              </div>
            )}
          </div>

          {/* Row 2: Centered Wide */}
          {centerWide && (
            <div className="mx-auto max-w-xl">
              <ParallaxWorkCard
                item={centerWide}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 768px) 100vw, 576px"
                speed={32}
                onOpenLightbox={openLightbox}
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
                  item={bottomLeft}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, 480px"
                  speed={28}
                  onOpenLightbox={openLightbox}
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
                  item={bottomRight}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, 480px"
                  speed={36}
                  onOpenLightbox={openLightbox}
                />
              </div>
            )}
          </div>

          {/* Any Additional Recent Work Items */}
          {extraItems.length > 0 && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {extraItems.map((extra) => (
                <div key={extra.id}>
                  <ParallaxWorkCard
                    item={extra}
                    aspectClass="aspect-[16/10]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    speed={24}
                    onOpenLightbox={openLightbox}
                  />
                  <div className="mt-3 text-sm font-normal text-[#E5E5E5]">
                    {extra.title}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal for Multi-Image Grid */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.title} gallery`}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between text-sm text-white">
              <span className="font-medium">{lightbox.title}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#AAAAAA]">
                  {lightbox.index + 1} / {lightbox.images.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close gallery"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#222222] bg-[#111111]">
              <SafeImage
                key={lightbox.images[lightbox.index]}
                src={lightbox.images[lightbox.index] ?? ""}
                alt={`${lightbox.title} — photo ${lightbox.index + 1}`}
                sizes="100vw"
                className="object-contain"
              />

              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.images.length) %
                                prev.images.length,
                            }
                          : null
                      )
                    }
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-black/85"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.images.length,
                            }
                          : null
                      )
                    }
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-black/85"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
