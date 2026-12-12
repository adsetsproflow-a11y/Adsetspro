import React from 'react';

interface SocialMediaLinksProps {
  size?: 'sm' | 'md';
  className?: string;
}

const SOCIAL_PROFILES = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/adsetsproflow',
    ariaLabel: 'Follow Adsetspro Flow on Facebook',
    hoverClass:
      'hover:border-blue-500/60 hover:bg-blue-500/15 hover:text-blue-400 hover:shadow-[0_0_18px_-4px_rgba(59,130,246,0.65)]',
    icon: (cls: string) => (
      <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/adsetsproflow/',
    ariaLabel: 'Follow Adsetspro Flow on Instagram',
    hoverClass:
      'hover:border-pink-500/60 hover:bg-pink-500/15 hover:text-pink-400 hover:shadow-[0_0_18px_-4px_rgba(236,72,153,0.65)]',
    icon: (cls: string) => (
      <svg
        viewBox="0 0 24 24"
        className={cls}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
] as const;

/** Shared Facebook & Instagram icon buttons styled for dark public pages and footers. */
export default function SocialMediaLinks({ size = 'md', className = '' }: SocialMediaLinksProps) {
  const btnSize = size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-9 h-9 rounded-xl';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {SOCIAL_PROFILES.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.ariaLabel}
          title={item.name}
          className={`${btnSize} inline-flex items-center justify-center border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 ${item.hoverClass}`}
        >
          {item.icon(iconSize)}
        </a>
      ))}
    </div>
  );
}
