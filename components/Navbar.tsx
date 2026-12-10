"use client";

import { useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";
import { businessData } from "@/data/businessData";
import { BrandLogo, CtaButton } from "./BrandElements";

export function Navbar() {
  const { announcementBar, navLinks } = businessData;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="relative z-40 bg-[#010101] px-4 py-2 text-center text-[12px] font-normal text-[#E5E5E5]">
        <div className="mx-auto flex items-center justify-center gap-2">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FD5303]" />
          <span>{announcementBar}</span>
        </div>
      </div>

      {/* Overlaid Translucent Header */}
      <header className="absolute left-0 right-0 top-[34px] z-30 border-b border-white/10 bg-[#010101]/25 backdrop-blur-xs">
        <div className="mx-auto flex items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#" className="focus:outline-none">
            <BrandLogo size="sm" />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[14px] font-medium text-[#E5E5E5]/90 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <CtaButton label="Book Now" href="#quote-form" />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-white/20 bg-[#1B1B1B]/80 text-white md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#222222] bg-[#010101]/95 px-5 py-4 backdrop-blur-md md:hidden">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#E5E5E5] hover:text-[#FD5303]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
