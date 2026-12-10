import { Instagram, MapPin, MessageCircle, Phone, Users } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildTelHref, buildWhatsAppHref } from "@/lib/links";
import { BrandLogo } from "./BrandElements";
import { SafeImage } from "./SafeImage";

function ManchesterMapPreview({
  labels,
  brandName,
}: {
  labels: [string, string, string];
  brandName: string;
}) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-[#E5E5E5]">
      <svg
        viewBox="0 0 320 190"
        className="h-full w-full"
        fill="none"
        aria-label="Manchester service area map"
      >
        <rect width="320" height="190" fill="#E6E6E6" />
        <rect x="16" y="16" width="60" height="36" fill="#DCDCDC" />
        <rect x="90" y="14" width="76" height="40" fill="#DCDCDC" />
        <rect x="182" y="18" width="64" height="34" fill="#DCDCDC" />
        <rect x="256" y="20" width="48" height="44" fill="#DCDCDC" />
        <rect x="18" y="68" width="54" height="48" fill="#DCDCDC" />
        <rect x="88" y="70" width="84" height="44" fill="#DCDCDC" />
        <rect x="186" y="68" width="58" height="46" fill="#DCDCDC" />
        <rect x="24" y="130" width="72" height="42" fill="#DCDCDC" />
        <rect x="112" y="128" width="80" height="44" fill="#DCDCDC" />
        <rect x="206" y="130" width="94" height="40" fill="#DCDCDC" />
        <path
          d="M0 60H320M0 122H320M80 0V190M176 0V190M250 0V190M22 190L130 0M195 190L295 45"
          stroke="#FFFFFF"
          strokeWidth="3.5"
        />
        <text
          x="16"
          y="28"
          fill="#888888"
          fontSize="7"
          fontFamily="monospace"
          letterSpacing="1"
        >
          {labels[0]}
        </text>
        <text
          x="198"
          y="34"
          fill="#888888"
          fontSize="7"
          fontFamily="monospace"
          letterSpacing="1"
        >
          {labels[1]}
        </text>
        <text
          x="32"
          y="156"
          fill="#888888"
          fontSize="7"
          fontFamily="monospace"
          letterSpacing="1"
        >
          {labels[2]}
        </text>
      </svg>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-[#FD5303] text-white shadow-md">
          <MapPin className="h-3.5 w-3.5" />
        </div>
        <span className="mt-1 inline-block rounded-[2px] bg-white/90 px-1.5 py-0.5 text-[9px] font-semibold text-[#010101] shadow-xs">
          {brandName}
        </span>
      </div>
    </div>
  );
}

export function FinalCtaFooter() {
  const { brand, contact, footer, navbar } = businessData;
  const telHref = buildTelHref(contact.phoneRaw);
  const whatsappHref = buildWhatsAppHref(
    contact.whatsappNumber,
    contact.whatsappPrefillMessage
  );

  return (
    <footer className="bg-[#010101] pb-24 pt-10 text-white md:py-12">
      <div className="mx-auto px-5 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: Bay / Team Photo Card */}
          <div className="relative min-h-[280px] overflow-hidden rounded-[4px] border border-[#222222] bg-[#1B1B1B] lg:col-span-5">
            <SafeImage
              src={footer.teamImageUrl}
              alt="Lux Detailing Manchester mobile and unit detailing"
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#010101]/70 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-[3px] border border-[#222222] bg-[#1B1B1B]/95 px-2.5 py-1">
              <Users className="h-3 w-3 text-[#FD5303]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E5E5E5]">
                {footer.teamBadge}
              </span>
            </div>
          </div>

          {/* Middle: Navigation + Areas + Contact & Hours + Socials */}
          <div className="flex flex-col justify-between rounded-[4px] border border-[#222222] bg-[#1B1B1B] p-6 lg:col-span-4">
            <div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                    {footer.navTitle}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {[
                      ...navbar.links,
                      { label: footer.bookLinkLabel, href: "#quote-form" },
                    ].map((link) => (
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

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                    {footer.utilitiesTitle}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {footer.utilityLinks.map((link) => (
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

              <div className="mt-7">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                  {footer.contactTitle}
                </div>
                <div className="mt-2.5 space-y-1.5 text-xs text-[#E5E5E5]">
                  <div>
                    <a href={telHref} className="hover:text-[#FD5303]">
                      Phone / WhatsApp: {contact.phoneDisplay} (+44 7464 772026)
                    </a>
                  </div>
                  <div className="text-[#AAAAAA]">{contact.operatingHours}</div>
                  <div>
                    <a
                      href={footer.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FD5303] hover:underline"
                    >
                      Instagram: {footer.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center gap-2">
                <a
                  href={footer.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#222222] bg-[#010101] text-[#FD5303] transition-colors hover:border-[#FD5303]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#222222] bg-[#010101] text-[#FD5303] transition-colors hover:border-[#FD5303]"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={telHref}
                  aria-label="Call us"
                  className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#222222] bg-[#010101] text-[#FD5303] transition-colors hover:border-[#FD5303]"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-4 text-[10px] text-[#666666]">
                {footer.copyrightText}
              </p>
            </div>
          </div>

          {/* Right: Map Card + Brand Card */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <div className="rounded-[4px] border border-[#222222] bg-[#1B1B1B] p-4">
              <ManchesterMapPreview
                labels={footer.mapLabels}
                brandName={brand.name}
              />
              <div className="mt-3">
                <div className="text-xs font-medium text-white">
                  {footer.shopTitle}
                </div>
                <div className="mt-1 space-y-0.5 text-[10px] leading-relaxed text-[#AAAAAA]">
                  <div>{footer.addressLine1}</div>
                  <div>{footer.hoursLine}</div>
                  <div>{footer.serviceAreaLine}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center rounded-[4px] border border-[#222222] bg-[#1B1B1B] p-6 text-center">
              <BrandLogo size="lg" />
              <div className="mt-1.5 text-[10px] text-[#AAAAAA]">
                {footer.brandSubtitle}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
