"use client";

import Link from "next/link";
import React from "react";
import { WEDDING_INFO } from "@/lib/constants/wedding";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";

export function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#073D3B] text-[#FFFDF7]">
      <div className="aso-oke-border h-1.5 w-full opacity-90" />
      <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-8">
        <p className="font-display text-3xl font-medium tracking-[0.16em] text-[#FFFDF7] sm:text-4xl">
          {WEDDING_INFO.brand}
        </p>
        <p className="mt-2 font-script text-3xl text-[#E7C26D]">
          Bamidele &amp; Abiola
        </p>

        <OrnamentalDivider className="my-6" variant="gold" />

        <p className="text-xs uppercase tracking-[0.28em] text-[#D9A441]">
          {WEDDING_INFO.dateDisplay} • {WEDDING_INFO.timeDisplay}
        </p>
        <p className="mt-2 text-xs text-[#FFFDF7]/75">
          {WEDDING_INFO.venue.name}, {WEDDING_INFO.venue.addressLine}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 border-t border-[#FFFDF7]/10 pt-8 text-[11px] uppercase tracking-[0.22em] text-[#FFFDF7]/60">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:text-[#D9A441]"
          >
            Invitation Book
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("our-story")}
            className="hover:text-[#D9A441]"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("wedding-details")}
            className="hover:text-[#D9A441]"
          >
            Details
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("rsvp")}
            className="hover:text-[#D9A441]"
          >
            RSVP
          </button>
          <Link href="/admin" className="hover:text-[#D9A441]">
            Couple Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
