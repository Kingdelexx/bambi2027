"use client";

import React from "react";
import { Calendar, Clock, ExternalLink, MapPin } from "lucide-react";
import { WEDDING_INFO } from "@/lib/constants/wedding";
import { OrnamentalDivider, PalmCornerAccent } from "@/components/ui/OrnamentalDivider";

export function WeddingDetailsSection() {
  return (
    <section
      id="wedding-details"
      className="relative overflow-hidden bg-[#F7EFE8] py-24 sm:py-32"
    >
      <div className="aso-oke-border h-1.5 w-full opacity-80" />

      <div className="relative mx-auto max-w-5xl px-5 pt-12 sm:px-8">
        <PalmCornerAccent className="absolute right-0 top-8 h-36 w-36 opacity-60" />

        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] uppercase tracking-[0.38em] text-[#0B5D5B]">
            The Wedding Details
          </span>
          <h2 className="mt-3 font-display text-4xl font-medium text-[#073D3B] sm:text-5xl">
            {WEDDING_INFO.eventTitle}
          </h2>
          <OrnamentalDivider className="my-6" variant="gold" />
        </div>

        {/* Couple & Families Editorial Card */}
        <div className="paper-surface relative mt-10 border border-[#D9A441]/40 p-8 shadow-sm sm:p-12">
          <div className="grid grid-cols-1 gap-8 border-b border-[#D9A441]/25 pb-8 text-center md:grid-cols-2 md:text-left">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#0B5D5B]">
                The Bride
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#073D3B] sm:text-3xl">
                {WEDDING_INFO.bride.fullName}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#233332]/75">
                The families of {WEDDING_INFO.bride.parents} of{" "}
                {WEDDING_INFO.bride.hometown}
              </p>
            </div>

            <div className="md:border-l md:border-[#D9A441]/25 md:pl-8">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#0B5D5B]">
                The Groom
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#073D3B] sm:text-3xl">
                {WEDDING_INFO.groom.fullName}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#233332]/75">
                {WEDDING_INFO.groom.parents} of {WEDDING_INFO.groom.hometown}
              </p>
            </div>
          </div>

          {/* Date, Time & Venue */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <Calendar className="mt-1 h-5 w-5 shrink-0 text-[#0B5D5B]" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#233332]/60">
                  Date
                </p>
                <p className="mt-1 font-serif-title text-lg font-medium text-[#233332]">
                  {WEDDING_INFO.dateDisplay}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-[#D9A441]" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#233332]/60">
                  Time
                </p>
                <p className="mt-1 font-serif-title text-lg font-medium text-[#233332]">
                  {WEDDING_INFO.timeDisplay}
                </p>
                <p className="mt-0.5 text-xs text-[#233332]/65">
                  West Africa Time ({WEDDING_INFO.timezone})
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#073D3B]" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#233332]/60">
                  Venue
                </p>
                <p className="mt-1 font-serif-title text-lg font-medium text-[#233332]">
                  {WEDDING_INFO.venue.name}
                </p>
                <p className="mt-0.5 text-xs text-[#233332]/75">
                  {WEDDING_INFO.venue.addressLine}
                </p>
              </div>
            </div>
          </div>

          {/* Location & Directions */}
          <div
            id="location"
            className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#D9A441]/25 pt-8 sm:flex-row"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#0B5D5B]">
                Directions to Venue
              </p>
              <p className="mt-1 text-sm text-[#233332]/80">
                {WEDDING_INFO.venue.name}, {WEDDING_INFO.venue.addressLine}
              </p>
            </div>
            <a
              href={WEDDING_INFO.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#0B5D5B] bg-[#0B5D5B] px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFDF7] transition-colors hover:bg-[#073D3B] hover:border-[#073D3B]"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
