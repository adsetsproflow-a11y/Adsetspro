'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

const WHATSAPP_URL = 'https://wa.me/919360729336';

const isWebsiteWhatsAppRoute = (pathname: string | null): boolean => {
  if (!pathname) return false;
  return (
    pathname === '/' ||
    pathname === '/contact' ||
    pathname === '/pricing' ||
    pathname === '/blog' ||
    pathname.startsWith('/blog/')
  );
};

/**
 * Floating green WhatsApp button shown strictly on public website pages
 * (Home, Contact, Pricing, and Blog) — hidden across workspace/app routes.
 */
export default function FloatingWhatsAppButton() {
  const pathname = usePathname();

  if (!isWebsiteWhatsAppRoute(pathname)) {
    return null;
  }

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] hover:from-[#2be470] hover:to-[#1ebe5d] text-white shadow-[0_0_20px_rgba(37,211,102,0.55)] hover:shadow-[0_0_28px_rgba(37,211,102,0.85)] ring-2 ring-emerald-300/40 transition-all duration-300 hover:scale-110 active:scale-95"
    >
      {/* Breathing Outer Glow Halo */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-full bg-[#25D366]/45 blur-md animate-pulse motion-reduce:animate-none"
      />
      {/* Expanding Radar Ping Ring */}
      <span
        aria-hidden="true"
        style={{ animationDuration: '2.4s' }}
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/50 animate-ping motion-reduce:animate-none"
      />

      <svg
        viewBox="0 0 32 32"
        className="relative z-10 w-6 h-6 fill-current drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
        aria-hidden="true"
      >
        <path d="M16.004 3C8.834 3 3 8.832 3 16c0 2.382.646 4.708 1.87 6.74L3.05 29l6.432-1.787A12.94 12.94 0 0 0 16.004 29C23.174 29 29 23.168 29 16S23.174 3 16.004 3Zm0 23.625a10.6 10.6 0 0 1-5.41-1.484l-.388-.23-3.816 1.06 1.018-3.715-.252-.4A10.58 10.58 0 0 1 5.379 16c0-5.86 4.767-10.625 10.625-10.625S26.63 10.14 26.63 16s-4.768 10.625-10.626 10.625Zm5.826-7.96c-.32-.16-1.89-.933-2.183-1.04-.293-.107-.506-.16-.72.16-.213.32-.826 1.04-1.012 1.253-.187.214-.373.24-.693.08-.32-.16-1.35-.498-2.572-1.588-.95-.847-1.592-1.894-1.778-2.214-.187-.32-.02-.493.14-.653.144-.144.32-.373.48-.56.16-.186.213-.32.32-.533.106-.214.053-.4-.027-.56-.08-.16-.72-1.734-.986-2.374-.26-.623-.523-.538-.72-.548l-.613-.01c-.214 0-.56.08-.853.4-.294.32-1.12 1.093-1.12 2.667s1.146 3.094 1.306 3.307c.16.213 2.256 3.445 5.465 4.83.763.33 1.358.526 1.823.674.766.243 1.463.209 2.014.127.614-.092 1.89-.773 2.156-1.52.266-.746.266-1.386.186-1.52-.08-.133-.293-.213-.613-.373Z" />
      </svg>

      {/* Hover Tooltip */}
      <span className="pointer-events-none absolute right-16 whitespace-nowrap px-3 py-1.5 rounded-xl bg-zinc-900/95 border border-emerald-500/30 text-xs font-semibold text-white shadow-xl opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 hidden sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
