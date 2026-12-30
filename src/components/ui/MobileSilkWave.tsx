"use client";

import React from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function MobileSilkWave() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden md:hidden"
      aria-hidden="true"
    >
      {/* Top flowing burgundy & rose silk drape */}
      <div
        className={`absolute -left-1/4 -top-10 h-64 w-[160%] opacity-40 ${
          reducedMotion ? "" : "animate-silk-drift-slow"
        }`}
      >
        <svg
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="silkTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#073D3B" stopOpacity="0.26" />
              <stop offset="50%" stopColor="#0B5D5B" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#D9A441" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M0,120 C220,210 380,30 620,130 C860,230 1020,60 1200,140 L1200,0 L0,0 Z"
            fill="url(#silkTopGrad)"
          />
          <path
            d="M0,90 C260,180 440,20 700,115 C920,195 1060,55 1200,110"
            fill="none"
            stroke="#D9A441"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Mid-screen undulating silk ribbon */}
      <div
        className={`absolute -left-1/3 top-1/3 h-72 w-[175%] opacity-35 ${
          reducedMotion ? "" : "animate-silk-drift-reverse"
        }`}
      >
        <svg
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="silkMidGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#8BBDB6" stopOpacity="0.14" />
              <stop offset="45%" stopColor="#0B5D5B" stopOpacity="0.22" />
              <stop offset="75%" stopColor="#D9A441" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#073D3B" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <path
            d="M0,160 C240,60 460,250 720,140 C940,45 1080,210 1200,130 L1200,240 C1020,280 860,130 620,220 C380,300 180,150 0,230 Z"
            fill="url(#silkMidGrad)"
          />
        </svg>
      </div>

      {/* Bottom flowing champagne & forest silk wave */}
      <div
        className={`absolute -bottom-8 -left-1/4 h-60 w-[160%] opacity-45 ${
          reducedMotion ? "" : "animate-silk-drift-slow"
        }`}
      >
        <svg
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="silkBottomGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0B5D5B" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#D9A441" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#073D3B" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path
            d="M0,190 C210,110 420,260 660,170 C880,85 1040,220 1200,150 L1200,320 L0,320 Z"
            fill="url(#silkBottomGrad)"
          />
          <path
            d="M0,190 C210,110 420,260 660,170 C880,85 1040,220 1200,150"
            fill="none"
            stroke="#D9A441"
            strokeOpacity="0.32"
            strokeWidth="1.4"
          />
        </svg>
      </div>
    </div>
  );
}
