"use client";

import { useState } from "react";
import { MapPin, PhoneCall } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildTelHref } from "@/lib/links";
import { CtaButton, GoogleBadge } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function Hero() {
  const { contact, hero } = businessData;
  const [videoFailed, setVideoFailed] = useState(false);
  const telHref = buildTelHref(contact.phoneRaw);

  const showVideo = Boolean(hero.heroVideoUrl) && !videoFailed;

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#010101]">
      {/* Background Video (with Fallback Image + Load Zoom-Out Effect) */}
      <div className="hero-zoom-out absolute inset-0">
        {showVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={hero.heroImageUrl}
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center"
          >
            <source src={hero.heroVideoUrl} type="video/mp4" />
          </video>
        ) : (
          <SafeImage
            src={hero.heroImageUrl}
            alt={hero.headline}
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#010101]/90 via-[#010101]/35 to-[#010101]/45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#010101]/70 via-transparent to-transparent"
        aria-hidden="true"
      />

      {/* Bottom Foreground Content */}
      <div className="relative z-10 mx-auto w-full px-4 pb-6 pt-24 sm:px-8 sm:pb-10 sm:pt-28">
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-4xl">
            <TextReveal immediate delay={80}>
              <div className="mb-2.5 inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#FD5303]" />
                <span className="font-mono text-[12px] font-normal uppercase leading-[18px] tracking-[0.26px] text-[#E5E5E5] sm:text-[15px] sm:leading-[20px]">
                  {hero.locationLabel}
                </span>
              </div>
            </TextReveal>

            <TextReveal immediate delay={180}>
              <h1 className="whitespace-pre-line font-heading text-[32px] font-normal leading-[38px] tracking-[-0.5px] text-white sm:text-[46px] sm:leading-[52px] sm:tracking-[-0.75px] lg:text-[60px] lg:leading-[66px] lg:tracking-[-0.9px]">
                {hero.headline}
              </h1>
            </TextReveal>

            <TextReveal immediate delay={280} className="mt-5 sm:mt-6">
              <div className="flex items-center gap-3">
                <CtaButton label={hero.primaryCtaLabel} href="#services" />
                <a
                  href={telHref}
                  aria-label={`Call ${contact.phoneDisplay}`}
                  className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[4px] bg-white text-[#FD5303] shadow-sm transition-colors hover:bg-[#F5F5F5]"
                >
                  <PhoneCall className="h-5 w-5" strokeWidth={2.2} />
                </a>
              </div>
            </TextReveal>
          </div>

          <TextReveal
            immediate
            delay={340}
            className="w-full max-w-[300px] self-start sm:w-auto lg:self-end"
          >
            <GoogleBadge size="lg" />
          </TextReveal>
        </div>
      </div>
    </section>
  );
}
