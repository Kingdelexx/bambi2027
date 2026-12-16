import React from "react";

interface OrnamentalDividerProps {
  className?: string;
  variant?: "gold" | "green" | "burgundy";
}

export function OrnamentalDivider({
  className = "",
  variant = "gold",
}: OrnamentalDividerProps) {
  const strokeColor =
    variant === "green"
      ? "#075C32"
      : variant === "burgundy"
      ? "#781A3A"
      : "#D9A441";

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-12 sm:w-20 opacity-50"
        style={{ backgroundColor: strokeColor }}
      />
      <svg
        width="28"
        height="20"
        viewBox="0 0 28 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Stylized twin calabash & botanical leaf emblem */}
        <path
          d="M14 2C11.8 5.2 10.5 7.8 10.5 11.2C10.5 14.3 12 16.8 14 18C16 16.8 17.5 14.3 17.5 11.2C17.5 7.8 16.2 5.2 14 2Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <path
          d="M4 10C7 8.4 9.2 8.7 10.5 10C9.2 11.3 7 11.6 4 10Z"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        <path
          d="M24 10C21 8.4 18.8 8.7 17.5 10C18.8 11.3 21 11.6 24 10Z"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        <circle cx="14" cy="11.2" r="1.4" fill={strokeColor} />
      </svg>
      <span
        className="h-px w-12 sm:w-20 opacity-50"
        style={{ backgroundColor: strokeColor }}
      />
    </div>
  );
}

export function PalmCornerAccent({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        flip ? "-scale-x-100" : ""
      } ${className}`}
    >
      <path
        d="M128 12C94 24 64 52 38 96"
        stroke="#075C32"
        strokeOpacity="0.32"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M128 12C105 12 82 22 65 40"
        stroke="#075C32"
        strokeOpacity="0.25"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M114 22C94 26 76 38 62 56"
        stroke="#075C32"
        strokeOpacity="0.24"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M98 35C82 42 66 56 54 74"
        stroke="#075C32"
        strokeOpacity="0.24"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M82 50C70 60 56 76 46 94"
        stroke="#075C32"
        strokeOpacity="0.22"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M124 26C116 44 104 62 86 78"
        stroke="#075C32"
        strokeOpacity="0.2"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="34" cy="102" r="2.2" fill="#D9A441" fillOpacity="0.45" />
    </svg>
  );
}
