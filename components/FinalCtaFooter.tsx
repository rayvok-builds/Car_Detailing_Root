import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildTelHref, buildWhatsAppHref } from "@/lib/links";
import { BrandLogo } from "./BrandElements";

export function FinalCtaFooter() {
  const { brand, contact, footer, navbar } = businessData;
  const telHref = buildTelHref(contact.phoneRaw);
  const whatsappHref = buildWhatsAppHref(
    contact.whatsappNumber,
    contact.whatsappPrefillMessage
  );

  const primaryQuickLinks = [
    ...navbar.links,
    { label: footer.bookLinkLabel, href: "#quote-form" },
  ];

  const socialChannels = [
    {
      label: "Instagram",
      href: footer.instagramUrl,
      external: true,
      icon: Instagram,
    },
    {
      label: "WhatsApp",
      href: whatsappHref,
      external: true,
      icon: MessageCircle,
    },
    {
      label: "Call us",
      href: telHref,
      external: false,
      icon: Phone,
    },
    {
      label: "Email us",
      href: `mailto:${contact.email}`,
      external: false,
      icon: Mail,
    },
  ];

  return (
    <footer className="bg-[#010101] pb-24 pt-10 text-white md:py-12">
      <div className="mx-auto px-5 sm:px-8">
        <div className="overflow-hidden rounded-[4px] border border-[#222222] bg-[#1B1B1B]">
          {/* Top Split Band: Visit Us (Left) + Embedded Google Maps (Right) */}
          <div className="grid lg:grid-cols-12">
            {/* Visit Us */}
            <div className="flex flex-col justify-center bg-[#E5E5E5] p-6 text-[#010101] sm:p-10 lg:col-span-5 lg:border-r lg:border-[#CCCCCC]">
              <h2 className="font-heading text-[32px] font-normal leading-[36px] tracking-[0.26px] text-[#010101] sm:text-[38px] sm:leading-[42px]">
                {footer.visitHeading}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#666666]">
                {footer.visitDescription}
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                    PHONE
                  </div>
                  <a
                    href={telHref}
                    className="mt-1 inline-block text-[15px] font-medium text-[#FD5303] transition-colors hover:text-[#E04802]"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                    LOCATION
                  </div>
                  <div className="mt-1 text-[15px] font-medium leading-snug text-[#FD5303]">
                    {contact.address}
                  </div>
                </div>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                    OPENING HOURS
                  </div>
                  <div className="mt-1.5 grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm font-medium text-[#010101]">
                        {footer.hoursPrimaryLabel}
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-[#FD5303]">
                        {footer.hoursPrimaryValue}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[#010101]">
                        {footer.hoursSecondaryLabel}
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-[#FD5303]">
                        {footer.hoursSecondaryValue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="relative min-h-[280px] border-t border-[#CCCCCC] bg-[#E5E5E5] lg:col-span-7 lg:min-h-[380px] lg:border-t-0">
              <iframe
                src={footer.googleMapsEmbedUrl}
                title={`${brand.name} Greater Manchester service area map`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-full min-h-[280px] w-full border-0 lg:min-h-[380px]"
              />
            </div>
          </div>

          {/* Main Footer Row: Brand + Description + Socials (Left) & 2-Column Quick Links (Right) */}
          <div className="border-t border-[#222222] bg-[#1B1B1B] px-6 py-10 sm:px-10 sm:py-12">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
              {/* Brand Logo, Summary & Socials */}
              <div className="flex flex-col gap-6  sm:items-start sm:gap-10 lg:max-w-2xl">
                <div className="shrink-0">
                  <a href="#" aria-label={brand.name} className="inline-block">
                    <BrandLogo size="lg" showWordmark />
                  </a>
                </div>

                <div>
                  <p className="max-w-md text-xs leading-relaxed text-[#AAAAAA] sm:text-sm">
                    {footer.brandSummary}{" "}
                  
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                      FOLLOW US :
                    </span>
                    <div className="flex items-center gap-2">
                      {socialChannels.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.label}
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            rel={
                              item.external ? "noopener noreferrer" : undefined
                            }
                            aria-label={item.label}
                            className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#222222] bg-[#010101] text-[#FD5303] transition-colors hover:border-[#FD5303]"
                          >
                            <Icon className="h-4 w-4" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links (2 Columns) */}
              <div className="lg:min-w-[280px]">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                  {footer.navTitle}
                </div>
                <div className="mt-3.5 grid grid-cols-2 gap-x-10 gap-y-2.5">
                  <ul className="space-y-2.5">
                    {primaryQuickLinks.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-xs text-[#E5E5E5] transition-colors hover:text-[#FD5303]"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>

                
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="border-t border-[#222222] bg-[#141414] px-6 py-4 sm:px-10">
            <div className="flex flex-col items-center justify-center gap-2 text-center text-[11px] text-[#666666] sm:flex-row sm:text-left">
              <p>{footer.copyrightText}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
