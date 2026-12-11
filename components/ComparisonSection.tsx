import { CheckCircle2, XCircle } from "lucide-react";
import { businessData } from "@/data/businessData";
import {
  BrandLogo,
  EyebrowTag,
  SectionHeading,
  SectionSubheading,
} from "./BrandElements";
import { TextReveal } from "./TextReveal";

export function ComparisonSection() {
  const { comparison } = businessData;

  return (
    <section className="flex min-h-screen flex-col justify-center bg-[#E5E5E5] py-20 text-[#010101] lg:py-28">
      <div className="mx-auto w-full px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <TextReveal>
            <EyebrowTag label={comparison.eyebrow} tone="light" centered />
          </TextReveal>
          <TextReveal delay={80} className="mt-3">
            <SectionHeading tone="light">{comparison.heading}</SectionHeading>
          </TextReveal>
          <TextReveal delay={140} className="mt-4">
            <SectionSubheading tone="light">
              {comparison.subtitle}
            </SectionSubheading>
          </TextReveal>
        </div>

        {/* Exact 3-Column Comparison Table */}
        <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-[4px] border border-[#D4D4D4] bg-[#ECECEC]">
          <div className="grid grid-cols-3">
            {/* Header Row */}
            <div className="flex items-center justify-center bg-[#DFDFDF] px-4 py-4 text-center text-xs font-medium text-[#010101] sm:text-sm">
              {comparison.featuresColumnLabel}
            </div>
            <div className="flex items-center justify-center bg-[#010101] px-4 py-4 text-center">
              <BrandLogo size="sm" showWordmark />
            </div>
            <div className="flex items-center justify-center bg-[#DFDFDF] px-4 py-4 text-center text-xs font-medium text-[#010101] sm:text-sm">
              {comparison.competitorLabel}
            </div>

            {/* Body Rows */}
            {comparison.rows.map((row) => (
              <div key={row.feature} className="contents">
                <div className="flex items-center justify-center border-t border-[#D4D4D4] bg-[#EBEBEB] px-3 py-3.5 text-center text-[11px] font-medium text-[#010101] sm:px-5 sm:text-xs">
                  {row.feature}
                </div>
                <div className="flex items-center justify-center border-t border-[#222222] bg-[#010101] px-4 py-3.5">
                  {row.brandHas ? (
                    <CheckCircle2 className="h-4 w-4 text-[#FD5303]" />
                  ) : (
                    <XCircle className="h-4 w-4 text-[#DC2626]" />
                  )}
                </div>
                <div className="flex items-center justify-center border-t border-[#D4D4D4] bg-[#EBEBEB] px-4 py-3.5">
                  {row.othersHave ? (
                    <CheckCircle2 className="h-4 w-4 text-[#FD5303]" />
                  ) : (
                    <XCircle className="h-4 w-4 text-[#DC2626]" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
