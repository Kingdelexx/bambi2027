"use client";

import React, { useEffect, useRef, useState } from "react";

interface LazyGoogleFormFrameProps {
  embedUrl: string;
  title: string;
  heightClassName?: string;
}

export function LazyGoogleFormFrame({
  embedUrl,
  title,
  heightClassName = "h-[620px]",
}: LazyGoogleFormFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative z-20 overflow-hidden border border-[#D9A441]/25 bg-white"
    >
      {shouldLoad ? (
        <iframe
          src={embedUrl}
          title={title}
          className={`pointer-events-auto ${heightClassName} w-full border-0`}
          loading="lazy"
        >
          Loading form…
        </iframe>
      ) : (
        <div
          className={`${heightClassName} flex w-full items-center justify-center bg-[#FFFDF7] text-xs uppercase tracking-[0.22em] text-[#3D2525]/55`}
        >
          Preparing Form…
        </div>
      )}
    </div>
  );
}
