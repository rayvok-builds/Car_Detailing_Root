import { businessData } from "@/data/businessData";
import { EyebrowTag, SectionHeading, SectionSubheading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function ProcessSection() {
  const { howItWorks } = businessData;

  return (
    <section id="process" className="min-h-screen bg-white text-[#010101]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* Desktop Left 50%: Full-height, zero-padding sticky image window */}
        <div className="relative hidden overflow-hidden bg-[#010101] lg:sticky lg:top-0 lg:block lg:h-screen">
          <SafeImage
            src={howItWorks.stickyImageUrl}
            alt={howItWorks.heading}
            sizes="50vw"
            className="object-cover grayscale contrast-125"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#010101]/75 via-[#010101]/25 to-[#010101]/85"
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-10 lg:p-12">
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

        {/* Mobile Header (White Theme matching uploaded screenshot) + Right 50% Steps */}
        <div className="flex flex-col justify-center bg-white px-4 py-14 sm:px-8 lg:px-12 lg:py-16">
          {/* Mobile-only clean white header */}
          <div className="mb-10 lg:hidden">
            <TextReveal>
              <EyebrowTag label={howItWorks.mobileEyebrow} tone="light" />
            </TextReveal>
            <TextReveal delay={80} className="mt-3">
              <SectionHeading tone="light">{howItWorks.heading}</SectionHeading>
            </TextReveal>
            <TextReveal delay={140} className="mt-4">
              <SectionSubheading tone="light">
                {howItWorks.caption}
              </SectionSubheading>
            </TextReveal>
          </div>

          <div className="space-y-6">
            {howItWorks.steps.map((step, index) => (
              <TextReveal key={step.stepNumber} delay={index * 70}>
                <div className="rounded-[10px] border border-[#222222] bg-[#1B1B1B] p-4 text-white sm:p-6 lg:border-[#E5E5E5] lg:bg-[#F8F8F8] lg:text-[#010101]">
                  <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[6px] bg-[#010101] sm:aspect-[16/10] lg:bg-[#E5E5E5]">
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
                      <span className="font-medium text-white  lg:text-[#010101]">
                        {step.title}
                      </span>
                    </div>
                    <p className="mt-2 text-[17px] font-normal leading-[22px] tracking-[0.26px] text-[#AAAAAA] lg:text-[#666666]">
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
