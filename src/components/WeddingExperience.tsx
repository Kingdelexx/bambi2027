"use client";

import React, { useCallback, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap/setup";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { InvitationBook } from "@/components/invitation-book/InvitationBook";
import { OurStorySection } from "@/components/our-story/OurStorySection";
import { WeddingDetailsSection } from "@/components/wedding-details/WeddingDetailsSection";
import { CountdownSection } from "@/components/countdown/CountdownSection";
import { RsvpSection } from "@/components/rsvp/RsvpSection";
import { GuestWishesSection } from "@/components/guest-wishes/GuestWishesSection";
import { Footer } from "@/components/footer/Footer";
import { AudioPlayer } from "@/components/ui/AudioPlayer";

const AmbientOverlayCanvas = dynamic(
  () =>
    import("@/components/three/AmbientOverlayCanvas").then(
      (mod) => mod.AmbientOverlayCanvas
    ),
  { ssr: false }
);

export function WeddingExperience() {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    ensureGsapRegistered();

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const updateTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const handleJumpToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <AmbientOverlayCanvas />
      <CinematicIntro />
      <InvitationBook onJumpToSection={handleJumpToSection} />
      <OurStorySection />
      <WeddingDetailsSection />
      <CountdownSection />
      <RsvpSection />
      <GuestWishesSection />
      <Footer />
      <AudioPlayer />
    </main>
  );
}
