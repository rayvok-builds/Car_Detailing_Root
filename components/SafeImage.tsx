"use client";

import Image from "next/image";
import { useState } from "react";
import { DynamicIcon } from "./DynamicIcon";

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackIcon?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  fallbackIcon = "Car",
  className = "object-cover",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-slate-300"
        aria-label={alt}
      >
        <DynamicIcon name={fallbackIcon} className="h-10 w-10 opacity-80" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
