'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface FestiveIconProps {
  className?: string;
}

/** 1. Festive Christmas Tree SVG. */
export function ChristmasTreeIcon({ className = 'w-6 h-6' }: FestiveIconProps) {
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

/** 2. Brown Gingerbread character ("bommai") SVG. */
export function GingerbreadIcon({ className = 'w-6 h-6' }: FestiveIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]`}
      fill="none"
    >
      {/* Head & Body */}
      <circle cx="32" cy="17" r="10.5" fill="#B45309" stroke="#F59E0B" strokeWidth="1.5" />
      <path
        d="M15 29c0-2.8 2.2-5 5-5h24c2.8 0 5 2.2 5 5s-2.2 5-5 5h-4v7l4.2 10.5c1 2.5-.8 5.2-3.5 5.2h-2.4c-1.7 0-3.2-1.1-3.7-2.7L32 45.5l-2.6 8.5c-.5 1.6-2 2.7-3.7 2.7h-2.4c-2.7 0-4.5-2.7-3.5-5.2L24 41v-7h-4c-2.8 0-5-2.2-5-5Z"
        fill="#B45309"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Eyes & Smile */}
      <circle cx="28.5" cy="15.5" r="1.6" fill="#FFFFFF" />
      <circle cx="35.5" cy="15.5" r="1.6" fill="#FFFFFF" />
      <path d="M28 20.5c1.2 1.8 6.8 1.8 8 0" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      {/* Red Bow-tie */}
      <path d="M26 26.5l6 2.5-6 2.5v-5Zm12 0l-6 2.5 6 2.5v-5Z" fill="#EF4444" />
      <circle cx="32" cy="29" r="1.8" fill="#FCA5A5" />
      {/* Candy Buttons */}
      <circle cx="32" cy="35" r="2" fill="#22D3EE" />
      <circle cx="32" cy="40.5" r="2" fill="#FDE047" />
      {/* Icing Stripes */}
      <path d="M18 27.5v3M46 27.5v3" stroke="#FEF3C7" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** 3. Red Santa Cap SVG. */
export function SantaCapIcon({ className = 'w-6 h-6' }: FestiveIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} drop-shadow-[0_2px_8px_rgba(239,68,68,0.5)]`}
      fill="none"
    >
      {/* Red Hat Body */}
      <path
        d="M14 42C15 24 26 13 39 14c7 .5 13 5 14.5 11.5 1 4-2.5 6.5-5 5.5-4.5-2-8-3-11-2-1.5 4.5 2 9.5 4.5 13H14Z"
        fill="#EF4444"
        stroke="#F87171"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Deeper Crimson Fold Shading */}
      <path
        d="M15 41c4-11 11-18 20-20 4-.9 8-.5 11.5 1.2-4 1-8.5 3.5-10.5 7.3-2 3.8 1 8.5 3 11.5H15Z"
        fill="#DC2626"
      />
      {/* Highlight Curve */}
      <path d="M21 31c3.5-6.5 9.5-11 16.5-12" stroke="#FCA5A5" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
      {/* White Fluffy Trim Brim */}
      <rect x="10" y="39.5" width="35" height="10" rx="5" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />
      <circle cx="15" cy="44.5" r="3.8" fill="#FFFFFF" />
      <circle cx="27.5" cy="44.5" r="4" fill="#FFFFFF" />
      <circle cx="40" cy="44.5" r="3.8" fill="#FFFFFF" />
      {/* Fluffy Pom-Pom on Tip */}
      <circle cx="51" cy="29.5" r="5.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
    </svg>
  );
}

