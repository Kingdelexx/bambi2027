"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap/setup";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WEDDING_INFO } from "@/lib/constants/wedding";

interface CinematicIntroProps {
  onComplete?: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const monogramRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      onComplete?.();
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("bambi2027_intro_seen") === "1"
    ) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.sessionStorage.setItem("bambi2027_intro_seen", "1");
          setVisible(false);
          onComplete?.();
        },
      });

      tl.fromTo(
        monogramRef.current,
        { opacity: 0, y: 14, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: "power3.out" }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.28, ease: "power2.inOut" },
          "-=0.18"
        )
        .fromTo(
          textRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" },
          "-=0.14"
        )
        .to(overlayRef.current, {
          opacity: 0,
          duration: 0.34,
          delay: 0.16,
          ease: "power2.inOut",
        });
    }, overlayRef);

    return () => ctx.revert();
  }, [reducedMotion, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex touch-none flex-col items-center justify-center bg-[#3D2525] px-6 text-center text-[#FFFDF7]"
      role="status"
      aria-label="Loading Bambi2027 wedding invitation"
    >
      <div ref={monogramRef} className="flex flex-col items-center">
        <span className="text-xs uppercase tracking-[0.42em] text-[#D9A441]">
          {WEDDING_INFO.shortDateDisplay}
        </span>
        <h2 className="mt-3 font-display text-5xl font-medium tracking-wide sm:text-6xl">
          {WEDDING_INFO.brand}
        </h2>
      </div>

      <div
        ref={lineRef}
        className="my-5 h-px w-32 origin-center bg-[#D9A441]/60"
      />

      <p
        ref={textRef}
        className="font-script text-3xl text-[#E9A1B8] sm:text-4xl"
      >
        {WEDDING_INFO.subtitle}
      </p>

      <button
        type="button"
        onClick={() => {
          setVisible(false);
          onComplete?.();
        }}
        className="mt-10 text-[11px] uppercase tracking-[0.28em] text-[#FFFDF7]/50 transition-colors hover:text-[#D9A441]"
      >
        Enter Invitation
      </button>
    </div>
  );
}
