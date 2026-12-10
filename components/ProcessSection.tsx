import { businessData } from "@/data/businessData";
import { EyebrowTag, SectionHeading, SectionSubheading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function ProcessSection() {
  const { howItWorks } = businessData;

  return (
    <section id="process" className="min-h-screen bg-white text-[#010101]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* Left 50%: Full-height, zero-padding sticky window */}
        <div className="relative min-h-[60vh] overflow-hidden bg-[#010101] lg:sticky lg:top-0 lg:h-screen">
          <SafeImage
            src={howItWorks.stickyImageUrl}
            alt={howItWorks.heading}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover grayscale contrast-125"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#010101]/75 via-[#010101]/25 to-[#010101]/85"
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 lg:p-12">
            <div>
              <TextReveal>
                <EyebrowTag label={howItWorks.eyebrow} tone="dark" />
              </TextReveal>
              <TextReveal delay={80} className="mt-3">
                <SectionHeading tone="dark">
                  {howItWorks.heading}
                </SectionHeading>
              </TextReveal>
            </div>

            <TextReveal delay={140}>
              <SectionSubheading tone="dark" className="max-w-md text-[#E5E5E5]/90">
                {howItWorks.caption}
              </SectionSubheading>
            </TextReveal>
          </div>
        </div>

        {/* Right 50%: White theme step cards */}
        <div className="flex flex-col justify-center bg-white px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="space-y-6">
            {howItWorks.steps.map((step, index) => (
              <TextReveal key={step.stepNumber} delay={index * 70}>
                <div className="rounded-[4px] border border-[#E5E5E5] bg-[#F8F8F8] p-4 sm:p-6">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#E5E5E5]">
                    <SafeImage
                      src={step.imageUrl}
                      alt={step.title}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em]">
                      <span className="font-semibold text-[#FD5303]">
                        {step.stepNumber}
                      </span>
                      <span className="font-medium text-[#010101]">
                        {step.title}
                      </span>
                    </div>
                    <p className="mt-2 text-[17px] font-normal leading-[22px] tracking-[0.26px] text-[#666666]">
                      {step.shortAction}
                    </p>
                  </div>
                </div>
              </TextReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
