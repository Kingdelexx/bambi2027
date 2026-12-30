"use client";

import React from "react";
import { ExternalLink, Heart } from "lucide-react";
import { WEDDING_INFO } from "@/lib/constants/wedding";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { LazyGoogleFormFrame } from "@/components/ui/LazyGoogleFormFrame";

function toGoogleFormEmbedUrl(url: string): string {
  if (!url) return "";
  if (url.includes("embedded=true")) return url;
  return url.includes("?") ? `${url}&embedded=true` : `${url}?embedded=true`;
}

export function GuestWishesSection() {
  const formUrl = WEDDING_INFO.googleForms.wishesUrl.trim();
  const embedUrl = toGoogleFormEmbedUrl(formUrl);

  return (
    <section id="guest-wishes" className="bg-[#F7EFE8] py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] uppercase tracking-[0.38em] text-[#0B5D5B]">
            Blessings &amp; Prayers
          </span>
          <h2 className="mt-3 font-display text-4xl font-medium text-[#073D3B] sm:text-5xl">
            Guest Wishes
          </h2>
          <OrnamentalDivider className="my-6" variant="gold" />
          <p className="text-sm text-[#233332]/80">
            Leave a heartfelt blessing or congratulatory message for Bamidele
            &amp; Abiola through our Guest Wishes form.
          </p>
        </div>

        <div className="paper-surface relative z-20 mt-10 border border-[#D9A441]/35 p-4 shadow-sm sm:p-8">
          {formUrl ? (
            <div className="space-y-6">
              <LazyGoogleFormFrame
                embedUrl={embedUrl}
                title="Bambi2027 Guest Wishes Google Form"
                heightClassName="h-[580px]"
              />

              <div className="text-center">
                <a
                  href={formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#0B5D5B] bg-[#0B5D5B] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFDF7] transition-colors hover:border-[#073D3B] hover:bg-[#073D3B]"
                >
                  <Heart className="h-3.5 w-3.5" />
                  <span>Send Wishes in Google Forms</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="font-display text-2xl italic text-[#073D3B]">
                Guest Wishes Google Form Link Needed
              </p>
              <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#233332]/75">
                Add your Google Form URL to{" "}
                <code className="bg-[#FFFDF7] px-1.5 py-0.5 text-[#0B5D5B]">
                  NEXT_PUBLIC_WISHES_GOOGLE_FORM_URL
                </code>{" "}
                in <code className="bg-[#FFFDF7] px-1.5 py-0.5">.env.local</code>{" "}
                (or in{" "}
                <code className="bg-[#FFFDF7] px-1.5 py-0.5">
                  src/lib/constants/wedding.ts
                </code>
                ) to display your Guest Wishes form here.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
