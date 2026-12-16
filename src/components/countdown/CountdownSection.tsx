"use client";

import React from "react";
import { useCountdown } from "@/hooks/useCountdown";
import { WEDDING_INFO } from "@/lib/constants/wedding";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";

export function CountdownSection() {
  const { days, hours, minutes, seconds, isPast, mounted } = useCountdown();

  const items = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <section
      id="countdown"
      aria-label="Wedding Countdown"
      className="paper-cover relative overflow-hidden py-20 text-[#FFFDF7] sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <span className="text-[11px] uppercase tracking-[0.38em] text-[#D9A441]">
          Counting Down To Forever
        </span>
        <h2 className="mt-3 font-display text-3xl font-medium sm:text-5xl">
          {WEDDING_INFO.dateDisplay}
        </h2>
        <OrnamentalDivider className="my-6" variant="gold" />

        {isPast ? (
          <div className="mx-auto mt-6 max-w-xl border border-[#D9A441]/40 bg-[#3D2525]/40 p-8">
            <p className="font-script text-4xl text-[#E9A1B8]">
              Today We Celebrate Love
            </p>
            <p className="mt-3 text-sm text-[#FFFDF7]/85">
              Thank you for celebrating the traditional marriage of{" "}
              {WEDDING_INFO.bride.firstName} &amp; {WEDDING_INFO.groom.firstName}.
            </p>
          </div>
        ) : (
          <div
            className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
            aria-live="off"
          >
            {items.map((item) => (
              <div
                key={item.label}
                className="border border-[#D9A441]/35 bg-[#3D2525]/35 px-4 py-6 backdrop-blur-xs"
              >
                <div className="font-display text-4xl font-semibold tabular-nums text-[#FFFDF7] transition-all duration-300 sm:text-6xl">
                  {mounted ? String(item.value).padStart(2, "0") : "--"}
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.28em] text-[#D9A441]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="sr-only" aria-live="polite">
          {isPast
            ? "The wedding celebration has begun."
            : `${days} days, ${hours} hours, ${minutes} minutes remaining until Bambi2027.`}
        </p>

        <p className="mt-8 text-xs uppercase tracking-[0.28em] text-[#FFFDF7]/65">
          {WEDDING_INFO.timeDisplay} • {WEDDING_INFO.venue.shortAddress}
        </p>
      </div>
    </section>
  );
}