/** 4. Festive Snowman SVG. */
export function SnowmanIcon({ className = 'w-6 h-6' }: FestiveIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} drop-shadow-[0_2px_8px_rgba(56,189,248,0.45)]`}
      fill="none"
    >
      {/* Top Hat */}
      <rect x="23" y="6" width="18" height="10" rx="2" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />
      <rect x="23" y="13" width="18" height="3" fill="#EF4444" />
      <rect x="18" y="15.5" width="28" height="3.5" rx="1.75" fill="#0F172A" stroke="#475569" strokeWidth="1" />
      {/* Head & Body */}
      <circle cx="32" cy="27" r="9.5" fill="#F8FAFC" stroke="#BAE6FD" strokeWidth="1.3" />
      <circle cx="32" cy="45.5" r="13" fill="#F8FAFC" stroke="#BAE6FD" strokeWidth="1.3" />
      {/* Scarf */}
      <rect x="21" y="33.5" width="22" height="4.5" rx="2.25" fill="#EF4444" />
      <path d="M35 37l4 8.5-4.5 1.5L32 37.5" fill="#DC2626" />
      {/* Eyes, Carrot Nose & Buttons */}
      <circle cx="28.5" cy="24.5" r="1.5" fill="#0F172A" />
      <circle cx="35.5" cy="24.5" r="1.5" fill="#0F172A" />
      <path d="M32 27.5l6.5 1.3-6.5 1.6v-2.9Z" fill="#F97316" />
      <circle cx="32" cy="43" r="1.8" fill="#0F172A" />
      <circle cx="32" cy="49" r="1.8" fill="#0F172A" />
    </svg>
  );
}

/** 5. Wrapped Holiday Gift Box SVG. */
export function GiftBoxIcon({ className = 'w-6 h-6' }: FestiveIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} drop-shadow-[0_2px_8px_rgba(236,72,153,0.5)]`}
      fill="none"
    >
      {/* Ribbon Bow Loops */}
      <path
        d="M32 19c-4.5-6.5-11-7-12-3.5-1 3.5 5 5.5 12 3.5Zm0 0c4.5-6.5 11-7 12-3.5 1 3.5-5 5.5-12 3.5Z"
        fill="#FACC15"
        stroke="#FEF08A"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Box Lid */}
      <rect x="12" y="19" width="40" height="9" rx="2.5" fill="#EC4899" stroke="#F472B6" strokeWidth="1.2" />
      {/* Box Body */}
      <rect x="15" y="28" width="34" height="26" rx="3" fill="#DB2777" stroke="#F472B6" strokeWidth="1.2" />
      {/* Golden Vertical Ribbon */}
      <rect x="28.5" y="19" width="7" height="35" fill="#FACC15" />
      {/* Center Bow Knot */}
      <circle cx="32" cy="19" r="3" fill="#FEF08A" />
    </svg>
  );
}

