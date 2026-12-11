"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildWhatsAppHref } from "@/lib/links";
import { BrandLogo, WhatsAppIcon } from "./BrandElements";

export function Navbar() {
  const { brand, contact, navbar } = businessData;
  const hasLogoImage = Boolean(brand.logoImageUrl?.trim());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const whatsappHref = buildWhatsAppHref(
    contact.whatsappNumber,
    contact.whatsappPrefillMessage
  );

  useEffect(() => {
    function checkScroll() {
      const heroEl = document.getElementById("hero-section");
      if (!heroEl) {
        setScrolledPastHero(window.scrollY > 80);
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      setScrolledPastHero(rect.bottom <= 96);
    }

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);

    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const isPillMode = scrolledPastHero || mobileOpen;

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isPillMode ? "px-4 pt-4 sm:px-6 sm:pt-5" : "px-0 pt-2 sm:pt-3"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isPillMode
            ? "max-w-[960px] rounded-[6px] border border-white/10 bg-[#1B1B1B]/90 px-3.5 py-2 shadow-2xl backdrop-blur-md sm:px-4"
            : "max-w-full rounded-none border border-transparent bg-transparent px-4 py-2 shadow-none backdrop-blur-none sm:px-8"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {hasLogoImage ? (
            <a href="#" className="shrink-0 focus:outline-none">
              <BrandLogo size="sm" />
            </a>
          ) : (
            <div className="h-7 shrink-0" aria-hidden="true" />
          )}

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-7 md:flex">
            {navbar.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-[#E5E5E5]/90 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA: WhatsApp + WhatsApp Logo */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center rounded-[4px] bg-white p-1 transition-colors hover:bg-[#F4F4F4] md:inline-flex"
          >
            <span className="pl-3.5 pr-2.5 text-[14px] font-medium tracking-[-0.01em] text-[#010101]">
              {navbar.ctaLabel}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-[3px] bg-[#121212] text-[#25D366] transition-transform duration-200 group-hover:scale-105">
              <WhatsAppIcon className="h-4 w-4" />
            </span>
          </a>

          {/* Mobile Right Controls: WhatsApp Icon Box + Outlined Hamburger */}
          <div className="flex items-center gap-2.5 md:hidden">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={navbar.ctaLabel}
              className="flex h-9 w-11 items-center justify-center rounded-[4px] bg-white text-[#25D366] transition-colors hover:bg-[#F4F4F4]"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-9 w-11 items-center justify-center rounded-[4px] border border-white/70 bg-transparent text-white transition-colors hover:border-white"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.8} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.8} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="mt-3 border-t border-white/10 pt-3 md:hidden">
            <nav className="flex flex-col gap-2.5 pb-2">
              {navbar.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-[4px] px-2 py-1.5 text-sm font-medium text-[#E5E5E5] transition-colors hover:bg-white/5 hover:text-[#FD5303]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#FD5303] px-4 py-2.5 text-sm font-medium text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{navbar.ctaLabel}</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
