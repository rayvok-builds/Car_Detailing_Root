import Image from "next/image";
import { Phone } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildTelHref } from "@/lib/links";

export function Navbar() {
  const { brand, contact, footer, hero } = businessData;
  const telHref = buildTelHref(contact.phoneRaw);
  const anchorLinks = footer.quickLinks.filter((link) => link.href.startsWith("#"));

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#0F172A]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3 focus:outline-none">
          {brand.logoImageUrl ? (
            <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-slate-700">
              <Image
                src={brand.logoImageUrl}
                alt={brand.name}
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
          ) : (
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] font-heading text-xs font-extrabold tracking-tight text-white">
              {brand.logoText.slice(0, 3)}
            </span>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-heading text-base font-bold tracking-tight text-white sm:text-lg">
              {brand.name}
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-800/90 px-2.5 py-0.5 text-xs font-medium text-slate-300">
              {brand.city}
            </span>
          </div>
        </a>

        <div className="flex items-center gap-3 md:gap-6">
          <nav className="hidden items-center gap-5 md:flex">
            {anchorLinks.slice(0, 4).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-sm font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-800"
            >
              <Phone className="h-4 w-4 text-[var(--accent)]" />
              <span className="hidden sm:inline">{contact.phoneDisplay}</span>
            </a>

            <a
              href="#quote-form"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
            >
              {hero.primaryCtaLabel}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
