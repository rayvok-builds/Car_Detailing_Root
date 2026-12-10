import type { ReactNode } from "react";
import { ArrowRight, Star } from "lucide-react";
import { businessData } from "@/data/businessData";

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.09c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.94-4.37-.15-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function BrandLogo({
  size = "sm",
  showWordmark = true,
}: {
  size?: "sm" | "lg";
  showWordmark?: boolean;
}) {
  const iconSize = size === "lg" ? "h-8 w-8" : "h-7 w-7";
  const textSize = size === "lg" ? "text-xl" : "text-[17px]";

  return (
    <span className="inline-flex items-center gap-2 select-none">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={iconSize}
        aria-hidden="true"
      >
        <path
          d="M6 16C6 10.477 10.477 6 16 6H27L23.5 10.5H16C12.962 10.5 10.5 12.962 10.5 16C10.5 19.038 12.962 21.5 16 21.5H20.5V18H15.5L17.8 14.5H25.5V21.5C25.5 23.985 23.485 26 21 26H16C10.477 26 6 21.523 6 16Z"
          fill="#FD5303"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-sans font-semibold tracking-[-0.03em] text-white ${textSize}`}
        >
          {businessData.brand.shortWordmark}
        </span>
      )}
    </span>
  );
}

export function EyebrowTag({
  label,
  tone = "dark",
  centered = false,
}: {
  label: string;
  tone?: "dark" | "light";
  centered?: boolean;
}) {
  const textColor = tone === "light" ? "text-[#666666]" : "text-[#AAAAAA]";
  return (
    <div
      className={`inline-flex items-center gap-2.5 ${
        centered ? "justify-center" : ""
      }`}
    >
      <span
        className="inline-block h-2.5 w-2.5 shrink-0 rounded-[1px] bg-[#FD5303]"
        aria-hidden="true"
      />
      <span
        className={`font-mono text-[17px] font-normal uppercase leading-[22px] tracking-[0.26px] ${textColor}`}
      >
        {label}
      </span>
    </div>
  );
}

export function SectionHeading({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  const colorClass = tone === "light" ? "text-[#010101]" : "text-white";
  return (
    <h2
      className={`font-heading text-[34px] font-normal leading-[38px] tracking-[0.77px] sm:text-[42px] sm:leading-[44px] lg:text-[51px] lg:leading-[46px] ${colorClass} ${className}`}
    >
      {children}
    </h2>
  );
}

export function SectionSubheading({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  const colorClass = tone === "light" ? "text-[#666666]" : "text-[#AAAAAA]";
  return (
    <p
      className={`font-sans text-[17px] font-normal leading-[22px] tracking-[0.26px] ${colorClass} ${className}`}
    >
      {children}
    </p>
  );
}

export function CtaButton({
  label,
  href,
  external = false,
  onClick,
  className = "",
}: {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const content = (
    <>
      <span className="pl-5 pr-3.5 text-[17px] font-medium leading-[22px] tracking-[0.26px] text-[#010101]">
        {label}
      </span>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] bg-[#FD5303] text-white transition-transform duration-200 group-hover:translate-x-0.5">
        <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
      </span>
    </>
  );

  const baseClass = `group inline-flex items-center rounded-[4px] bg-white p-1.5 shadow-sm transition-colors hover:bg-[#F5F5F5] focus:outline-none ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={baseClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
}

export function GoogleBadge({ size = "lg" }: { size?: "md" | "lg" }) {
  const { socialProof } = businessData;
  const isLg = size === "lg";

  return (
    <div
      className={`rounded-[4px] bg-white text-[#010101] shadow-xl ${
        isLg
          ? "min-w-[270px] px-5 py-4 sm:min-w-[310px] sm:px-6 sm:py-5"
          : "min-w-[240px] px-4 py-3.5"
      }`}
    >
      <div className="flex items-center justify-between gap-5 border-b border-[#E5E5E5] pb-2.5">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`${
                isLg ? "h-4 w-4 sm:h-5 sm:w-5" : "h-4 w-4"
              } fill-[#F59E0B] text-[#F59E0B]`}
            />
          ))}
        </div>
        <svg
          viewBox="0 0 24 24"
          className={isLg ? "h-5 w-5" : "h-4 w-4"}
          aria-label="Google"
        >
          <path
            fill="#4285F4"
            d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-1 2.3-2 3v2.5h3.2c1.9-1.7 3.1-4.3 3.1-7.3z"
          />
          <path
            fill="#34A853"
            d="M12 22c2.7 0 5-.9 6.7-2.5l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-4.9-1.8-5.7-4.2H3v2.6C4.7 19.8 8.1 22 12 22z"
          />
          <path
            fill="#FBBC05"
            d="M6.3 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H3C2.4 8.9 2 10.4 2 12s.4 3.1 1 4.4l3.3-2.6z"
          />
          <path
            fill="#EA4335"
            d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 2.9 14.7 2 12 2 8.1 2 4.7 4.2 3 7.6l3.3 2.6C7.1 7.8 9.3 6 12 6z"
          />
        </svg>
      </div>

      <div className="mt-3 flex items-baseline gap-4">
        <div className="flex items-baseline">
          <span
            className={`font-medium tracking-tight text-[#010101] ${
              isLg ? "text-3xl sm:text-4xl" : "text-2xl"
            }`}
          >
            {socialProof.googleRating}
          </span>
          <span
            className={`ml-0.5 font-medium text-[#666666] ${
              isLg ? "text-sm" : "text-xs"
            }`}
          >
            /5
          </span>
        </div>
        <div className="leading-snug">
          <div
            className={`font-semibold text-[#010101] ${
              isLg ? "text-sm sm:text-[15px]" : "text-xs"
            }`}
          >
            {socialProof.ratingLabel}
          </div>
          <div
            className={`text-[#666666] ${
              isLg ? "text-xs sm:text-[13px]" : "text-[11px]"
            }`}
          >
            {socialProof.reviewsBasisPrefix} {socialProof.reviewCount}+ Car Owners
          </div>
        </div>
      </div>
    </div>
  );
}
