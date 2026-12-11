"use client";

import { useState } from "react";

interface BrandLogoImageProps {
  src: string;
  alt: string;
  size: "sm" | "lg";
  fallbackWordmark?: string;
}

export function BrandLogoImage({
  src,
  alt,
  size,
  fallbackWordmark,
}: BrandLogoImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (!fallbackWordmark) return null;
    const textSize = size === "lg" ? "text-xl" : "text-[17px]";
    return (
      <span
        className={`font-sans font-semibold tracking-[-0.03em] text-white ${textSize}`}
      >
        {fallbackWordmark}
      </span>
    );
  }

  const imgClass =
    size === "lg"
      ? "h-12 w-auto rounded-md  object-contain "
      : "h-10 w-auto max-w-[170px] rounded-sm object-contain sm:h-12";

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={imgClass}
      onError={() => setHasError(true)}
    />
  );
}
