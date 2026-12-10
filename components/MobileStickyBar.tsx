import {  PhoneCall } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildTelHref } from "@/lib/links";
import { WhatsAppIcon } from "./BrandElements";

export function MobileStickyBar() {
  const { contact, mobileStickyBar } = businessData;
  const telHref = buildTelHref(contact.phoneRaw);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#222222] bg-[#010101]/95 px-3 py-2.5 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={telHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-[#333333] bg-[#1B1B1B] px-3 text-xs font-medium text-white transition-colors hover:border-white/40"
        >
          <PhoneCall className="h-4 w-4 text-[#FD5303]" />
          <span>{mobileStickyBar.callLabel}</span>
        </a>

        <a
          href={mobileStickyBar.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] bg-[#FD5303] px-3 text-xs font-medium text-white transition-colors hover:bg-[#E04802]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>{mobileStickyBar.whatsappLabel}</span>
        </a>
      </div>
    </div>
  );
}
