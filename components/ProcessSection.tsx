import { businessData } from "@/data/businessData";
import { EyebrowTag, SectionHeading, SectionSubheading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function ProcessSection() {
  const { howItWorks } = businessData;

  return (
    <section id="process" className="bg-[#010101] py-20 text-white lg:py-28">
      <div className="mx-auto px-5 sm:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Feature Image Card */}
          <div className="lg:sticky lg:top-20 lg:col-span-5">
            <div className="relative aspect-[3/4.2] overflow-hidden rounded-[4px] border border-[#222222] bg-[#1B1B1B]">
              <SafeImage
                src={howItWorks.stickyImageUrl}
                alt={howItWorks.heading}
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover grayscale contrast-125"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-[#010101]/75 via-[#010101]/25 to-[#010101]/85"
                aria-hidden="true"
              />
              <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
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
                  <SectionSubheading tone="dark" className="max-w-sm text-[#E5E5E5]/90">
                    {howItWorks.caption}
                  </SectionSubheading>
                </TextReveal>
              </div>
            </div>
          </div>

          {/* Right 3 Step Cards */}
          <div className="space-y-6 lg:col-span-7">
            {howItWorks.steps.map((step, index) => (
              <TextReveal key={step.stepNumber} delay={index * 70}>
                <div className="rounded-[4px] border border-[#222222] bg-[#1B1B1B] p-4 sm:p-5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#010101]">
                    <SafeImage
                      src={step.imageUrl}
                      alt={step.title}
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em]">
                      <span className="font-semibold text-[#FD5303]">
                        {step.stepNumber}
                      </span>
                      <span className="text-white">{step.title}</span>
                    </div>
                    <p className="mt-2 text-[17px] font-normal leading-[22px] tracking-[0.26px] text-[#AAAAAA]">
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
