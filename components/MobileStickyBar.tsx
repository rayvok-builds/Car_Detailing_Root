import { MessageCircle, Phone } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildTelHref, buildWhatsAppHref } from "@/lib/links";

export function MobileStickyBar() {
  const { contact, hero } = businessData;
  const telHref = buildTelHref(contact.phoneRaw);
  const whatsappHref = buildWhatsAppHref(
    contact.whatsappNumber,
    contact.whatsappPrefillMessage
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-4 py-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.1)] backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={telHref}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-[#0F172A] px-3 py-2.5 text-sm font-bold text-white"
        >
          <Phone className="h-4 w-4 text-[var(--accent)]" />
          <span>{contact.phoneDisplay}</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-3 py-2.5 text-sm font-bold text-white shadow-sm"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{hero.secondaryCtaLabel}</span>
        </a>
      </div>
    </div>
  );
}
