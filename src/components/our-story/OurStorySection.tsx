"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap/setup";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { COUPLE_PHOTOS, WEDDING_INFO } from "@/lib/constants/wedding";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { MonogramCrest } from "@/components/ui/MonogramCrest";
import { WeddingImage } from "@/components/ui/WeddingImage";

export function OurStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".story-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="our-story"
      className="relative overflow-hidden bg-[#FFFDF7] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="story-reveal mx-auto max-w-2xl text-center">
          <MonogramCrest className="mb-3" />
          <span className="text-[11px] uppercase tracking-[0.38em] text-[#0B5D5B]">
            {WEDDING_INFO.brand}
          </span>
          <h2 className="mt-3 font-display text-4xl font-medium text-[#073D3B] sm:text-5xl">
            Bamidele &amp; Abiola
          </h2>
          <p className="mt-2 font-script text-3xl text-[#D9A441]">
            {WEDDING_INFO.subtitle}
          </p>
          <OrnamentalDivider className="my-6" variant="gold" />
          <p className="text-sm leading-relaxed text-[#233332]/80 sm:text-base">
            United in love, family, and cherished Nigerian tradition. With the
            blessings of both families, we joyfully invite you to witness the
            beginning of our forever.
          </p>
        </div>

        {/* Deliberate Asymmetric Editorial Photo Composition */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-10">
          {/* Primary Left Portrait */}
          <div className="story-reveal md:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D9A441]/35 p-2 bg-[#F7EFE8]">
              <WeddingImage
                src={COUPLE_PHOTOS[0].src}
                alt={COUPLE_PHOTOS[0].alt}
                objectPosition={COUPLE_PHOTOS[0].objectPosition}
                className="h-full w-full"
                imageClassName={reducedMotion ? "" : "animate-photo-drift"}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <p className="mt-3 text-right font-serif-title text-sm italic text-[#0B5D5B]">
              {COUPLE_PHOTOS[0].caption}
            </p>
          </div>

          {/* Right Offset Editorial Column */}
          <div className="story-reveal flex flex-col gap-8 md:col-span-6 md:pl-6">
            <div className="border-l-2 border-[#D9A441]/60 pl-5">
              <p className="font-display text-2xl italic leading-snug text-[#233332] sm:text-3xl">
                &ldquo;{WEDDING_INFO.tagline}&rdquo;
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#233332]/75">
                On Saturday, 13 March 2027, our families gather in Owode Yewa,
                Ogun State to celebrate culture, gratitude, and lifelong
                devotion.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden border border-[#D9A441]/30 bg-[#F7EFE8] p-1.5">
                <WeddingImage
                  src={COUPLE_PHOTOS[1].src}
                  alt={COUPLE_PHOTOS[1].alt}
                  objectPosition={COUPLE_PHOTOS[1].objectPosition}
                  className="h-full w-full"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="relative mt-6 aspect-[3/4] overflow-hidden border border-[#D9A441]/30 bg-[#F7EFE8] p-1.5">
                <WeddingImage
                  src={COUPLE_PHOTOS[3].src}
                  alt={COUPLE_PHOTOS[3].alt}
                  objectPosition={COUPLE_PHOTOS[3].objectPosition}
                  className="h-full w-full"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-bleed Joyful Candid Feature */}
        <div className="story-reveal mt-16 grid grid-cols-1 items-center gap-8 border-t border-[#D9A441]/25 pt-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#D9A441]/35 bg-[#F7EFE8] p-2">
              <WeddingImage
                src={COUPLE_PHOTOS[2].src}
                alt={COUPLE_PHOTOS[2].alt}
                objectPosition={COUPLE_PHOTOS[2].objectPosition}
                className="h-full w-full"
                imageClassName={reducedMotion ? "" : "animate-photo-drift"}
                sizes="(max-width: 768px) 100vw, 58vw"
              />
            </div>
          </div>
          <div className="md:col-span-5 md:pl-6">
            <span className="text-[10px] uppercase tracking-[0.34em] text-[#0B5D5B]">
              Celebration of Heritage
            </span>
            <h3 className="mt-2 font-display text-3xl font-medium text-[#073D3B]">
              Joy Shared Together
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#233332]/80">
              {WEDDING_INFO.closingQuote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
