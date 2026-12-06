'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Menu, X } from 'lucide-react';
import PublicBrandLogo from '@/components/common/PublicBrandLogo';

interface PublicSubpageHeaderProps {
  backHref: string;
  backLabel: string;
  activePage: 'pricing' | 'blog' | 'contact';
  variant?: 'default' | 'blogPost' | 'contact';
}

/**
 * Shared responsive header for Pricing, Blog, and Contact pages.
 * Keeps single-row alignment cleanly down to 320px viewports and provides a mobile dropdown menu.
 */
export default function PublicSubpageHeader({
  backHref,
  backLabel,
  activePage,
  variant = 'default',
}: PublicSubpageHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'pricing', href: '/pricing', label: 'Pricing' },
    { id: 'blog', href: '/blog', label: 'Blog' },
    { id: 'contact', href: '/contact', label: 'Contact Us' },
  ].filter((item) => item.id !== activePage);

  const arrowColorClass =
    variant === 'blogPost'
      ? 'text-pink-400'
      : variant === 'contact'
        ? 'text-cyan-400'
        : 'text-indigo-400';

  const registerGradientClass =
    variant === 'blogPost'
      ? 'bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 shadow-pink-500/20'
      : variant === 'contact'
        ? 'bg-gradient-to-r from-teal-500 to-indigo-600 shadow-cyan-500/20'
        : 'bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-indigo-500/20';

  const headerBgClass =
    variant === 'contact'
      ? 'bg-[#070b18]/90'
      : 'bg-[#070913]/90';

  return (
    <header
      className={`border-b border-white/[0.08] ${headerBgClass} backdrop-blur-md sticky top-0 z-40`}
    >
      <div className="max-w-7xl mx-auto px-2.5 min-[380px]:px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-1.5 min-[380px]:gap-2">
        {/* Left Back Link — never wraps vertically on small mobile */}
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 sm:gap-2 text-zinc-400 hover:text-white transition-colors group text-xs sm:text-sm font-medium whitespace-nowrap shrink-0"
          aria-label={backLabel}
        >
          <ArrowLeft
            className={`w-4 h-4 transition-transform group-hover:-translate-x-1 shrink-0 ${arrowColorClass}`}
          />
          <span className="hidden sm:inline">{backLabel}</span>
          <span className="hidden min-[380px]:inline sm:hidden">Back</span>
        </Link>

        {/* Center Brand Logo */}
        <div className="shrink-0">
          <PublicBrandLogo />
        </div>

        {/* Right Nav Links + CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {navLinks.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text-xs text-zinc-400 hover:text-white font-medium transition-colors hidden sm:inline whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/register"
            className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold ${registerGradientClass} text-white hover:opacity-90 transition-opacity shadow-md whitespace-nowrap shrink-0`}
          >
            Register Now
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            className="sm:hidden p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer (< 640px) */}
      {isMobileMenuOpen && (
        <div className="sm:hidden border-t border-white/[0.08] px-3 py-2.5 space-y-1 bg-[#070913]/95 backdrop-blur-xl">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            Home
          </Link>
          {navLinks.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
