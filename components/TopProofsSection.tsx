import { ShieldCheck, Star } from "lucide-react";
import { businessData } from "@/data/businessData";

export function TopProofsSection() {
  const { socialProof, topProofs } = businessData;
  const featuredProofs = topProofs.slice(0, 3);

  return (
    <section
      id="proof"
      className="scroll-mt-20 border-y border-slate-200 bg-[#F8FAFC] py-14 md:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              <ShieldCheck className="h-4 w-4" />
              {socialProof.trustPillText}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {socialProof.credentials.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#0F172A]"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {featuredProofs.map((proof) => (
            <article
              key={proof.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-[#0F172A]">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{proof.metricOrLabel}</span>
                </div>

                <blockquote className="mt-4 text-base font-medium leading-snug text-[#0F172A]">
                  &ldquo;{proof.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3.5">
                <p className="font-heading text-sm font-bold text-[#0F172A]">
                  {proof.author}
                </p>
                <p className="text-xs text-slate-500">{proof.context}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
