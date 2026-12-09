import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildTelHref, buildWhatsAppHref } from "@/lib/links";

export function FinalCtaFooter() {
  const { brand, contact, finalCta, footer } = businessData;
  const telHref = buildTelHref(contact.phoneRaw);
  const whatsappHref = buildWhatsAppHref(
    contact.whatsappNumber,
    contact.whatsappPrefillMessage
  );
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Final Benefit-Driven CTA */}
      <section className="border-t border-slate-800 bg-[#0F172A] py-16 text-white md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {finalCta.benefitHeadline}
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            {finalCta.subtext}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#quote-form"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-7 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)] sm:w-auto"
            >
              {finalCta.ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-6 py-3 text-base font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-700 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              {finalCta.secondaryCtaLabel}
            </a>
          </div>
        </div>
      </section>

      {/* Structured Full Footer */}
      <footer className="border-t border-slate-800 bg-[#0F172A] pt-12 pb-24 text-slate-300 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Summary */}
            <div className="md:col-span-5">
              <p className="font-heading text-lg font-extrabold text-white">
                {brand.name}
              </p>
              <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-slate-400">
                {footer.brandNote}
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-slate-400">
                Quick Links
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {footer.quickLinks.map((link) => {
                  const isExternal = link.href.startsWith("http");
                  return (
                    <li key={`${link.label}-${link.href}`}>
                      <a
                        href={link.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="text-slate-300 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="md:col-span-4">
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-slate-400">
                Contact &amp; Hours
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <a href={telHref} className="transition-colors hover:text-white">
                    {footer.contactDetails.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <a
                    href={`mailto:${footer.contactDetails.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {footer.contactDetails.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{footer.contactDetails.hours}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{footer.contactDetails.area}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-500">
            <p>
              &copy; {currentYear} {brand.name} · {brand.city}, {brand.regionOrCountry}.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
