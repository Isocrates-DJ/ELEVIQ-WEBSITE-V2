import React from "react";

interface ElvqLogoProps {
  size?: number;
  className?: string;
  /** Icon background square color */
  bgColor?: string;
  /** Mark / letterform color */
  markColor?: string;
}

/**
 * ELVQ geometric wordmark icon.
 *
 * Anatomy (32 × 32 grid):
 *  - E letterform  — spine (left) + three horizontal bars
 *  - Diagonal slash — the V in ELVQ, running upper-right → lower-left
 *  - Bubble tail   — bottom-right tab that closes the Q
 *
 * The slash uses the same fill as bgColor so it reads as a clean
 * die-cut through the amber E without any colour mismatch.
 */
export function ElvqLogo({
  size = 30,
  className = "",
  bgColor = "#111114",
  markColor = "#E8A33D",
}: ElvqLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="ELVQ"
    >
      {/* Rounded-square container */}
      <rect width="32" height="32" rx="7" fill={bgColor} />

      {/*
       * E letterform + speech-bubble tail
       *
       *  Spine:       x 4–9,  full height  (y 4–28)
       *  Top bar:     x 4–25, y 4–10       (6 px tall)
       *  Middle bar:  x 4–21, y 14–20      (6 px tall)
       *  Bottom bar:  x 4–25, y 24–28      (4 px tall)
       *  Bubble tail: (25,24)→(28,26)→(25,28)
       */}
      <path
        fill={markColor}
        d="M4 4H25V10H9V14H21V20H9V24H25L28 26L25 28H4Z"
      />

      {/*
       * Diagonal V-slash (dark cut)
       *
       * Parallelogram: top (17–22, y=4) → bottom (10–15, y=28)
       * Same fill as bgColor → seamless die-cut through the E bars.
       */}
      <path
        fill={bgColor}
        d="M17 4H22L15 28H10Z"
      />
    </svg>
  );
}