/** 6. Golden Christmas Jingle Bell SVG. */
export function ChristmasBellIcon({ className = 'w-6 h-6' }: FestiveIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} drop-shadow-[0_2px_8px_rgba(250,204,21,0.5)]`}
      fill="none"
    >
      {/* Bell Clapper */}
      <circle cx="32" cy="51" r="4.5" fill="#D97706" stroke="#FEF08A" strokeWidth="1" />
      {/* Bell Body */}
      <path
        d="M32 14c-8.5 0-13.5 6.5-14.5 17.5-.7 7.5-3.5 11.5-5.5 13.5-.8.8-.2 2 .9 2h38.2c1.1 0 1.7-1.2.9-2-2-2-4.8-6-5.5-13.5C45.5 20.5 40.5 14 32 14Z"
        fill="#FACC15"
        stroke="#FEF08A"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Inner Shine */}
      <path d="M23 23c-1.5 4-2 9-2.5 13.5" stroke="#FEF9C3" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
      {/* Festive Red Bow & Holly */}
      <path d="M22 12l10 4-10 4v-8Zm20 0l-10 4 10 4v-8Z" fill="#EF4444" stroke="#FCA5A5" strokeWidth="0.9" strokeLinejoin="round" />
      <circle cx="32" cy="16" r="3.2" fill="#DC2626" stroke="#FCA5A5" strokeWidth="1" />
    </svg>
  );
}

const FESTIVE_HOVER_ACCENTS = [
  'group-hover:ring-emerald-400/55 group-hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.55)]',
  'group-hover:ring-amber-400/55 group-hover:shadow-[0_0_24px_-4px_rgba(251,191,36,0.55)]',
  'group-hover:ring-red-400/60 group-hover:shadow-[0_0_24px_-4px_rgba(239,68,68,0.6)]',
  'group-hover:ring-sky-400/60 group-hover:shadow-[0_0_24px_-4px_rgba(56,189,248,0.6)]',
  'group-hover:ring-pink-400/60 group-hover:shadow-[0_0_24px_-4px_rgba(236,72,153,0.6)]',
  'group-hover:ring-yellow-400/60 group-hover:shadow-[0_0_24px_-4px_rgba(250,204,21,0.6)]',
] as const;

const FESTIVE_ICONS = [
  ChristmasTreeIcon,
  GingerbreadIcon,
  SantaCapIcon,
  SnowmanIcon,
  GiftBoxIcon,
  ChristmasBellIcon,
] as const;

/** Manages 6-icon festive hover cycle (Tree -> Gingerbread -> Santa Cap -> Snowman -> Gift -> Bell). */
export function useFestiveLogoCycle(intervalMs = 1200) {
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isHovered) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FESTIVE_ICONS.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isHovered, intervalMs]);

  const onMouseEnter = () => setIsHovered(true);
  const onMouseLeave = () => {
    setIsHovered(false);
    setActiveIndex((prev) => (prev + 1) % FESTIVE_ICONS.length);
  };

  return {
    isHovered,
    activeIndex,
    accentClass: FESTIVE_HOVER_ACCENTS[activeIndex],
    hoverProps: { onMouseEnter, onMouseLeave },
  };
}

interface FestiveHoverIconsProps {
  isHovered: boolean;
  activeIndex: number;
  iconClassName: string;
}

/** Renders the 6-icon festive cycle layer over the brand logo box when hovered. */
export function FestiveHoverIcons({ isHovered, activeIndex, iconClassName }: FestiveHoverIconsProps) {
  return (
    <>
      {FESTIVE_ICONS.map((IconComponent, idx) => {
        const isCurrent = isHovered && activeIndex === idx;
        return (
          <span
            key={idx}
            aria-hidden="true"
            className={`absolute inset-0 flex items-center justify-center transition-all duration-300 pointer-events-none ${
              isCurrent
                ? 'opacity-100 scale-100 rotate-0'
                : 'opacity-0 scale-50 -rotate-12'
            }`}
          >
            <IconComponent className={iconClassName} />
          </span>
        );
      })}
    </>
  );
}

interface PublicBrandLogoProps {
  innerBgClass?: string;
}

/** Shared Adsetsproflow header logo for Blog, Contact, and Pricing pages using the UI logo + 6-icon Christmas hover cycle. */
export default function PublicBrandLogo({ innerBgClass = 'bg-white/[0.04]' }: PublicBrandLogoProps) {
  const { isHovered, activeIndex, accentClass, hoverProps } = useFestiveLogoCycle();

  return (
    <Link href="/" className="flex items-center gap-1.5 sm:gap-2.5 group shrink-0" {...hoverProps}>
      <div
        className={`relative w-7 h-7 min-[380px]:w-8 min-[380px]:h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden flex items-center justify-center ring-1 ring-white/10 ${accentClass} ${innerBgClass} shadow-[0_0_20px_-4px_rgba(34,211,238,0.45)] group-hover:scale-105 transition-all duration-300 shrink-0`}
      >
        <img
          src="/images/adsetspro-logo.webp"
          alt="Adsetspro Flow Logo"
          className={`w-full h-full object-contain scale-[1.65] transition-all duration-300 ${
            isHovered ? 'opacity-0 scale-125 rotate-12' : 'opacity-100'
          }`}
        />
        <FestiveHoverIcons
          isHovered={isHovered}
          activeIndex={activeIndex}
          iconClassName="w-5 h-5 sm:w-6 sm:h-6"
        />
      </div>
      <span className="font-black text-sm min-[380px]:text-base sm:text-lg tracking-tight text-white whitespace-nowrap">
        Adsetspro<span className="text-cyan-400">flow</span>
      </span>
    </Link>
  );
}
