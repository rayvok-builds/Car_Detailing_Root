import { businessData } from "@/data/businessData";
import { EyebrowTag } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

export function AboutSection() {
  const { about } = businessData;

  return (
    <section
      id="about"
      className="flex min-h-screen flex-col justify-center bg-[#E5E5E5] py-20 text-[#010101] lg:py-28"
    >
      <div className="mx-auto w-full px-5 sm:px-8">
        {/* Editorial Top Row */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <TextReveal>
              <EyebrowTag label={about.eyebrow} tone="light" />
            </TextReveal>
          </div>
          <div className="lg:col-span-8">
            <TextReveal delay={100}>
              <p className="font-heading text-[28px] font-normal leading-[34px] tracking-[0.26px] text-[#010101] sm:text-[36px] sm:leading-[42px] lg:text-[42px] lg:leading-[48px]">
                {about.leadStatement}
              </p>
            </TextReveal>
          </div>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="mt-12 grid gap-4 md:grid-cols-12 lg:mt-16">
          {/* Left Tall Image */}
          <div className="relative aspect-[4/4.3] overflow-hidden rounded-[4px] bg-[#1B1B1B] md:col-span-4">
            <SafeImage
              src={about.leftImageUrl}
              alt="Machine paint correction specialist"
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>

          {/* Center Image */}
          <div className="relative aspect-[4/3.6] self-end overflow-hidden rounded-[4px] bg-[#1B1B1B] md:col-span-4">
            <SafeImage
              src={about.centerImageUrl}
              alt="Snow foam pre-wash decontamination"
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>

          {/* Right White Stat Card */}
          <div className="flex flex-col justify-between self-end rounded-[4px] bg-white p-6 sm:p-7 md:col-span-4 md:min-h-[285px]">
            <TextReveal delay={140}>
              <p className="text-[17px] font-normal leading-[22px] tracking-[0.26px] text-[#666666]">
                {about.bodyCopy}
              </p>
            </TextReveal>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-l-2 border-[#FD5303] pl-3"
                >
                  <div className="font-heading text-2xl font-normal tracking-[-0.03em] text-[#010101] sm:text-[28px]">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-[12px] font-medium text-[#666666]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
