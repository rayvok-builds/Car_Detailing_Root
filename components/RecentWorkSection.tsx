import { businessData } from "@/data/businessData";
import { EyebrowTag, SectionHeading } from "./BrandElements";
import { SafeImage } from "./SafeImage";
import { TextReveal } from "./TextReveal";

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
                <div className="relative aspect-[3/4] overflow-hidden rounded-[4px] border border-[#222222] bg-[#1B1B1B]">
                  <SafeImage
                    src={tallLeft.imageUrl}
                    alt={tallLeft.title}
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-2.5 text-xs font-normal text-[#E5E5E5]">
                  {tallLeft.title}
                </div>
              </div>
            )}

            {wideRight && (
              <div className="md:col-span-6 md:col-start-7">
                <div className="mb-2.5 text-xs font-normal text-[#E5E5E5]">
                  {wideRight.title}
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#222222] bg-[#1B1B1B]">
                  <SafeImage
                    src={wideRight.imageUrl}
                    alt={wideRight.title}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Row 2: Centered Wide */}
          {centerWide && (
            <div className="mx-auto max-w-xl">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#222222] bg-[#1B1B1B]">
                <SafeImage
                  src={centerWide.imageUrl}
                  alt={centerWide.title}
                  sizes="(max-width: 768px) 100vw, 576px"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-2.5 text-xs font-normal text-[#E5E5E5]">
                {centerWide.title}
              </div>
            </div>
          )}

          {/* Row 3: Bottom Left + Bottom Right */}
          <div className="grid items-end gap-8 md:grid-cols-12">
            {bottomLeft && (
              <div className="md:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#222222] bg-[#1B1B1B]">
                  <SafeImage
                    src={bottomLeft.imageUrl}
                    alt={bottomLeft.title}
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-2.5 text-xs font-normal text-[#E5E5E5]">
                  {bottomLeft.title}
                </div>
              </div>
            )}

            {bottomRight && (
              <div className="md:col-span-5 md:col-start-8">
                <div className="mb-2.5 text-xs font-normal text-[#E5E5E5]">
                  {bottomRight.title}
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#222222] bg-[#1B1B1B]">
                  <SafeImage
                    src={bottomRight.imageUrl}
                    alt={bottomRight.title}
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
