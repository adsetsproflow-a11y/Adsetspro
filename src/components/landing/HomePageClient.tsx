'use client';



import React, { useEffect, useState } from 'react';

import Link from 'next/link';

import dynamic from 'next/dynamic';

import {

  Layers,

  Sparkles,

  ArrowRight,

  CheckCircle2,

  Calendar,

  MessageSquare,

  BarChart3,

  Users,

  Zap,

  Clock,

  ShieldCheck,

  ChevronDown,

  LayoutDashboard,

  LogOut,

  X,

  Send,

  Building2,

  Check,

  Flame,

  TrendingUp,

  Cpu,

  ArrowUp,

  Loader2,

  Briefcase,
  Menu,

} from 'lucide-react';

import AiHolographicSides from '@/components/landing/AiHolographicSides';

import ClickUpSpeedStreaks from '@/components/landing/ClickUpSpeedStreaks';
import MagneticHeroCore from '@/components/landing/MagneticHeroCore';

import ClickUpBrainSection from '@/components/landing/ClickUpBrainSection';

import AiInteractiveFeaturesShowcase from '@/components/landing/AiInteractiveFeaturesShowcase';

import LandingClosing from '@/components/landing/LandingClosing';
import PlanSmarterShowcase from '@/components/landing/PlanSmarterShowcase';
import ScrollReveal from '@/components/landing/ScrollReveal';
import CountUp from '@/components/landing/CountUp';
import SectionAmbience from '@/components/landing/SectionAmbience';
import { FestiveHoverIcons, useFestiveLogoCycle } from '@/components/common/PublicBrandLogo';



// High-performance dynamic code splitting for below-the-fold & non-critical interactive widgets

const AiNeuralCanvas = dynamic(() => import('@/components/landing/AiNeuralCanvas'), {

  ssr: false,

  loading: () => <div className="absolute inset-0 pointer-events-none" />,

});



const DemoModal = dynamic(() => import('@/components/landing/DemoModal'), {

  ssr: false,

});



const BackToTop = dynamic(() => import('@/components/landing/BackToTop'), {

  ssr: false,

});



