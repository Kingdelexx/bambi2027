"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import { WEDDING_INFO } from "@/lib/constants/wedding";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";

function toGoogleFormEmbedUrl(url: string): string {
  if (!url) return "";
  if (url.includes("embedded=true")) return url;
  return url.includes("?") ? `${url}&embedded=true` : `${url}?embedded=true`;
}

export function RsvpSection() {
  const formUrl = WEDDING_INFO.googleForms.rsvpUrl.trim();
  const embedUrl = toGoogleFormEmbedUrl(formUrl);

  return (
    <section id="rsvp" className="bg-[#FFFDF7] py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <span className="text-[11px] uppercase tracking-[0.38em] text-[#075C32]">
            Kindly Respond
          </span>
          <h2 className="mt-3 font-display text-4xl font-medium text-[#781A3A] sm:text-5xl">
            RSVP
          </h2>
          <p className="mt-2 font-script text-3xl text-[#C81724]">
            Be Our Honoured Guest
          </p>
          <OrnamentalDivider className="my-6" variant="gold" />
          <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#3D2525]/80">
            Kindly confirm your attendance for the traditional marriage ceremony
            of {WEDDING_INFO.bride.firstName} &amp;{" "}
            {WEDDING_INFO.groom.firstName} on {WEDDING_INFO.dateDisplay}.
          </p>
        </div>

        <div className="paper-surface relative z-20 mt-10 border border-[#D9A441]/40 p-4 shadow-sm sm:p-8">
          {formUrl ? (
            <div className="space-y-6">
              <div className="relative z-20 overflow-hidden border border-[#D9A441]/25 bg-white">
                <iframe
                  src={embedUrl}
                  title="Bambi2027 RSVP Google Form"
                  className="pointer-events-auto h-[680px] w-full border-0"
                  loading="lazy"
                >
                  Loading RSVP form…
                </iframe>
              </div>

              <div className="text-center">
                <a
                  href={formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#781A3A] bg-[#781A3A] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-[#FFFDF7] transition-colors hover:border-[#C81724] hover:bg-[#C81724]"
                >
                  <span>Open RSVP in Google Forms</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="font-display text-2xl italic text-[#781A3A]">
                RSVP Google Form Link Needed
              </p>
              <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#3D2525]/75">
                Add your Google Form URL to{" "}
                <code className="bg-[#F7EFE8] px-1.5 py-0.5 text-[#781A3A]">
                  NEXT_PUBLIC_RSVP_GOOGLE_FORM_URL
                </code>{" "}
                in <code className="bg-[#F7EFE8] px-1.5 py-0.5">.env.local</code>{" "}
                (or in{" "}
                <code className="bg-[#F7EFE8] px-1.5 py-0.5">
                  src/lib/constants/wedding.ts
                </code>
                ) to display your live RSVP form here.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
