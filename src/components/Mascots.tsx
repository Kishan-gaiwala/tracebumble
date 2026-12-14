import React from "react";
import type { MascotId } from "@/types/worksheet";

interface MascotArtworkProps {
  mascot: MascotId;
  strokeColor?: string;
}

/**
 * Pure black-outline coloring mascot artwork (100x100 logical coordinate space).
 * Zero dark fills so home printers save ink and kids can color them in!
 */
export function MascotArtwork({
  mascot,
  strokeColor = "#111827",
}: MascotArtworkProps) {
  if (mascot === "none") return null;

  switch (mascot) {
    case "bee":
      return (
        <g
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Wings */}
          <ellipse cx="42" cy="30" rx="14" ry="10" transform="rotate(-20 42 30)" />
          <ellipse cx="58" cy="30" rx="14" ry="10" transform="rotate(20 58 30)" />
          {/* Antennae */}
          <path d="M 33 34 Q 26 20 20 22" fill="none" />
          <circle cx="19" cy="22" r="2.5" />
          <path d="M 41 32 Q 39 18 33 17" fill="none" />
          <circle cx="32" cy="17" r="2.5" />
          {/* Body */}
          <ellipse cx="54" cy="54" rx="24" ry="18" />
          {/* Stinger */}
          <path d="M 78 54 L 86 54 L 78 59 Z" />
          {/* Stripes (open outlines for coloring) */}
          <path d="M 48 37 Q 45 54 48 71" fill="none" />
          <path d="M 57 36 Q 54 54 57 72" fill="none" />
          <path d="M 66 39 Q 63 54 66 69" fill="none" />
          {/* Happy Face */}
          <circle cx="36" cy="50" r="2.2" fill={strokeColor} stroke="none" />
          <path d="M 33 58 Q 38 63 43 58" fill="none" />
          {/* Little flight trail */}
          <path d="M 88 46 Q 94 42 96 47" fill="none" strokeDasharray="3 3" strokeWidth="1.8" />
        </g>
      );

    case "dino":
      return (
        <g
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Spikes along back */}
          <path d="M 40 24 L 46 17 L 48 26" />
          <path d="M 36 34 L 29 31 L 35 40" />
          <path d="M 35 47 L 27 47 L 35 54" />
          {/* Tail + Body + Head */}
          <path d="M 20 68 Q 30 68 35 55 Q 36 32 45 24 Q 56 16 70 20 Q 82 24 80 35 Q 78 41 65 41 L 60 41 Q 63 52 62 66 L 62 82 L 54 82 L 54 70 L 45 70 L 45 82 L 37 82 L 37 69 Q 26 73 16 70 Z" />
          {/* Tiny T-Rex Arm */}
          <path d="M 60 48 L 70 50 L 70 54" fill="none" />
          {/* Eye & Smile */}
          <circle cx="67" cy="28" r="2.3" fill={strokeColor} stroke="none" />
          <path d="M 70 36 Q 74 37 78 34" fill="none" />
          {/* Spots for coloring */}
          <circle cx="46" cy="52" r="4" />
          <circle cx="51" cy="61" r="3" />
        </g>
      );

    case "rocket":
      return (
        <g
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Stars */}
          <path d="M 18 24 L 20 29 L 25 29 L 21 32 L 22 37 L 18 34 L 14 37 L 15 32 L 11 29 L 16 29 Z" strokeWidth="1.6" />
          <path d="M 82 28 L 83 32 L 87 32 L 84 34 L 85 38 L 82 36 L 79 38 L 80 34 L 77 32 L 81 32 Z" strokeWidth="1.6" />
          {/* Left & Right Fins */}
          <path d="M 38 56 L 26 70 L 38 70 Z" />
          <path d="M 62 56 L 74 70 L 62 70 Z" />
          {/* Rocket Body */}
          <path d="M 50 14 Q 66 32 62 70 L 38 70 Q 34 32 50 14 Z" />
          {/* Nose Cone Line */}
          <path d="M 41 32 Q 50 35 59 32" fill="none" />
          {/* Porthole Window */}
          <circle cx="50" cy="48" r="7" />
          {/* Flame */}
          <path d="M 42 70 Q 44 84 50 88 Q 56 84 58 70 Z" />
          <path d="M 46 70 Q 48 78 50 81 Q 52 78 54 70" fill="none" />
        </g>
      );

    case "unicorn":
      return (
        <g
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Horn */}
          <path d="M 54 27 L 64 10 L 62 30 Z" />
          <path d="M 57 22 L 62 24" fill="none" strokeWidth="1.6" />
          <path d="M 59 17 L 63 19" fill="none" strokeWidth="1.6" />
          {/* Ear */}
          <path d="M 44 29 L 40 16 L 51 25 Z" />
          {/* Mane curls */}
          <path d="M 42 30 Q 28 34 32 45 Q 24 52 31 62 Q 26 72 36 78 L 44 78" />
          {/* Head & Snout */}
          <path d="M 44 29 Q 56 26 65 34 Q 76 42 80 50 Q 82 58 74 62 Q 66 64 58 58 L 56 78 L 38 78" />
          {/* Eye & Smile */}
          <path d="M 57 42 Q 60 39 63 42" fill="none" />
          <circle cx="74" cy="52" r="1.5" fill={strokeColor} stroke="none" />
          <path d="M 69 57 Q 73 59 76 56" fill="none" />
          {/* Little Star */}
          <path d="M 24 22 L 26 26 L 30 26 L 27 28 L 28 32 L 24 30 L 20 32 L 21 28 L 18 26 L 22 26 Z" strokeWidth="1.5" />
        </g>
      );

    case "truck":
      return (
        <g
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Dump Bed */}
          <path d="M 14 34 L 54 34 L 54 64 L 18 64 L 14 34 Z" />
          <path d="M 24 40 L 24 58" fill="none" strokeWidth="1.8" />
          <path d="M 34 40 L 34 58" fill="none" strokeWidth="1.8" />
          <path d="M 44 40 L 44 58" fill="none" strokeWidth="1.8" />
          {/* Cab */}
          <path d="M 54 40 L 72 40 L 82 52 L 82 64 L 54 64 Z" />
          {/* Window */}
          <path d="M 59 44 L 69 44 L 76 52 L 59 52 Z" />
          {/* Chassis */}
          <rect x="16" y="64" width="68" height="6" rx="2" />
          {/* Wheels */}
          <circle cx="30" cy="72" r="10" />
          <circle cx="30" cy="72" r="4" />
          <circle cx="68" cy="72" r="10" />
          <circle cx="68" cy="72" r="4" />
        </g>
      );

    default:
      return null;
  }
}

export function MascotThumbnail({ mascot }: { mascot: MascotId }) {
  if (mascot === "none") {
    return (
      <div className="w-9 h-9 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-xs font-medium">
        Off
      </div>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="w-9 h-9" aria-hidden="true">
      <MascotArtwork mascot={mascot} />
    </svg>
  );
}
