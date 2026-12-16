"use client";

import Image from "next/image";
import React, { useState } from "react";

interface WeddingImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  objectPosition?: string;
  priority?: boolean;
  sizes?: string;
}

export function WeddingImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  objectPosition = "center 20%",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: WeddingImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F7EFE8] ${className}`}
    >
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          onError={() => setHasError(true)}
          className={`object-cover transition-transform duration-700 ease-out ${imageClassName}`}
          style={{ objectPosition }}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#781A3A]/70">
          <span className="font-display text-xl italic">Bambi2027</span>
          <span className="mt-1 text-xs uppercase tracking-[0.2em]">
            Photograph Placeholder
          </span>
        </div>
      )}
    </div>
  );
}
