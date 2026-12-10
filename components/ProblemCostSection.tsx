import { Check, X } from "lucide-react";
import { businessData } from "@/data/businessData";
import { EyebrowTag, SectionHeading } from "./BrandElements";
import { TextReveal } from "./TextReveal";

export function ProblemCostSection() {
  const { problemCostSection } = businessData;

  return (
    <section className="flex min-h-screen flex-col justify-center bg-[#010101] py-16 text-white lg:py-24">
      <div className="mx-auto w-full px-4 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <TextReveal>
            <EyebrowTag
              label={problemCostSection.eyebrow}
              tone="dark"
              centered
            />
          </TextReveal>
          <TextReveal delay={80} className="mt-3">
            <SectionHeading tone="dark">
              {problemCostSection.heading}
            </SectionHeading>
          </TextReveal>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          {/* Left Card: £10 Roadside Car Wash (Muted dark + subtle red border) */}
          <TextReveal delay={100}>
            <div className="flex h-full flex-col justify-between rounded-[8px] border border-[#DC2626]/40 bg-[#141212] p-6 sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-[4px] bg-[#DC2626]/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-[#F87171]">
                  <span>✕</span>
                  <span>Avoid Paint Damage</span>
                </div>
                <h3 className="mt-4 font-heading text-2xl font-medium tracking-[-0.02em] text-white">
                  {problemCostSection.leftCard.title}
                </h3>

                <ul className="mt-6 space-y-4">
                  {problemCostSection.leftCard.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[15px] leading-[22px] text-[#CCCCCC]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DC2626]/15 text-[#F87171]">
                        <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TextReveal>

          {/* Right Card: The Lux Detailing Standard (Dark card + orange accent border) */}
          <TextReveal delay={180}>
            <div className="flex h-full flex-col justify-between rounded-[8px] border border-[#FD5303] bg-[#1B1B1B] p-6 shadow-[0_18px_45px_rgba(253,83,3,0.08)] sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-[4px] bg-[#FD5303]/15 px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-[#FD5303]">
                  <span>✓</span>
                  <span>Safe Driveway & Unit Care</span>
                </div>
                <h3 className="mt-4 font-heading text-2xl font-medium tracking-[-0.02em] text-white">
                  {problemCostSection.rightCard.title}
                </h3>

                <ul className="mt-6 space-y-4">
                  {problemCostSection.rightCard.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[15px] leading-[22px] text-white"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FD5303] text-white">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TextReveal>
        </div>
      </div>
    </section>
  );
}
