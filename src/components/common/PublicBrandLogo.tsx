import React from 'react';
import Link from 'next/link';

interface ChristmasTreeIconProps {
  className?: string;
}

/** Shared festive Christmas Tree SVG used for brand logo hover states. */
export function ChristmasTreeIcon({ className = 'w-6 h-6' }: ChristmasTreeIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} drop-shadow-[0_2px_8px_rgba(16,185,129,0.45)]`}
      fill="none"
    >
      {/* Golden Top Star */}
      <path
        d="M32 4l2.4 4.9 5.4.8-3.9 3.8.9 5.4L32 16.3l-4.8 2.6.9-5.4-3.9-3.8 5.4-.8L32 4Z"
        fill="#FACC15"
        stroke="#FEF08A"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Top Pine Layer */}
      <path
        d="M32 16L19 30h26L32 16Z"
        fill="#10B981"
        stroke="#34D399"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Middle Pine Layer */}
      <path
        d="M32 24L14 40h36L32 24Z"
        fill="#059669"
        stroke="#34D399"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Bottom Pine Layer */}
      <path
        d="M32 33L10 51h44L32 33Z"
        fill="#047857"
        stroke="#34D399"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Trunk */}
      <rect x="28" y="51" width="8" height="8" rx="1.5" fill="#92400E" stroke="#D97706" strokeWidth="1" />
      {/* Festive Ornaments */}
      <circle cx="29" cy="26" r="2.2" fill="#EF4444" />
      <circle cx="36" cy="27" r="2" fill="#22D3EE" />
      <circle cx="24" cy="36" r="2.3" fill="#FDE047" />
      <circle cx="34" cy="35" r="2.3" fill="#EC4899" />
      <circle cx="40" cy="37" r="2" fill="#22D3EE" />
      <circle cx="20" cy="46" r="2.4" fill="#EF4444" />
      <circle cx="31" cy="45" r="2.4" fill="#22D3EE" />
      <circle cx="43" cy="47" r="2.4" fill="#FDE047" />
    </svg>
  );
}

interface PublicBrandLogoProps {
  innerBgClass?: string;
}

/** Shared Adsetsproflow header logo for Blog, Contact, and Pricing pages using the UI logo + Christmas Tree hover swap. */
export default function PublicBrandLogo({ innerBgClass = 'bg-white/[0.04]' }: PublicBrandLogoProps) {
  return (
    <Link href="/" className="flex items-center gap-1.5 sm:gap-2.5 group shrink-0">
      <div
        className={`relative w-7 h-7 min-[380px]:w-8 min-[380px]:h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden flex items-center justify-center ring-1 ring-white/10 group-hover:ring-emerald-400/50 ${innerBgClass} shadow-[0_0_20px_-4px_rgba(34,211,238,0.45)] group-hover:shadow-[0_0_22px_-4px_rgba(16,185,129,0.5)] group-hover:scale-105 transition-all duration-300 shrink-0`}
      >
        <img
          src="/images/adsetspro-logo.webp"
          alt="Adsetspro Flow Logo"
          className="w-full h-full object-contain scale-[1.65] transition-all duration-300 opacity-100 group-hover:opacity-0 group-hover:scale-125 group-hover:rotate-12"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center transition-all duration-300 opacity-0 scale-50 -rotate-12 group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-0 pointer-events-none"
        >
          <ChristmasTreeIcon className="w-5 h-5 sm:w-6 sm:h-6" />
        </span>
      </div>
      <span className="font-black text-sm min-[380px]:text-base sm:text-lg tracking-tight text-white whitespace-nowrap">
        Adsetspro<span className="text-cyan-400">flow</span>
      </span>
    </Link>
  );
}
