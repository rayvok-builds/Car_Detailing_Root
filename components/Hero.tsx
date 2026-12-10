import { MapPin } from "lucide-react";
import { businessData } from "@/data/businessData";
import { CtaButton, GoogleBadge } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function Hero() {
  const { hero } = businessData;

  return (
    <section className="relative flex min-h-[640px] items-end overflow-hidden bg-[#010101] sm:min-h-[700px] lg:min-h-[740px]">
      {/* Background Hero Photography with Load Zoom-Out Effect */}
      <div className="hero-zoom-out absolute inset-0">
        <SafeImage
          src={hero.heroImageUrl}
          alt={hero.headline}
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#010101]/85 via-[#010101]/30 to-[#010101]/45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#010101]/65 via-transparent to-transparent"
        aria-hidden="true"
      />

      {/* Bottom Foreground Content */}
      <div className="relative z-10 mx-auto w-full px-5 pb-10 pt-36 sm:px-8 sm:pb-14">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-4xl">
            <TextReveal immediate delay={80}>
              <div className="mb-3 inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#FD5303]" />
                <span className="font-mono text-[15px] font-normal uppercase leading-[20px] tracking-[0.26px] text-[#E5E5E5]">
                  {hero.locationLabel}
                </span>
              </div>
            </TextReveal>

            <TextReveal immediate delay={180}>
              <h1 className="whitespace-pre-line font-heading text-[36px] font-normal leading-[42px] tracking-[-0.9px] text-white sm:text-[48px] sm:leading-[54px] lg:text-[60px] lg:leading-[66px]">
                {hero.headline}
              </h1>
            </TextReveal>

            <TextReveal immediate delay={300} className="mt-7">
              <CtaButton label={hero.primaryCtaLabel} href="#services" />
            </TextReveal>
          </div>

          <TextReveal immediate delay={360} className="self-start lg:self-end">
            <GoogleBadge size="lg" />
          </TextReveal>
        </div>
      </div>
    </section>
  );
}
