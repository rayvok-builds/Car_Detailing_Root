import { businessData } from "@/data/businessData";

export function ProcessSection() {
  const { processSteps, brand } = businessData;

  return (
    <section
      id="process"
      className="scroll-mt-20 border-t border-slate-200 bg-[#F8FAFC] py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
            {brand.name}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            How It Works
          </h2>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 ${
            processSteps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
          }`}
        >
          {processSteps.map((step) => (
            <div
              key={step.stepNumber}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] font-heading text-sm font-extrabold text-white">
                {step.stepNumber}
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold tracking-tight text-[#0F172A]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm font-medium leading-snug text-slate-600">
                {step.shortAction}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
