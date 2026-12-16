"use client";

import React from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function MonogramCrest({ className = "" }: { className?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={`flex flex-col items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg
        width="124"
        height="88"
        viewBox="0 0 124 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* Delicate outer oval wreath */}
        <ellipse
          cx="62"
          cy="44"
          rx="54"
          ry="36"
          stroke="#D9A441"
          strokeWidth="1"
          strokeOpacity="0.65"
          className={reducedMotion ? "" : "animate-monogram-draw"}
        />

        {/* Subtle inner botanical arc */}
        <path
          d="M22 44C22 26 40 15 62 15C84 15 102 26 102 44"
          stroke="#075C32"
          strokeWidth="0.9"
          strokeOpacity="0.45"
          className={reducedMotion ? "" : "animate-monogram-draw"}
        />

        {/* Fine-line intertwined B & A */}
        <text
          x="62"
          y="51"
          textAnchor="middle"
          className="font-display italic"
          fill="none"
          stroke="#781A3A"
          strokeWidth="0.85"
          fontSize="30"
          letterSpacing="2"
        >
          B &amp; A
        </text>

        <text
          x="62"
          y="69"
          textAnchor="middle"
          fill="#D9A441"
          fontSize="8.5"
          letterSpacing="3.5"
        >
          2027
        </text>
      </svg>
    </div>
  );
}
