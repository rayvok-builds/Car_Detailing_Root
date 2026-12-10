"use client";

import { useState } from "react";
import { ArrowRight, Menu, PhoneCall, X } from "lucide-react";
import { businessData } from "@/data/businessData";
import { buildTelHref } from "@/lib/links";
import { BrandLogo } from "./BrandElements";

export function Navbar() {
  const { contact, navbar } = businessData;
  const [mobileOpen, setMobileOpen] = useState(false);
  const telHref = buildTelHref(contact.phoneRaw);

  return (
    <header className="fixed left-0 right-0 top-4 z-40 px-4 sm:top-5 sm:px-6">
      <div className="mx-auto max-w-[960px] rounded-[6px] border border-white/10 bg-[#1B1B1B]/80 px-3.5 py-2 shadow-2xl backdrop-blur-md sm:px-4">
        <div className="flex items-center justify-between gap-4">
          <a href="#" className="shrink-0 focus:outline-none">
            <BrandLogo size="sm" />
          </a>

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

          {/* Desktop Right CTA (White button + Dark square with orange arrow) */}
          <a
            href="#quote-form"
            className="group hidden items-center rounded-[4px] bg-white p-1 transition-colors hover:bg-[#F4F4F4] md:inline-flex"
          >
            <span className="pl-3.5 pr-2.5 text-[14px] font-medium tracking-[-0.01em] text-[#010101]">
              {navbar.ctaLabel}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-[3px] bg-[#121212] text-[#FD5303] transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
          </a>

          {/* Mobile Right Controls: White Call Icon Box + Outlined Hamburger */}
          <div className="flex items-center gap-2.5 md:hidden">
            <a
              href={telHref}
              aria-label={`Call ${contact.phoneDisplay}`}
              className="flex h-9 w-11 items-center justify-center rounded-[4px] bg-white text-[#FD5303] transition-colors hover:bg-[#F4F4F4]"
            >
              <PhoneCall className="h-4 w-4" strokeWidth={2.2} />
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
                href="#quote-form"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center rounded-[4px] bg-[#FD5303] px-4 py-2.5 text-sm font-medium text-white"
              >
                {navbar.ctaLabel}
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
