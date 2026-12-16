"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap/setup";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  BookBackCover,
  BookCoverFront,
  BookCoverInside,
  BookPageCelebrationLeft,
  BookPageCelebrationRight,
  BookPageCountdownLeft,
  BookPageCountdownRight,
  BookPageCoupleLeft,
  BookPageCoupleRight,
  BookPageFamilyInvitation,
  BookPageFinalLeft,
  BookPageRsvpLeft,
  BookPageRsvpRight,
} from "@/components/book-pages/BookPagesContent";
import { MobileSilkWave } from "@/components/ui/MobileSilkWave";

const CalabashCanvas = dynamic(
  () =>
    import("@/components/three/CalabashCanvas").then(
      (mod) => mod.CalabashCanvas
    ),
  { ssr: false }
);

const CHAPTER_LABELS = [
  "Cover",
  "Family Invitation",
  "The Couple",
  "Celebration",
  "Countdown",
  "RSVP",
  "Closing",
];

interface InvitationBookProps {
  onJumpToSection: (sectionId: string) => void;
}

export function InvitationBook({ onJumpToSection }: InvitationBookProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bookWrapperRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);
  const curlHighlightRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileLeafRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileCurlHighlightRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleJumpToRsvp = useCallback(() => {
    onJumpToSection("rsvp");
  }, [onJumpToSection]);

  const handleContinue = useCallback(() => {
    onJumpToSection("our-story");
  }, [onJumpToSection]);

  const leaves = useMemo(
    () => [
      {
        id: "leaf-0",
        front: <BookCoverFront />,
        back: <BookCoverInside />,
      },
      {
        id: "leaf-1",
        front: <BookPageFamilyInvitation />,
        back: <BookPageCoupleLeft />,
      },
      {
        id: "leaf-2",
        front: <BookPageCoupleRight />,
        back: <BookPageCelebrationLeft />,
      },
      {
        id: "leaf-3",
        front: <BookPageCelebrationRight />,
        back: <BookPageCountdownLeft />,
      },
      {
        id: "leaf-4",
        front: <BookPageCountdownRight />,
        back: <BookPageRsvpLeft />,
      },
      {
        id: "leaf-5",
        front: <BookPageRsvpRight onJumpToRsvp={handleJumpToRsvp} />,
        back: <BookPageFinalLeft />,
      },
    ],
    [handleJumpToRsvp]
  );

  const mobilePages = useMemo(
    () => [
      <BookCoverFront key="m-cover" />,
      <BookPageFamilyInvitation key="m-family" />,
      <BookPageCoupleRight key="m-couple" />,
      <BookPageCelebrationRight key="m-celebration" />,
      <BookPageCountdownRight key="m-countdown" />,
      <BookPageRsvpRight key="m-rsvp" onJumpToRsvp={handleJumpToRsvp} />,
      <BookBackCover key="m-back" onContinue={handleContinue} />,
    ],
    [handleJumpToRsvp, handleContinue]
  );

  // Desktop 3D GSAP ScrollTrigger choreography
  useEffect(() => {
    if (isMobile !== false || reducedMotion) return;

    ensureGsapRegistered();
    const section = sectionRef.current;
    const bookWrapper = bookWrapperRef.current;
    if (!section || !bookWrapper) return;

    const totalLeaves = leaves.length;

    const ctx = gsap.context(() => {
      // Initialize z-index, physical Z-depth & rotation
      leafRefs.current.forEach((leaf, index) => {
        if (!leaf) return;
        gsap.set(leaf, {
          rotationY: 0,
          z: (totalLeaves - index) * 2,
          zIndex: totalLeaves - index + 1,
        });
      });
      gsap.set(bookWrapper, { xPercent: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=3400",
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            const step = Math.min(
              CHAPTER_LABELS.length - 1,
              Math.floor(p * CHAPTER_LABELS.length)
            );
            setActiveIndex(step);

            // Dynamically manage stacking order around the -90deg midpoint
            leafRefs.current.forEach((leaf, idx) => {
              if (!leaf) return;
              const rot = Number(gsap.getProperty(leaf, "rotationY"));
              if (rot <= -90) {
                leaf.style.zIndex = String(idx + 1);
              } else {
                leaf.style.zIndex = String(totalLeaves - idx + 1);
              }
            });
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      // Center the open spread as cover opens
      tl.to(
        bookWrapper,
        {
          xPercent: 50,
          duration: 0.8,
          ease: "power2.inOut",
        },
        0
      );

      // Flip each leaf sequentially with curvy paper-bend physics
      leaves.forEach((_, index) => {
        const leaf = leafRefs.current[index];
        const highlight = curlHighlightRefs.current[index];
        if (!leaf) return;

        const start = index * 1.0;

        tl.to(
          leaf,
          {
            rotationY: -180,
            duration: 1,
            ease: "sine.inOut",
          },
          start
        )
          .to(
            leaf,
            {
              skewY: -4.2,
              scaleX: 0.93,
              borderTopRightRadius: "24px",
              borderBottomRightRadius: "42px",
              duration: 0.48,
              ease: "sine.out",
            },
            start
          )
          .to(
            leaf,
            {
              skewY: 0,
              scaleX: 1,
              borderTopRightRadius: "6px",
              borderBottomRightRadius: "6px",
              duration: 0.52,
              ease: "sine.in",
            },
            start + 0.48
          );

        if (highlight) {
          tl.to(
            highlight,
            { opacity: 0.85, duration: 0.45, ease: "sine.out" },
            start
          ).to(
            highlight,
            { opacity: 0, duration: 0.5, ease: "sine.in" },
            start + 0.48
          );
        }
      });
    }, sectionRef);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [isMobile, reducedMotion, leaves]);

  // Mobile upward-opening 3D GSAP ScrollTrigger choreography
  useEffect(() => {
    if (!isMobile || reducedMotion) return;

    ensureGsapRegistered();
    const section = sectionRef.current;
    if (!section) return;

    const flipCount = mobilePages.length - 1;

    const ctx = gsap.context(() => {
      mobileLeafRefs.current.forEach((leaf, index) => {
        if (!leaf) return;
        gsap.set(leaf, {
          rotationX: 0,
          opacity: 1,
          z: (flipCount - index) * 2,
          zIndex: flipCount - index + 1,
          pointerEvents: index === 0 ? "auto" : "none",
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=2600",
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              mobilePages.length - 1,
              Math.floor(self.progress * mobilePages.length)
            );
            setActiveIndex(idx);

            mobileLeafRefs.current.forEach((leaf, i) => {
              if (!leaf) return;
              const rotX = Number(gsap.getProperty(leaf, "rotationX"));
              if (rotX >= 90) {
                leaf.style.zIndex = String(i + 1);
                leaf.style.pointerEvents = "none";
              } else {
                leaf.style.zIndex = String(flipCount - i + 1);
                leaf.style.pointerEvents = i === idx ? "auto" : "none";
              }
            });
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      for (let i = 0; i < flipCount; i++) {
        const leaf = mobileLeafRefs.current[i];
        const highlight = mobileCurlHighlightRefs.current[i];
        if (!leaf) continue;

        const start = i * 1.0;

        tl.to(
          leaf,
          {
            rotationX: 145,
            duration: 1,
            ease: "sine.inOut",
          },
          start
        )
          .to(
            leaf,
            {
              skewX: -3.5,
              scaleY: 0.91,
              borderBottomLeftRadius: "36px",
              borderBottomRightRadius: "18px",
              duration: 0.46,
              ease: "sine.out",
            },
            start
          )
          .to(
            leaf,
            {
              skewX: 0,
              scaleY: 1,
              borderBottomLeftRadius: "6px",
              borderBottomRightRadius: "6px",
              duration: 0.45,
              ease: "sine.in",
            },
            start + 0.46
          )
          .to(
            leaf,
            {
              opacity: 0,
              duration: 0.36,
              ease: "power1.out",
            },
            start + 0.62
          );

        if (highlight) {
          tl.to(
            highlight,
            { opacity: 0.9, duration: 0.44, ease: "sine.out" },
            start
          ).to(
            highlight,
            { opacity: 0, duration: 0.44, ease: "sine.in" },
            start + 0.46
          );
        }
      }

      if (window.scrollY < 10) {
        tl.progress(0);
        setActiveIndex(0);
      }
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [isMobile, reducedMotion, mobilePages.length]);

  const goToChapter = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(CHAPTER_LABELS.length - 1, targetIdx));
    setActiveIndex(clamped);

    const st = scrollTriggerRef.current;
    if (st && !reducedMotion) {
      const targetProgress =
        clamped === 0 ? 0 : (clamped + 0.15) / CHAPTER_LABELS.length;
      const targetScroll = st.start + (st.end - st.start) * Math.min(targetProgress, 0.98);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  return (
    <section
      id="invitation-book"
      aria-label="Interactive 3D Wedding Invitation Book"
      className="relative w-full"
    >
      <div
        ref={sectionRef}
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFFDF7] via-[#F7EFE8]/60 to-[#FFFDF7] px-4 py-8"
      >
      {/* Flowing Silk Fabric Wave Backdrop (Mobile only) */}
      <MobileSilkWave />

      {/* Subtle 3D Calabash & Botanical Ambient Scene */}
      <div className="pointer-events-none absolute inset-0 z-10 opacity-90 md:opacity-95">
        <CalabashCanvas className="h-full w-full" />
      </div>

      {/* Top Subtle Brand Bar */}
      <div className="relative z-20 mb-4 flex w-full max-w-5xl items-center justify-between px-2">
        <span className="font-display text-lg font-semibold tracking-[0.18em] text-[#781A3A]">
          BAMBI2027
        </span>
        <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-[#3D2525]/75">
          <button
            type="button"
            onClick={() => onJumpToSection("wedding-details")}
            className="hidden transition-colors hover:text-[#C81724] sm:inline"
          >
            Details
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection("rsvp")}
            className="border border-[#781A3A]/40 px-3 py-1.5 text-[#781A3A] transition-colors hover:bg-[#781A3A] hover:text-[#FFFDF7]"
          >
            RSVP
          </button>
        </div>
      </div>

      {/* Book Stage */}
      <div className="book-stage relative z-20 flex w-full max-w-5xl flex-1 items-center justify-center">
        {isMobile === null || reducedMotion ? (
          /* Initial / Reduced-motion stage: always starts on Front Cover */
          <div className="relative h-[470px] w-[min(88vw,360px)] sm:h-[520px] sm:w-[400px]">
            <div className="h-full w-full shadow-[0_24px_60px_-15px_rgba(61,37,37,0.35)]">
              {mobilePages[activeIndex]}
            </div>
          </div>
        ) : isMobile ? (
          /* Mobile Upward-Opening 3D Book */
          <div className="book-preserve-3d relative h-[470px] w-[min(88vw,360px)] sm:h-[520px] sm:w-[400px]">
            {/* Base Back Cover (Final Page) */}
            <div
              className="absolute inset-0 shadow-[0_24px_60px_-15px_rgba(61,37,37,0.35)]"
              style={{ zIndex: 0 }}
            >
              {mobilePages[mobilePages.length - 1]}
            </div>

            {/* Upward-Hinged Mobile Leaves */}
            {mobilePages.slice(0, -1).map((page, index) => (
              <div
                key={`mobile-leaf-${index}`}
                ref={(el) => {
                  mobileLeafRefs.current[index] = el;
                }}
                className="book-preserve-3d absolute inset-0 origin-top"
                style={{
                  zIndex: mobilePages.length - index,
                }}
              >
                {/* Front Face */}
                <div className="book-face absolute inset-0 overflow-hidden rounded-md shadow-[0_18px_45px_-12px_rgba(61,37,37,0.3)]">
                  {page}
                  {/* Subtle Top Spine Shadow */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-black/15 to-transparent" />
                  {/* Dynamic Curvy Paper-Bend Highlight */}
                  <div
                    ref={(el) => {
                      mobileCurlHighlightRefs.current[index] = el;
                    }}
                    className="pointer-events-none absolute inset-0 opacity-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(255,253,247,0.34) 52%, rgba(0,0,0,0.22) 100%)",
                    }}
                  />
                </div>

                {/* Back Face (Visible as leaf lifts upward past 90deg) */}
                <div className="book-face-back-x paper-surface absolute inset-0 rounded-md border border-[#D9A441]/30 shadow-[0_-10px_30px_rgba(61,37,37,0.18)]" />
              </div>
            ))}
          </div>
        ) : (
          /* Desktop 3D Two-Page Hinged Book */
          <div
            ref={bookWrapperRef}
            className="book-preserve-3d relative h-[500px] w-[360px] lg:h-[540px] lg:w-[400px]"
          >
            {/* Base Back Cover (Always sits beneath all leaves on the right) */}
            <div
              className="absolute inset-0 shadow-[0_28px_70px_-16px_rgba(61,37,37,0.42)]"
              style={{ zIndex: 0 }}
            >
              <BookBackCover onContinue={handleContinue} />
            </div>

            {/* Hinged Leaves */}
            {leaves.map((leaf, index) => (
              <div
                key={leaf.id}
                ref={(el) => {
                  leafRefs.current[index] = el;
                }}
                className="book-preserve-3d absolute inset-0 origin-left"
                style={{
                  zIndex: leaves.length - index + 1,
                }}
              >
                {/* Front Face */}
                <div className="book-face absolute inset-0 overflow-hidden rounded-r-md shadow-[4px_0_24px_rgba(61,37,37,0.16)]">
                  {leaf.front}
                  {/* Subtle Spine Shadow */}
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/15 to-transparent" />
                  {/* Dynamic Curvy Paper-Bend Highlight */}
                  <div
                    ref={(el) => {
                      curlHighlightRefs.current[index] = el;
                    }}
                    className="pointer-events-none absolute inset-0 opacity-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(0,0,0,0.14) 0%, rgba(255,253,247,0.32) 48%, rgba(0,0,0,0.18) 100%)",
                    }}
                  />
                </div>

                {/* Back Face */}
                <div className="book-face-back absolute inset-0 shadow-[-4px_0_24px_rgba(61,37,37,0.16)]">
                  {leaf.back}
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-black/12 to-transparent" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Accessible Navigation & Progress */}
      <div className="relative z-20 mt-4 flex flex-col items-center gap-2">
        <div className="flex items-center gap-3 rounded-full border border-[#D9A441]/35 bg-[#FFFDF7]/90 px-4 py-1.5 shadow-sm backdrop-blur-sm">
          <button
            type="button"
            onClick={() => goToChapter(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous invitation page"
            className="p-1 text-[#3D2525] transition-opacity hover:text-[#781A3A] disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <span className="min-w-[130px] text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#3D2525]">
            {CHAPTER_LABELS[activeIndex]}
          </span>

          <button
            type="button"
            onClick={() => goToChapter(activeIndex + 1)}
            disabled={activeIndex === CHAPTER_LABELS.length - 1}
            aria-label="Next invitation page"
            className="p-1 text-[#3D2525] transition-opacity hover:text-[#781A3A] disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <p className="text-[10px] uppercase tracking-[0.26em] text-[#3D2525]/55">
          {activeIndex === 0
            ? "Scroll or use arrows to turn pages"
            : `Page ${activeIndex + 1} of ${CHAPTER_LABELS.length}`}
        </p>
      </div>
      </div>
    </section>
  );
}
