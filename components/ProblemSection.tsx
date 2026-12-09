import { AlertTriangle, XCircle } from "lucide-react";
import { businessData } from "@/data/businessData";

export function ProblemSection() {
  const { problemSection } = businessData;

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            {problemSection.heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {problemSection.painPoints.map((point, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
            >
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
              <p className="text-sm font-medium leading-snug text-[#0F172A] sm:text-base">
                {point}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-white shadow-md sm:p-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-white">
              <AlertTriangle className="h-6 w-6" />
            </span>
            <p className="font-heading text-base font-bold leading-snug text-white sm:text-lg">
              {problemSection.moneyCostCallout}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
