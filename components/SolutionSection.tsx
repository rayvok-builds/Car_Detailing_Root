import { CheckCircle2 } from "lucide-react";
import { businessData } from "@/data/businessData";
import { SafeImage } from "./SafeImage";

export function SolutionSection() {
  const { solutionAndValue } = businessData;

  return (
    <section className="border-t border-slate-200 bg-[#F8FAFC] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            {solutionAndValue.heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutionAndValue.features.map((feature) => (
            <article
              key={feature.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              {feature.imageUrl && (
                <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100">
                  <SafeImage
                    src={feature.imageUrl}
                    alt={feature.title}
                    fallbackIcon="ShieldCheck"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              )}

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                <div>
                  <h3 className="font-heading text-lg font-bold tracking-tight text-[#0F172A]">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium leading-snug text-slate-600">
                    {feature.shortBenefit}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
