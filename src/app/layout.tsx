import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { ThemeProvider } from '@/lib/theme/ThemeContext';
import FloatingWhatsAppButton from '@/components/common/FloatingWhatsAppButton';
import AntiCopyGuard from '@/components/common/AntiCopyGuard';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://adsetsproflow.com'),
  title: 'Adsetspro Flow - Multi-Tenant SaaS Platform & Project Suite',
  description: 'Adsetspro Flow - Multi-Tenant SaaS Project Management with Web Audio Alarms, WebP Studio, Gamified Leaderboard, and Dynamic Tenant Isolation',
  icons: {
    icon: [
      { url: '/favicon-192x192.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon-48x48.png', type: 'image/png', sizes: '48x48' },
      { url: '/favicon-32x32.webp', type: 'image/webp', sizes: '32x32' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon-192x192.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased light"
      data-theme="light"
      data-accent="indigo"
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const path = window.location.pathname;
                const isDarkOnlyPublicPage =
                  path === '/' ||
                  path === '/pricing' ||
                  path === '/blog' ||
                  path.startsWith('/blog/') ||
                  path === '/contact';
                if (isDarkOnlyPublicPage) {
                  // Public landing, pricing, blog, and contact pages are strictly locked to dark mode
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                  document.documentElement.setAttribute('data-theme', 'dark');
                  document.documentElement.style.colorScheme = 'dark';
                } else {
                  // All other workspace & app pages respect user's light/dark mode preference
                  const theme = localStorage.getItem('saas_pm_theme') || 'light';
                  const accent = localStorage.getItem('saas_pm_accent') || 'indigo';
                  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
                  if (isDark) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                    document.documentElement.setAttribute('data-theme', 'dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.classList.add('light');
                    document.documentElement.setAttribute('data-theme', 'light');
                    document.documentElement.style.colorScheme = 'light';
                  }
                  document.documentElement.setAttribute('data-accent', accent);
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-zinc-100 transition-colors duration-200">
        <ThemeProvider>
          <AntiCopyGuard />
          {children}
          <FloatingWhatsAppButton />
        </ThemeProvider>
        <Script
          id="gtm-w2psqmlj"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W2PSQMLJ"
          strategy="afterInteractive"
        />
        <Script
          id="gtm-5xgphbmh"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5XGPHBMH"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </body>
    </html>
  );
}
