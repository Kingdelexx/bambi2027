"use client";

import React from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { COUPLE_PHOTOS, WEDDING_INFO } from "@/lib/constants/wedding";
import { useCountdown } from "@/hooks/useCountdown";
import { OrnamentalDivider, PalmCornerAccent } from "@/components/ui/OrnamentalDivider";
import { MonogramCrest } from "@/components/ui/MonogramCrest";
import { WeddingImage } from "@/components/ui/WeddingImage";

export function BookCoverFront() {
  return (
    <div className="paper-cover relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-r-md border border-[#D9A441]/45 p-6 text-center text-[#FFFDF7] shadow-2xl sm:p-10">
      {/* Inner gold frame */}
      <div className="pointer-events-none absolute inset-3 rounded-r-sm border border-[#D9A441]/35 sm:inset-4" />
      <div className="pointer-events-none absolute inset-4 rounded-r-sm border border-[#D9A441]/15 sm:inset-5" />

      {/* Top cultural crest */}
      <div className="relative z-10 flex flex-col items-center pt-2">
        <span className="text-[10px] uppercase tracking-[0.42em] text-[#D9A441] sm:text-xs">
          Traditional Marriage Ceremony
        </span>
        <div className="mt-2 h-px w-16 bg-[#D9A441]/50" />
      </div>

      {/* Center identity */}
      <div className="relative z-10 my-auto flex flex-col items-center">
        <p className="font-script text-3xl text-[#E7C26D] sm:text-4xl">
          {WEDDING_INFO.subtitle}
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-[0.14em] text-[#FFFDF7] sm:text-5xl">
          BAMBI2027
        </h1>

        <OrnamentalDivider className="my-5" variant="gold" />

        <p className="font-serif-title text-xl tracking-wide text-[#FFFDF7] sm:text-2xl">
          Bamidele &amp; Abiola
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[#D9A441]">
          {WEDDING_INFO.shortDateDisplay}
        </p>
      </div>

      {/* Bottom hint */}
      <div className="relative z-10 pb-2">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#FFFDF7]/75">
          Scroll to open your invitation
        </p>
      </div>
    </div>
  );
}

export function BookCoverInside() {
  return (
    <div className="paper-surface relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-l-md border border-[#D9A441]/25 p-6 text-center sm:p-10">
      <PalmCornerAccent className="absolute right-0 top-0 h-28 w-28 opacity-65" />
      <PalmCornerAccent className="absolute bottom-0 left-0 h-24 w-24 rotate-180 opacity-50" />

      <div className="relative z-10 max-w-xs">
        <MonogramCrest className="mb-3" />
        <span className="text-[10px] uppercase tracking-[0.35em] text-[#0B5D5B]">
          {WEDDING_INFO.brand}
        </span>
        <p className="mt-4 font-display text-2xl italic leading-relaxed text-[#073D3B] sm:text-3xl">
          &ldquo;{WEDDING_INFO.tagline}&rdquo;
        </p>
        <OrnamentalDivider className="my-6" variant="green" />
        <p className="text-xs leading-relaxed text-[#233332]/75">
          With grateful hearts and the blessings of both families, we welcome
          you to share in our traditional union.
        </p>
      </div>
    </div>
  );
}

export function BookPageFamilyInvitation() {
  return (
    <div className="paper-surface relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-md border border-[#D9A441]/25 p-5 text-center sm:p-8">
      <PalmCornerAccent className="absolute right-0 top-0 h-28 w-28 opacity-75" />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#0B5D5B]">
            The Family Invitation
          </span>
          <div className="mx-auto mt-2 h-px w-12 bg-[#D9A441]/60" />
        </div>

        <div className="my-auto space-y-3 py-2 text-[#233332]">
          <p className="text-xs leading-relaxed sm:text-sm">
            The families of{" "}
            <span className="font-semibold text-[#0B5D5B]">
              {WEDDING_INFO.bride.parents}
            </span>{" "}
            of{" "}
            <span className="font-medium text-[#233332]">
              {WEDDING_INFO.bride.hometown}
            </span>
          </p>

          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#233332]/20" />
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B5D5B] font-serif-title text-xs italic text-white">
              &amp;
            </span>
            <span className="h-px w-10 bg-[#233332]/20" />
          </div>

          <p className="text-xs leading-relaxed sm:text-sm">
            <span className="font-semibold text-[#0B5D5B]">
              {WEDDING_INFO.groom.parents}
            </span>{" "}
            of{" "}
            <span className="font-medium text-[#233332]">
              {WEDDING_INFO.groom.hometown}
            </span>
          </p>

          <p className="pt-1 font-script text-2xl text-[#073D3B] sm:text-3xl">
            Cordially invite you to the
          </p>

          <div className="py-1">
            <p className="font-display text-2xl font-semibold tracking-wide text-[#0B5D5B] sm:text-3xl">
              TRADITIONAL
            </p>
            <p className="font-display text-2xl font-semibold tracking-wide text-[#0B5D5B] sm:text-3xl">
              MARRIAGE CEREMONY
            </p>
            <p className="mt-1 text-xs italic text-[#233332]/80">
              of their beloved children
            </p>
          </div>

          <div className="space-y-1 pt-1">
            <p className="font-serif-title text-base font-semibold text-[#0B5D5B] sm:text-lg">
              {WEDDING_INFO.bride.fullName}
            </p>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#D9A441]">
              &amp;
            </p>
            <p className="font-serif-title text-base font-semibold text-[#0B5D5B] sm:text-lg">
              {WEDDING_INFO.groom.fullName}
            </p>
          </div>
        </div>

        <div className="text-[10px] uppercase tracking-[0.25em] text-[#233332]/50">
          Page I
        </div>
      </div>
    </div>
  );
}

export function BookPageCoupleLeft() {
  const photo = COUPLE_PHOTOS[0];
  return (
    <div className="paper-surface relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-md border border-[#D9A441]/25 p-5 sm:p-7">
      <div className="relative flex-1 overflow-hidden rounded-sm border border-[#D9A441]/40 shadow-inner">
        <WeddingImage
          src={photo.src}
          alt={photo.alt}
          objectPosition={photo.objectPosition}
          className="h-full w-full"
          priority
        />
      </div>
      <p className="mt-3 text-center font-script text-2xl text-[#073D3B]">
        {photo.caption}
      </p>
    </div>
  );
}

export function BookPageCoupleRight() {
  return (
    <div className="paper-surface relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-md border border-[#D9A441]/25 p-5 text-center sm:p-8">
      <div className="text-[10px] uppercase tracking-[0.35em] text-[#073D3B]">
        The Couple
      </div>

      <div className="my-auto space-y-5">
        <div>
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#0B5D5B]">
            The Bride
          </span>
          <h3 className="mt-1 font-display text-2xl font-semibold text-[#073D3B] sm:text-3xl">
            {WEDDING_INFO.bride.fullName}
          </h3>
          <p className="mt-1 text-xs text-[#233332]/70">
            Daughter of {WEDDING_INFO.bride.parents}
          </p>
        </div>

        <OrnamentalDivider variant="burgundy" />

        <div>
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#0B5D5B]">
            The Groom
          </span>
          <h3 className="mt-1 font-display text-2xl font-semibold text-[#073D3B] sm:text-3xl">
            {WEDDING_INFO.groom.fullName}
          </h3>
          <p className="mt-1 text-xs text-[#233332]/70">
            Son of {WEDDING_INFO.groom.parents}
          </p>
        </div>
      </div>

      <div className="text-[10px] uppercase tracking-[0.25em] text-[#233332]/50">
        Page II
      </div>
    </div>
  );
}

export function BookPageCelebrationLeft() {
  const photo = COUPLE_PHOTOS[1];
  return (
    <div className="paper-surface relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-md border border-[#D9A441]/25 p-5 sm:p-7">
      <div className="relative flex-1 overflow-hidden rounded-sm border border-[#D9A441]/40">
        <WeddingImage
          src={photo.src}
          alt={photo.alt}
          objectPosition={photo.objectPosition}
          className="h-full w-full"
        />
      </div>
      <p className="mt-3 text-center text-xs uppercase tracking-[0.28em] text-[#0B5D5B]">
        Rooted in Heritage &amp; Grace
      </p>
    </div>
  );
}

export function BookPageCelebrationRight() {
  return (
    <div className="paper-surface relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-md border border-[#D9A441]/25 p-5 text-center sm:p-8">
      <div>
        <span className="text-[10px] uppercase tracking-[0.35em] text-[#0B5D5B]">
          Our Celebration
        </span>
        <h3 className="mt-2 font-display text-2xl font-semibold text-[#0B5D5B] sm:text-3xl">
          {WEDDING_INFO.eventTitle}
        </h3>
      </div>

      <div className="my-auto space-y-5 text-left">
        <div className="flex items-start gap-3.5 border-b border-[#D9A441]/25 pb-4">
          <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#0B5D5B]" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#233332]/60">
              Date
            </p>
            <p className="font-serif-title text-base font-medium text-[#233332] sm:text-lg">
              {WEDDING_INFO.dateDisplay}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 border-b border-[#D9A441]/25 pb-4">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0B5D5B]" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#233332]/60">
              Time
            </p>
            <p className="font-serif-title text-base font-medium text-[#233332] sm:text-lg">
              {WEDDING_INFO.timeDisplay}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#073D3B]" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#233332]/60">
              Venue
            </p>
            <p className="font-serif-title text-base font-medium text-[#233332] sm:text-lg">
              {WEDDING_INFO.venue.name}
            </p>
            <p className="text-xs text-[#233332]/80">
              {WEDDING_INFO.venue.addressLine}
            </p>
          </div>
        </div>
      </div>

      <div className="text-[10px] uppercase tracking-[0.25em] text-[#233332]/50">
        Page III
      </div>
    </div>
  );
}

export function BookPageCountdownLeft() {
  return (
    <div className="paper-surface relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-l-md border border-[#D9A441]/25 p-6 text-center sm:p-8">
      <PalmCornerAccent className="absolute left-0 top-0 h-24 w-24 opacity-50" flip />
      <span className="text-[10px] uppercase tracking-[0.32em] text-[#0B5D5B]">
        Save The Date
      </span>
      <p className="mt-4 font-display text-3xl italic text-[#073D3B]">
        Every second brings us closer to forever.
      </p>
      <OrnamentalDivider className="my-5" variant="gold" />
      <p className="text-xs text-[#233332]/70">
        Time calculated in West Africa Time (Africa/Lagos)
      </p>
    </div>
  );
}

export function BookPageCountdownRight() {
  const { days, hours, minutes, seconds, isPast, mounted } = useCountdown();

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div className="paper-surface relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-md border border-[#D9A441]/25 p-5 text-center sm:p-8">
      <div>
        <span className="text-[10px] uppercase tracking-[0.35em] text-[#0B5D5B]">
          The Wedding Countdown
        </span>
        <h3 className="mt-2 font-display text-2xl font-semibold text-[#073D3B] sm:text-3xl">
          13 March 2027
        </h3>
      </div>

      <div className="my-auto">
        {isPast ? (
          <div className="rounded-sm border border-[#D9A441]/40 bg-[#F7EFE8] p-5">
            <p className="font-script text-3xl text-[#0B5D5B]">
              Celebration Day Has Arrived
            </p>
            <p className="mt-2 text-xs text-[#233332]/80">
              We joyfully celebrate the union of Bamidele &amp; Abiola.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="border border-[#D9A441]/35 bg-[#F7EFE8]/70 px-3 py-4"
              >
                <div className="font-display text-3xl font-semibold tabular-nums text-[#073D3B] sm:text-4xl">
                  {mounted ? String(unit.value).padStart(2, "0") : "--"}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#0B5D5B]">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="text-[10px] uppercase tracking-[0.25em] text-[#233332]/50">
        Page IV
      </div>
    </div>
  );
}

export function BookPageRsvpLeft() {
  return (
    <div className="paper-surface relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-l-md border border-[#D9A441]/25 p-6 text-center sm:p-8">
      <span className="text-[10px] uppercase tracking-[0.35em] text-[#073D3B]">
        Kindly Respond
      </span>
      <p className="mt-4 font-display text-2xl italic text-[#233332] sm:text-3xl">
        We would be honoured by your presence as our families unite.
      </p>
      <OrnamentalDivider className="my-5" variant="burgundy" />
      <p className="text-xs leading-relaxed text-[#233332]/70">
        Please confirm your attendance so we can prepare a warm traditional
        welcome for you and your guests.
      </p>
    </div>
  );
}

export function BookPageRsvpRight({ onJumpToRsvp }: { onJumpToRsvp: () => void }) {
  return (
    <div className="paper-surface relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-md border border-[#D9A441]/25 p-5 text-center sm:p-8">
      <div>
        <span className="text-[10px] uppercase tracking-[0.35em] text-[#0B5D5B]">
          RSVP
        </span>
        <h3 className="mt-2 font-display text-2xl font-semibold text-[#0B5D5B] sm:text-3xl">
          Confirm Your Attendance
        </h3>
      </div>

      <div className="my-auto space-y-4">
        <p className="text-xs leading-relaxed text-[#233332]/80 sm:text-sm">
          Let us know if you will be joining us in Owode Yewa, Ogun State on{" "}
          <span className="font-medium text-[#073D3B]">
            Saturday, 13 March 2027
          </span>
          .
        </p>

        <button
          type="button"
          onClick={onJumpToRsvp}
          className="inline-flex items-center justify-center border border-[#073D3B] bg-[#073D3B] px-6 py-3 text-xs font-medium uppercase tracking-[0.24em] text-[#FFFDF7] transition-all hover:bg-[#0B5D5B] hover:border-[#0B5D5B]"
        >
          Open RSVP Form
        </button>
      </div>

      <div className="text-[10px] uppercase tracking-[0.25em] text-[#233332]/50">
        Page V
      </div>
    </div>
  );
}

export function BookPageFinalLeft() {
  return (
    <div className="paper-surface relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-l-md border border-[#D9A441]/25 p-6 text-center sm:p-8">
      <PalmCornerAccent className="absolute right-0 top-0 h-24 w-24 opacity-50" />
      <p className="font-display text-xl italic leading-relaxed text-[#233332] sm:text-2xl">
        &ldquo;{WEDDING_INFO.closingQuote}&rdquo;
      </p>
      <OrnamentalDivider className="my-5" variant="gold" />
      <p className="font-script text-3xl text-[#073D3B]">
        Bamidele &amp; Abiola
      </p>
      <span className="mt-1 text-[11px] uppercase tracking-[0.3em] text-[#0B5D5B]">
        Bambi2027
      </span>
    </div>
  );
}

export function BookBackCover({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="paper-cover relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-r-md border border-[#D9A441]/45 p-6 text-center text-[#FFFDF7] sm:p-10">
      <div className="pointer-events-none absolute inset-3 rounded-r-sm border border-[#D9A441]/30 sm:inset-4" />

      <div className="relative z-10 pt-2">
        <span className="text-[10px] uppercase tracking-[0.38em] text-[#D9A441]">
          With Love &amp; Gratitude
        </span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center">
        <p className="font-display text-4xl font-semibold tracking-[0.14em] text-[#FFFDF7]">
          BAMBI2027
        </p>
        <p className="mt-2 font-script text-3xl text-[#E7C26D]">
          Bamidele &amp; Abiola
        </p>
        <OrnamentalDivider className="my-5" variant="gold" />
        <button
          type="button"
          onClick={onContinue}
          className="border border-[#D9A441]/70 px-5 py-2.5 text-[11px] uppercase tracking-[0.26em] text-[#FFFDF7] transition-colors hover:bg-[#D9A441] hover:text-[#233332]"
        >
          Explore Story &amp; RSVP ↓
        </button>
      </div>

      <div className="relative z-10 pb-2 text-[10px] uppercase tracking-[0.28em] text-[#FFFDF7]/60">
        13 March 2027 • Owode Yewa
      </div>
    </div>
  );
}
