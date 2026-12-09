import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildTelHref, buildWhatsAppHref } from "@/lib/links";

export function ActionCtaBand() {
  const { contact, hero } = businessData;
  const telHref = buildTelHref(contact.phoneRaw);
  const whatsappHref = buildWhatsAppHref(
    contact.whatsappNumber,
    contact.whatsappPrefillMessage
  );

  return (
    <section className="border-t border-slate-200 bg-white py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              {hero.formTitle}
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
              {contact.responseTimePromise}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
            <a
              href={telHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-100"
            >
              <Phone className="h-4 w-4 text-[var(--accent)]" />
              {contact.phoneDisplay}
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-100"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              {hero.secondaryCtaLabel}
            </a>

            <a
              href="#quote-form"
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
            >
              {hero.primaryCtaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