export default function HomePageClient() {

  const [currentUser, setCurrentUser] = useState<{

    id: string;

    email: string;

    full_name?: string;

    is_super_admin?: boolean;

    companySlug?: string;

  } | null>(null);



  // FAQ open state




  // Demo modal & mobile nav state

  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const festiveLogo = useFestiveLogoCycle();



  // Top-to-go (scroll to top) state & progress percentage (0 to 1)

  const [showScrollTop, setShowScrollTop] = useState(false);

  const [scrollProgress, setScrollProgress] = useState(0);



  useEffect(() => {

    const handleScroll = () => {

      if (typeof window !== 'undefined') {

        const scrollTop = window.scrollY;

        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

        setScrollProgress(progress);

        setShowScrollTop(scrollTop > 200);

      }

    };



    window.addEventListener('scroll', handleScroll, { passive: true });

    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);

  }, []);



  const scrollToTop = () => {

    if (typeof window !== 'undefined') {

      window.scrollTo({

        top: 0,

        behavior: 'smooth',

      });

    }

  };



  useEffect(() => {

    // Read session directly from saaa_session cookie

    if (typeof document !== 'undefined') {

      const match = document.cookie.match(/(?:^|;\s*)saaa_session=([^;]+)/);

      if (match && match[1]) {

        try {

          const decoded = atob(decodeURIComponent(match[1]));

          const parsed = JSON.parse(decoded);

          if (parsed?.id) {

            setCurrentUser(parsed);

          }

        } catch { }

      }

    }

  }, []);



  const handleLogout = async () => {

    try {

      await fetch('/api/auth/logout', { method: 'POST' });

    } catch { }

    window.location.href = '/';

  };



  const dashboardUrl = currentUser?.is_super_admin

    ? '/super-admin/dashboard'

    : currentUser?.companySlug

      ? `/c/${currentUser.companySlug}/dashboard`

      : '/login';



  const faqs = [

    {

      q: '1. What is Adsetspro Flow?',

      a: 'Adsetspro Flow is an all-in-one project management tool that helps startups and teams organize tasks, manage projects, track progress, and collaborate efficiently.',

    },

    {

      q: '2. Who can use Adsetspro Flow?',

      a: 'Adsetspro Flow is ideal for startups, small businesses, freelancers, and growing teams looking to manage projects and improve productivity.',

    },

    {

      q: '3. What features does Adsetspro Flow offer?',

      a: 'Adsetspro Flow offers AI assistance, team chat, smart analytics, and task management to help teams plan, collaborate, and complete work efficiently.',

    },

    {

      q: '4. How does Adsetspro Flow improve team productivity?',

      a: 'It simplifies task assignments, tracks deadlines, centralizes team communication, and helps everyone stay aligned with project goals.',

    },

    {

      q: '5. Can Adsetspro Flow help startups manage multiple projects?',

      a: 'Yes, Adsetspro Flow helps startups organize multiple projects, prioritize tasks, monitor progress, and keep their teams focused on business goals.',

    },

  ];



  const startupLogos = [

    { name: 'ApexFlow', icon: Flame, color: 'text-amber-500' },

    { name: 'Pulse AI', icon: Cpu, color: 'text-cyan-500' },

    { name: 'NovaScale', icon: TrendingUp, color: 'text-indigo-500' },

    { name: 'TechFlow', icon: Layers, color: 'text-emerald-500' },

    { name: 'CloudSync', icon: Zap, color: 'text-blue-500' },

    { name: 'HyperLoop', icon: Sparkles, color: 'text-purple-500' },

  ];



  return (

    <div className="dark min-h-screen bg-[#070b14] bg-grid-pattern text-zinc-100 flex flex-col justify-between relative overflow-x-hidden font-sans">

      {/* Pinned Futuristic AI Holographic HUD Side Panels (Desktop) */}

      <AiHolographicSides />



      {/* Side Ambient Light Beams (GPU accelerated CSS breathing on screen edges) */}

      <div className="fixed top-0 left-0 w-1 sm:w-1.5 h-full bg-gradient-to-b from-indigo-500/0 via-indigo-500/35 to-purple-500/0 animate-light-beam pointer-events-none z-30" />

      <div className="fixed top-0 right-0 w-1 sm:w-1.5 h-full bg-gradient-to-b from-cyan-500/0 via-cyan-500/35 to-indigo-500/0 animate-light-beam pointer-events-none z-30" style={{ animationDelay: '4s' }} />



      {/* Floating Ambient Glowing Blobs on Sides */}

      <div className="fixed -top-40 -left-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-[130px] pointer-events-none animate-blob-slow z-0" />

      <div className="fixed top-1/3 -right-40 w-96 h-96 bg-cyan-600/15 rounded-full blur-[130px] pointer-events-none animate-blob-reverse z-0" />

      <div className="fixed -bottom-40 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-[130px] pointer-events-none animate-blob-slow z-0" style={{ animationDelay: '7s' }} />



      {/* Dynamic Background Ambient Glows */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] bg-gradient-to-b from-indigo-600/15 via-purple-600/10 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="absolute top-[1400px] right-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="absolute top-[2800px] left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />



      {/* =========================================================================
          Static Christmas Theme Announcement Bar
         ========================================================================= */}
      <div
        role="region"
        aria-label="December Exclusive Offer"
        className="relative z-50 w-full bg-gradient-to-r from-[#081020] via-[#0f1d3d] to-[#081426] border-b border-cyan-400/20 px-3 sm:px-4 py-1.5 sm:py-2 text-center shadow-[0_4px_24px_-6px_rgba(34,211,238,0.22)] overflow-hidden"
      >
        {/* Subtle static festive micro-sparkles on left and right */}
        <span
          aria-hidden="true"
          className="hidden sm:inline-flex items-center gap-2.5 absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 text-base lg:text-lg leading-none text-cyan-300/90 select-none pointer-events-none"
        >
          <span>❄️</span>
          <span>🎄</span>
        </span>
        <span
          aria-hidden="true"
          className="hidden sm:inline-flex items-center gap-2.5 absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 text-base lg:text-lg leading-none text-cyan-300/90 select-none pointer-events-none"
        >
          <span>🎄</span>
          <span>❄️</span>
        </span>

        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[11px] sm:text-[13px] leading-snug font-medium text-zinc-100 tracking-tight">
          <span>
            <span aria-hidden="true">🎁 </span>
            December Exclusive Offer! Give Your Team the Gift of Productivity -{' '}
            <Link
              href="/register"
              className="font-bold text-cyan-300 hover:text-cyan-200 underline underline-offset-4 decoration-cyan-400/75 hover:decoration-cyan-200 transition-colors"
            >
              Start your free trial today!
            </Link>
          </span>
        </div>
      </div>

      {/* =========================================================================

          Sticky Glassmorphic Header Navigation (Strictly Dark Mode)

         ========================================================================= */}

      <header className="hp-header sticky top-0 z-50 bg-[#070914]/70 backdrop-blur-2xl backdrop-saturate-150 px-2.5 min-[380px]:px-4 sm:px-8 py-2.5 sm:py-3 transition-colors">

        <div className="max-w-7xl mx-auto flex items-center justify-between gap-1.5 min-[380px]:gap-2 sm:gap-4">

          {/* Logo & Brand Name */}

          <div className="xl:flex-1 flex items-center shrink-0">
            <Link href="/" className="flex items-center gap-1.5 min-[380px]:gap-2 sm:gap-3 group" {...festiveLogo.hoverProps}>

              <div className={`relative w-7 h-7 min-[380px]:w-9 min-[380px]:h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl overflow-hidden flex items-center justify-center ring-1 ring-white/10 ${festiveLogo.accentClass} bg-white/[0.04] shadow-[0_0_20px_-4px_rgba(34,211,238,0.5)] group-hover:scale-105 transition-all duration-300 shrink-0`}>

                <img

                  src="/images/adsetspro-logo.webp"

                  alt="Adsetspro Flow Logo"

                  className={`w-full h-full object-contain scale-[1.65] transition-all duration-300 ${
                    festiveLogo.isHovered ? 'opacity-0 scale-125 rotate-12' : 'opacity-100'
                  }`}

                />

                {/* 3-icon Festive Hover Cycle: Christmas Tree -> Brown Gingerbread -> Red Santa Cap */}
                <FestiveHoverIcons
                  isHovered={festiveLogo.isHovered}
                  activeIndex={festiveLogo.activeIndex}
                  iconClassName="w-5 h-5 min-[380px]:w-6 min-[380px]:h-6 sm:w-8 sm:h-8"
                />

              </div>

              <div className="flex items-center">

                <span className="font-bold text-[15px] min-[380px]:text-lg sm:text-xl tracking-tight text-white whitespace-nowrap">

                  Adsetspro<span className="text-cyan-400">flow</span>

                </span>

              </div>

            </Link>
          </div>



          {/* Center Navigation Links (Expanded & Centered) */}

          <nav className="hp-nav hidden md:flex items-center justify-center gap-2 lg:gap-5 rounded-full px-3.5 lg:px-5 py-2 text-sm lg:text-[15px] font-semibold text-white shrink-0">

            <Link href="/pricing" className="px-6 lg:px-8 xl:px-9 py-1.5 lg:py-2 rounded-full text-center hover:text-white hover:bg-white/[0.06] transition-all duration-200 whitespace-nowrap">
              Pricing
            </Link>
            <Link href="/blog" className="px-6 lg:px-8 xl:px-9 py-1.5 lg:py-2 rounded-full text-center hover:text-white hover:bg-white/[0.06] transition-all duration-200 whitespace-nowrap">
              Blog
            </Link>
            <Link href="/contact" className="px-6 lg:px-8 xl:px-9 py-1.5 lg:py-2 rounded-full text-center hover:text-white hover:bg-white/[0.06] transition-all duration-200 whitespace-nowrap">
              Contact
            </Link>

          </nav>



          {/* Action Cluster (Landing locked to Dark Mode; theme toggle available inside Workspaces) */}

          <div className="xl:flex-1 flex items-center justify-end gap-1.5 sm:gap-3 shrink-0">

            {currentUser ? (

              <>

                <Link

                  href={dashboardUrl}

                  className="hidden sm:inline-flex px-3.5 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] ring-1 ring-white/10 text-[13px] font-medium text-zinc-200 transition-colors items-center gap-1.5 whitespace-nowrap"

                >

                  <LayoutDashboard className="w-3.5 h-3.5 text-indigo-400" />

                  <span>My Workspace</span>

                </Link>

                <button

                  onClick={handleLogout}

                  className="hidden sm:inline-flex px-2.5 py-2 rounded-xl text-xs font-semibold text-zinc-400 hover:text-zinc-200 transition-colors items-center gap-1 cursor-pointer whitespace-nowrap"

                  title="Sign Out"

                >

                  <LogOut className="w-3.5 h-3.5" />

                  <span>Sign Out</span>

                </button>

              </>

            ) : (

              <Link

                href="/login"

                className="hidden sm:inline-flex px-3.5 py-2 rounded-full text-[13px] font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap"

              >

                Sign In

              </Link>

            )}



            <button

              onClick={() => setIsDemoModalOpen(true)}

              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.03] ring-1 ring-white/10 hover:ring-white/25 hover:bg-white/[0.07] text-[13px] font-medium text-zinc-200 transition-all cursor-pointer whitespace-nowrap"

            >

              <Calendar className="w-3.5 h-3.5 text-sky-300" />

              <span>Book a Demo</span>

            </button>



            <Link

              href="/register"

              className="hp-btn-primary group btn-shine px-2.5 min-[380px]:px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-white text-[10.5px] min-[380px]:text-xs sm:text-[13px] font-semibold transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap"

            >

              <span>Register Now</span>

              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />

            </Link>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              className="md:hidden p-1.5 sm:p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] ring-1 ring-white/10 text-zinc-200 hover:text-white transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

          </div>

        </div>

        {/* Mobile Navigation Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-2.5 pt-2.5 border-t border-white/10 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
            <Link
              href="/pricing"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2 rounded-xl text-sm font-medium text-zinc-200 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/blog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2 rounded-xl text-sm font-medium text-zinc-200 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2 rounded-xl text-sm font-medium text-zinc-200 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsDemoModalOpen(true);
              }}
              className="w-full text-left px-4 py-2 rounded-xl text-sm font-medium text-sky-300 hover:text-sky-200 hover:bg-white/[0.06] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Demo</span>
            </button>
            <div className="sm:hidden pt-1 border-t border-white/10">
              {currentUser ? (
                <>
                  <Link
                    href={dashboardUrl}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-indigo-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>My Workspace</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-zinc-400 hover:text-red-300 hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-xl text-sm font-medium text-zinc-200 hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}

      </header>



      {/* =========================================================================

          HERO SECTION

         ========================================================================= */}

      <section className="relative z-10 pt-10 sm:pt-14 pb-16 sm:pb-20 text-center overflow-hidden w-full">

        {/* Interactive Neural Synapse Particle Network Background */}

        <AiNeuralCanvas particleCount={50} className="opacity-70 dark:opacity-85" />



        <div className="max-w-4xl mx-auto space-y-5 sm:space-y-7 relative z-10 px-4 sm:px-6 lg:px-8">

          {/* Badge */}

          <div className="hp-in hp-badge relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full text-zinc-200 text-[11px] sm:text-xs font-medium overflow-hidden max-w-full text-center" style={{ animationDelay: '0ms' }}>

            <Sparkles className="w-3.5 h-3.5 text-teal-300 shrink-0" />

            <span className="whitespace-normal">Next-Gen Project Management Built for Modern Teams</span>

          </div>



          {/* H1 Tag */}

          <h1 className="hp-in text-[28px] min-[380px]:text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.035em] text-white leading-[1.08] sm:leading-[1.04]" style={{ animationDelay: '90ms' }}>

            Project Management tool{' '}

            <span className="hp-shimmer bg-clip-text text-transparent bg-gradient-to-r from-teal-300 via-sky-400 to-indigo-400">

              built for your startup team

            </span>

          </h1>



          {/* Subtitle */}

          <p className="hp-in text-sm sm:text-xl text-white/75 max-w-2xl mx-auto leading-relaxed font-normal" style={{ animationDelay: '180ms' }}>

            Bring your entire workflow together in one workspace. Manage tasks, collaborate on documents,

            track project timelines, and let AI simplify your work from start to finish.

          </p>



          {/* CTA Buttons */}

          <div className="hp-in flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 sm:pt-3" style={{ animationDelay: '270ms' }}>

            <Link

              href={currentUser ? dashboardUrl : '/register'}

              className="hp-btn-primary group btn-shine w-full sm:w-auto px-5 sm:px-7 py-3 sm:py-3.5 rounded-full text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 cursor-pointer"

            >

              <span>{currentUser ? 'Open Your Workspace' : 'Register Now'}</span>

              <ArrowRight className="w-4 h-4" />

            </Link>



            <button

              type="button"

              onClick={() => setIsDemoModalOpen(true)}

              className="w-full sm:w-auto px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white/[0.04] ring-1 ring-white/15 hover:ring-white/30 hover:bg-white/[0.08] backdrop-blur-md text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 cursor-pointer"

            >

              <Calendar className="w-4 h-4 text-sky-300" />

              <span>Book a Demo</span>

            </button>

          </div>





        </div>



        {/* =====================================================================

            Reference Image: Tool Dashboard (Hero Showcase with ClickUp-style Speed Streaks)

           ===================================================================== */}

        <div className="mt-12 relative group">

          {/* ClickUp-style Laser Speed Streaks & Cosmic Energy Trails (Left & Right Wings) */}

          <ClickUpSpeedStreaks />



          {/* Magnetic Hero Core Wrapper: 3D Orbit Rings, Particle Ribbon Flux, Tilt & Frame */}

          <MagneticHeroCore>

            {/* Browser Window Chrome with Neon Glow Border Pulse */}

            <div className="bg-white/95 dark:bg-zinc-950/95 overflow-hidden">

              {/* Window Header */}

              <div className="px-4 py-3 bg-slate-100/90 dark:bg-zinc-900/90 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />

                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />

                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />

                </div>

                <div className="px-4 py-1 rounded-lg bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-[11px] font-mono text-slate-500 dark:text-zinc-400 flex items-center gap-1.5 shadow-2xs">

                  <ShieldCheck className="w-3 h-3 text-emerald-500" />

                  <span>app.adsetsproflow.com/workspace/dashboard</span>

                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-zinc-500">

                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />

                  <span className="text-[11px] font-medium hidden sm:inline">Live Sync</span>

                </div>

              </div>



              {/* Tool Dashboard Image */}

              <div className="relative aspect-[1600/983] w-full bg-slate-900 overflow-hidden">

                <img

                  src="/images/Adsetspro Flow SaaS Dashboard.webp"

                  alt="Adsetspro Flow SaaS Dashboard"

                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.01]"

                />



                {/* Floating Badge 1: Sprint Progress (GPU float animation) */}

                <div className="hidden min-[1000px]:flex animate-float absolute bottom-4 left-4 sm:bottom-6 sm:left-6 px-3.5 py-2.5 rounded-xl bg-white/95 dark:bg-zinc-900/95 border border-slate-200 dark:border-zinc-700/80 shadow-2xl backdrop-blur-md items-center gap-3">

                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs">

                    82%

                  </div>

                  <div className="text-left">

                    <div className="text-[10px] text-slate-500 dark:text-zinc-400 uppercase font-semibold tracking-wider">

                      Sprint Progress

                    </div>

                    <div className="text-xs font-bold text-slate-900 dark:text-white">

                      Core Launch Ahead of Schedule

                    </div>

                  </div>

                </div>



                {/* Floating Badge 2: AI Optimization (GPU float delayed animation) */}

                <div className="hidden min-[1000px]:flex animate-float-delayed absolute top-4 right-4 sm:top-6 sm:right-6 px-3.5 py-2.5 rounded-xl bg-white/95 dark:bg-zinc-900/95 border border-slate-200 dark:border-zinc-700/80 shadow-2xl backdrop-blur-md items-center gap-2.5">

                  <Sparkles className="w-4 h-4 text-cyan-500 animate-spin" style={{ animationDuration: '4s' }} />

                  <div className="text-left">

                    <div className="text-[10px] text-slate-500 dark:text-zinc-400 uppercase font-semibold tracking-wider">

                      AI Copilot

                    </div>

                    <div className="text-xs font-bold text-slate-900 dark:text-white">

                      Smart Task Breakdown Ready

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </MagneticHeroCore>

        </div>

      </section>



      {/* =========================================================================

          CLICKUP BRAIN STYLE: AI PRODUCTIVITY PARTNER TRILOGY

         ========================================================================= */}

      <ScrollReveal />

      <ClickUpBrainSection />



      {/* =========================================================================

          SECTION 2: Trusted by the best startups (Hidden / Commented Out)

         ========================================================================= */}

      {/* <section className="hp-logos py-16 sm:py-20 relative z-10 overflow-hidden">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">

          <p data-reveal="up" className="flex items-center justify-center gap-3 sm:gap-5 text-[11px] sm:text-xs uppercase font-semibold tracking-[0.22em] text-zinc-300 mb-10 sm:mb-12"><span aria-hidden className="hidden sm:block h-px w-20 bg-gradient-to-r from-transparent via-teal-400/60 to-sky-400" /><span aria-hidden className="hidden sm:block w-1.5 h-1.5 rounded-full bg-teal-300 shadow-[0_0_10px_#2dd4bf]" />

            Trusted by the best startups

            <span aria-hidden className="hidden sm:block w-1.5 h-1.5 rounded-full bg-indigo-300 shadow-[0_0_10px_#818cf8]" /><span aria-hidden className="hidden sm:block h-px w-20 bg-gradient-to-l from-transparent via-indigo-400/60 to-sky-400" /></p>



          Marquee Wrapper with Gradient Edge Masks

          <div data-reveal="up" style={{ ['--rd' as string]: '120ms' }} className="hp-marquee-mask relative w-full overflow-hidden">

            Left Gradient Edge Mask



            Right Gradient Edge Mask





            Seamless Infinite Looping Track

            <div className="animate-marquee flex items-center gap-3 sm:gap-4 py-2">

              {[...startupLogos, ...startupLogos, ...startupLogos, ...startupLogos].map((logo, idx) => {

                const Icon = logo.icon;

                return (

                  <div

                    key={`${logo.name}-${idx}`}

                    className="hp-logo-chip flex items-center justify-center gap-3 py-3 px-5 sm:py-3.5 sm:px-7 rounded-2xl transition-all duration-300 group cursor-default shrink-0 hover:-translate-y-1"

                  >

                    <span className="hp-logo-icon w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"><Icon className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${logo.color}`} /></span>

                    <span className="font-semibold text-sm sm:text-[15px] tracking-tight text-zinc-100 group-hover:text-white transition-colors whitespace-nowrap">

                      {logo.name}

                    </span>

                  </div>

                );

              })}

            </div>

          </div>

        </div>

      </section> */}



      {/* =========================================================================

          SECTION 3: Manage Projects, Scale Your Startup

         ========================================================================= */}

      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">

        <SectionAmbience focus="right" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Text & CTAs */}

          <div data-reveal="left" className="space-y-6">

            <div className="hp-chip inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-zinc-200 text-xs font-medium">

              <TrendingUp className="w-3.5 h-3.5 text-teal-300" />

              <span>Scalable Organization</span>

            </div>



            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08]">

              Manage Projects,{' '}<span className="hp-shimmer bg-clip-text text-transparent bg-gradient-to-r from-teal-300 via-sky-400 to-indigo-400">Scale Your Startup</span>

            </h2>



            <p className="text-base sm:text-lg text-white/75 leading-relaxed">

              Adsetsproflow Simplifies project management with smart planning, organized tasks, real-time

              progress tracking, and AI-powered tools that help your team stay focused and finish work faster.

            </p>



            <div className="space-y-4 pt-2">

              <div data-reveal="up" style={{ ['--rd' as string]: '250ms' }} className="flex items-start gap-3">

                <div className="w-6 h-6 rounded-full bg-teal-400/10 ring-1 ring-teal-400/30 text-teal-300 flex items-center justify-center shrink-0">

                  <Check className="w-3.5 h-3.5 stroke-[3]" />

                </div>

                <div>

                  <span className="text-[15px] font-semibold text-white block">

                    Zero-Latency Department Task Pipelines

                  </span>

                  <span className="text-[13px] text-white/60">

                    Organize work across Development, Design, and Content in isolated workspaces.

                  </span>

                </div>

              </div>



              <div data-reveal="up" style={{ ['--rd' as string]: '360ms' }} className="flex items-start gap-3">

                <div className="w-6 h-6 rounded-full bg-sky-400/10 ring-1 ring-sky-400/30 text-sky-300 flex items-center justify-center shrink-0">

                  <Check className="w-3.5 h-3.5 stroke-[3]" />

                </div>

                <div>

                  <span className="text-[15px] font-semibold text-white block">

                    Real-time Progress &amp; Stopwatch Timers

                  </span>

                  <span className="text-[13px] text-white/60">

                    Track exact minutes per task with visual countdowns and deadline alerts.

                  </span>

                </div>

              </div>



              <div data-reveal="up" style={{ ['--rd' as string]: '470ms' }} className="flex items-start gap-3">

                <div className="w-6 h-6 rounded-full bg-indigo-400/10 ring-1 ring-indigo-400/30 text-indigo-300 flex items-center justify-center shrink-0">

                  <Check className="w-3.5 h-3.5 stroke-[3]" />

                </div>

                <div>

                  <span className="text-[15px] font-semibold text-white block">

                    Role Delegation &amp; Peer Reviews

                  </span>

                  <span className="text-[13px] text-white/60">

                    Seamless sign-offs between Team Leads, Company Admins, and Workers.

                  </span>

                </div>

              </div>

            </div>



            <div className="pt-3">

              <Link

                href="/register"

                className="hp-btn-primary btn-shine inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer"

              >

                <span>Get Started</span>

                <ArrowRight className="w-4 h-4" />

              </Link>

            </div>

          </div>



          {/* Right Visual Card */}

          <div data-reveal="right" style={{ ['--rd' as string]: '150ms' }} className="relative flex items-center justify-center">

            <div className="relative w-full max-w-xl group">

              {/* Ambient backlight glow */}
              <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-r from-teal-500/20 via-sky-500/20 to-indigo-500/20 blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <img
                src="/images/Adsetspro Flow Card.webp"
                alt="Adsetspro Flow Startup Growth Performance Card"
                className="relative w-full h-auto rounded-[28px] shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]"
              />

            </div>

          </div>

        </div>

      </section>



      {/* =========================================================================

          SECTION 4: Plan Smarter. Get Work Done Faster.

         ========================================================================= */}

      <PlanSmarterShowcase />



      {/* =========================================================================

          SECTION 5: AI-Powered features to Drive Your Startup’s Growth

         ========================================================================= */}

      <section id="ai-features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 overflow-hidden">

        {/* Background Synaptic Particle Net */}

        <AiNeuralCanvas particleCount={30} className="opacity-35 dark:opacity-50" />



        <div data-reveal="up" className="text-center max-w-3xl mx-auto space-y-4 mb-14 relative z-10">

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/25 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">

            <Cpu className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />

            <span>Built-in Intelligence</span>

          </div>



          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">

            AI-Powered features to Drive Your Startup’s Growth

          </h2>



          <p className="text-base sm:text-lg text-slate-600 dark:text-white/75">

            Plan smarter, collaborate better, and achieve more with AI-powered productivity.

          </p>

        </div>



        {/* Interactive Split Feature Showcase (Click on Left -> Display on Right) */}

        <div data-reveal="zoom" style={{ ['--rd' as string]: '120ms' }}>
          <AiInteractiveFeaturesShowcase />
        </div>

      </section>



      {/* FAQ + final CTA + footer */}

      <LandingClosing faqs={faqs} onBookDemo={() => setIsDemoModalOpen(true)} />



      {/* =========================================================================
          INTERACTIVE 'BOOK A DEMO' & INSTANT 1-CLICK DEMO MODAL (WITH LEAD CAPTURE)
         ========================================================================= */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />


      {/* =========================================================================

          FLOATING TOP-TO-GO (SCROLL PROGRESS CIRCLE + BACK TO TOP) BUTTON

         ========================================================================= */}

      <div

        className={`fixed bottom-[4.75rem] right-4 sm:bottom-[5.75rem] sm:right-6 z-40 transition-all duration-300 transform ${showScrollTop

          ? 'opacity-100 translate-y-0 pointer-events-auto'

          : 'opacity-0 translate-y-6 pointer-events-none'

          }`}

      >

        <button

          type="button"

          onClick={scrollToTop}

          title={`Scroll to top (${Math.round(scrollProgress * 100)}% scrolled)`}

          aria-label="Scroll back to top"

          className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 dark:bg-zinc-900/95 border border-slate-200/90 dark:border-zinc-800 shadow-2xl backdrop-blur-md text-slate-700 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-400 dark:hover:border-indigo-500/80 hover:shadow-indigo-500/25 transition-all duration-200 transform hover:scale-110 active:scale-95 cursor-pointer group flex items-center justify-center"

        >

          {/* Animated Circular SVG Progress Bar */}

          <svg

            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none p-0.5"

            viewBox="0 0 48 48"

          >

            {/* Background Track Ring */}

            <circle

              cx="24"

              cy="24"

              r="20"

              className="stroke-slate-200 dark:stroke-zinc-800/80 fill-none"

              strokeWidth="2.5"

            />

            {/* Animated Dynamic Progress Ring */}

            <circle

              cx="24"

              cy="24"

              r="20"

              className="stroke-indigo-600 dark:stroke-indigo-400 fill-none transition-[stroke-dashoffset] duration-150 ease-out"

              strokeWidth="2.5"

              strokeDasharray={125.66}

              strokeDashoffset={125.66 - scrollProgress * 125.66}

              strokeLinecap="round"

            />

          </svg>



          {/* Center Arrow Icon */}

          <ArrowUp className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5 relative z-10" />

        </button>

      </div>

    </div>

  );

}

