
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  Phone,
  Building2,
  User,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  Check,
  Zap,
  Headphones,
  CreditCard,
  Gift,
} from 'lucide-react';
import PublicSubpageHeader from '@/components/common/PublicSubpageHeader';
import SocialMediaLinks from '@/components/common/SocialMediaLinks';

export default function PricingPageClient() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const freePlanLabel = 'FREE (₹0 - Up to 3 Users)';
  const premiumPlanLabel =
    billingCycle === 'yearly'
      ? 'PREMIUM (₹3,240/year/user - 10% OFF)'
      : 'PREMIUM (₹300/month/user)';

  const [selectedPlan, setSelectedPlan] = useState<string>('PREMIUM (₹300/month/user)');
  const [teamSize, setTeamSize] = useState<string>('6 - 25 members');

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleBillingToggle = (cycle: 'monthly' | 'yearly') => {
    setBillingCycle(cycle);
    setSelectedPlan((prev) => {
      if (prev.includes('PREMIUM')) {
        return cycle === 'yearly'
          ? 'PREMIUM (₹3,240/year/user - 10% OFF)'
          : 'PREMIUM (₹300/month/user)';
      }
      return prev;
    });
  };

  const selectPlanAndScroll = (plan: string) => {
    setSelectedPlan(plan);
    const formElement = document.getElementById('pricing-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // 1. Validate Full Name
    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMessage('Please enter your full name (at least 2 characters).');
      return;
    }

    // 2. Validate Work Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setErrorMessage('Please enter a valid work email address (e.g. name@company.com).');
      return;
    }

    // 3. Strict 10-Digit Phone Validation (No +91, Indian 10 digits starting with 6-9)
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length !== 10) {
      setErrorMessage('Please enter a valid 10-digit phone number.');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
      setErrorMessage('Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.');
      return;
    }

    if (
      /^(\d)\1+$/.test(digitsOnly) ||
      '0123456789012345'.includes(digitsOnly) ||
      '9876543210987654'.includes(digitsOnly)
    ) {
      setErrorMessage('Please enter a genuine, active 10-digit phone number.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/pricing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: digitsOnly,
          companyName: companyName.trim() || null,
          planName: selectedPlan,
          teamSize,
          message: message.trim() || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || 'Failed to submit quote request. Please try again.');
        setIsSubmitting(false);
        return;
      }

      setIsSuccess(true);
      setIsSubmitting(false);
    } catch {
      setErrorMessage('Network error while submitting. Please check your connection and try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070913] text-white flex flex-col selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute top-1/3 -right-40 w-96 h-96 bg-indigo-500/15 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-[140px]" />

      {/* Top Header */}
      <PublicSubpageHeader backHref="/" backLabel="Back to Home" activePage="pricing" />

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-16">
        {/* Plans & Pricing Section Header (From Reference) */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-pink-400 font-bold block mb-2">
            PLANS &amp; PRICING
          </span>
          <h1 className="text-2xl min-[380px]:text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Simple pricing for growing teams
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Select a plan below to get started immediately, or submit your requirements for tailored enterprise setups.
          </p>
        </div>

        {/* Monthly / Yearly Billing Toggle */}
        <div className="flex items-center justify-center mb-8 sm:mb-10">
          <div className="inline-flex items-center p-1 rounded-full bg-[#0b0f19] border border-zinc-800 shadow-lg">
            <button
              type="button"
              onClick={() => handleBillingToggle('monthly')}
              className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white shadow-md shadow-pink-500/30'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => handleBillingToggle('yearly')}
              className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold inline-flex items-center gap-1.5 sm:gap-2 transition-all cursor-pointer ${
                billingCycle === 'yearly'
                  ? 'bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white shadow-md shadow-pink-500/30'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>Yearly</span>
              <span className="px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Save 10%
              </span>
            </button>
          </div>
        </div>

        {/* 2 Pricing Cards Grid (Exact Reference Image Match) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto mb-12 sm:mb-14 items-stretch">
          {/* FREE Plan Card */}
          <div
            onClick={() => selectPlanAndScroll(freePlanLabel)}
            className={`relative rounded-3xl p-5 sm:p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer ${selectedPlan === freePlanLabel
                ? 'bg-[#0f1424] border-2 border-pink-500 shadow-[0_0_40px_-5px_rgba(236,72,153,0.45)] ring-2 ring-pink-500/40 scale-[1.01]'
                : 'bg-[#0b0f19]/90 border border-zinc-800/80 hover:border-zinc-700 hover:bg-[#0c101c] shadow-xl'
              }`}
          >
            {selectedPlan === freePlanLabel && (
              <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pink-500/20 border border-pink-500 text-pink-300 text-[11px] font-bold">
                <Check className="w-3 h-3 text-pink-400" /> Selected
              </div>
            )}

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block mb-3">
                FREE
              </span>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl sm:text-5xl font-extrabold text-white">₹0</span>
              </div>
              <span className="text-xs text-zinc-500 block mb-6">Up to 3 users</span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectPlanAndScroll(freePlanLabel);
                }}
                className={`w-full py-2.5 px-4 rounded-xl border font-bold text-xs transition-all cursor-pointer shadow-sm mb-8 ${selectedPlan === freePlanLabel
                    ? 'bg-pink-500 border-pink-500 text-white shadow-pink-500/30'
                    : 'border-pink-500/40 text-pink-300 hover:bg-pink-500/10 hover:border-pink-500'
                  }`}
              >
                {selectedPlan === freePlanLabel ? '✓ Selected Plan' : 'Start Free Trial'}
              </button>

              <div className="space-y-3">
                <span className="text-xs font-semibold text-zinc-400 block mb-1">Features</span>
                {[
                  '7 Days free Trial',
                  '2 Projects',
                  'AI Assistant',
                  'Team Chat',
                  'Work Analysis',
                ].map((feat, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-zinc-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PREMIUM Plan Card (Recommended) */}
          <div
            onClick={() => selectPlanAndScroll(premiumPlanLabel)}
            className={`relative rounded-3xl p-5 pt-7 sm:p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer relative group ${selectedPlan === premiumPlanLabel
                ? 'bg-[#0f1424] border-2 border-pink-500 shadow-[0_0_50px_-5px_rgba(236,72,153,0.55)] ring-2 ring-pink-500/40 scale-[1.01]'
                : 'bg-[#0b0f19]/95 border-2 border-pink-500/70 hover:border-pink-400 hover:bg-[#0c101c] shadow-[0_0_30px_-10px_rgba(236,72,153,0.25)]'
              }`}
          >
            {/* RECOMMENDED Pill */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-[10px] font-bold text-white uppercase tracking-wider shadow-md">
              RECOMMENDED
            </div>

            {selectedPlan === premiumPlanLabel && (
              <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pink-500/20 border border-pink-500 text-pink-300 text-[11px] font-bold">
                <Check className="w-3 h-3 text-pink-400" /> Selected
              </div>
            )}

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-pink-400 block mb-3">
                PREMIUM
              </span>
              <div className="flex flex-wrap items-baseline gap-2 mb-1">
                <span className="text-4xl sm:text-5xl font-extrabold text-white">
                  {billingCycle === 'yearly' ? '₹3,240' : '₹300'}
                </span>
                <span className="text-xs text-zinc-400">
                  {billingCycle === 'yearly' ? '/year/user' : '/month/user'}
                </span>
                {billingCycle === 'yearly' && (
                  <span className="text-xs text-zinc-500 line-through">₹3,600</span>
                )}
              </div>
              <span className="text-xs text-zinc-400 block mb-6">
                {billingCycle === 'yearly'
                  ? '₹270 /month/user • Save 10% (₹360 off)'
                  : 'Per user • Full platform access'}
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectPlanAndScroll(premiumPlanLabel);
                }}
                className={`w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-400 hover:to-indigo-500 text-white font-bold text-xs transition-all shadow-lg shadow-pink-500/30 cursor-pointer ${
                  billingCycle === 'yearly' ? 'mb-5' : 'mb-8'
                }`}
              >
                {selectedPlan === premiumPlanLabel
                  ? '✓ Selected Plan'
                  : billingCycle === 'yearly'
                    ? 'Get Started — ₹3,240 /yr/user'
                    : 'Get Started — ₹300 /mo/user'}
              </button>

              {billingCycle === 'yearly' && (
                <div className="pr-offer-box relative mb-6 overflow-hidden rounded-xl border border-pink-400/50 bg-gradient-to-r from-pink-500/15 via-purple-500/15 to-cyan-500/15 px-3.5 py-3 flex items-center justify-between gap-3 shadow-[0_0_24px_-4px_rgba(236,72,153,0.45)]">
                  <div
                    aria-hidden="true"
                    className="pr-offer-shine pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  />
                  <div className="relative z-10 text-xs leading-relaxed text-zinc-100">
                    <span className="font-extrabold text-pink-300">December Offer:</span>{' '}
                    Get 1 Month of Free Adsetspro AI Marketing Tool Access
                  </div>
                  <div className="pr-gift-icon relative z-10 w-9 h-9 rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-pink-500/40 ring-1 ring-white/30">
                    <Gift className="w-5 h-5" />
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <span className="text-xs font-semibold text-zinc-400 block mb-1">Features</span>
                {[
                  'Unlimited projects',
                  'AI Assistance',
                  'AI Smart Task Breakdown',
                  'AI Smart Analysis',
                  'Team Chat',
                  'Recurring Tasks and Task Reminders',
                  'Web Tabs',
                ].map((feat, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-zinc-200">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Form Anchor & Header */}
        <div id="pricing-form-section" className="text-center max-w-2xl mx-auto mb-8 pt-4 border-t border-white/[0.08]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold mb-3">
            <CreditCard className="w-3.5 h-3.5 text-cyan-400" />
            <span>Selected Plan Activation &amp; Custom Quote</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Confirm Your Plan &amp; Mobile Number
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400">
            Selected: <strong className="text-pink-400 font-semibold">{selectedPlan}</strong>. Enter your details below for instant setup or custom enterprise quotes.
          </p>
        </div>

        {/* Form Container */}
        <div className="relative rounded-3xl bg-zinc-950/80 border border-zinc-800 p-5 sm:p-10 shadow-2xl backdrop-blur-md">
          {isSuccess ? (
            <div className="p-8 sm:p-12 text-center rounded-2xl bg-zinc-900/80 border border-emerald-500/30">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Pricing Request Submitted Successfully!</h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
                We have received your request for the <strong className="text-indigo-400">{selectedPlan}</strong>. Our enterprise team will reach out directly at your verified 10-digit number.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsSuccess(false);
                    setFullName('');
                    setEmail('');
                    setPhone('');
                    setCompanyName('');
                    setMessage('');
                  }}
                  className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  Submit Another Request
                </button>
                <Link
                  href="/"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition-colors shadow-md"
                >
                  Return to Homepage
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold">{errorMessage}</p>
                    <p className="text-[11px] text-red-400">
                      Please ensure your phone number is exactly 10 digits without +91 or special characters.
                    </p>
                  </div>
                </div>
              )}

              {/* Target Plan Selector */}
              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2.5">
                  Plan of Interest:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: freePlanLabel, desc: 'Up to 3 members • 7 Days Trial' },
                    {
                      id: premiumPlanLabel,
                      desc:
                        billingCycle === 'yearly'
                          ? 'Unlimited projects • Save 10% yearly'
                          : 'Unlimited projects & AI features',
                    },
                    { id: 'Enterprise Scale', desc: 'Unlimited seats & Custom workflows' },
                  ].map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setSelectedPlan(plan.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${selectedPlan === plan.id
                          ? 'bg-gradient-to-r from-pink-500/20 to-purple-600/20 border-pink-500 text-white shadow-md shadow-pink-500/20 ring-1 ring-pink-500/50'
                          : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{plan.id}</span>
                        {selectedPlan === plan.id && <Check className="w-4 h-4 text-pink-400" />}
                      </div>
                      <span className="text-[11px] text-zinc-500 block mt-0.5">{plan.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Team Size Selector */}
              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2.5">
                  Team / Workspace Size:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {['1 - 5 members', '6 - 25 members', '26 - 100 members', '100+ Enterprise'].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setTeamSize(size)}
                      className={`p-2.5 rounded-xl border text-xs font-semibold transition-all text-center cursor-pointer ${teamSize === size
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-sm'
                          : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Work Email */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Work Email <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Phone Number (Strict 10 Digits Only) */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center justify-between">
                    <span>
                      Phone Number <span className="text-red-400">*</span>
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">10 digits only</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={phone}
                      onChange={(e) => {
                        const sanitized = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setPhone(sanitized);
                      }}
                      placeholder="Enter your phone number (10 digits)"
                      className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors font-mono tracking-wider"
                    />
                  </div>
                  <p className="mt-1 text-[10px] text-zinc-500">
                    Indian 10-digit mobile number starting with 6-9. Do not enter +91.
                  </p>
                </div>

                {/* Company Name */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Company / Organization Name
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Enter your company name"
                      className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Specific Requirements / Message */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Specific Requirements or Team Workflows (Optional)
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your team size, integrations needed, migration from other tools, or specific feature requirements..."
                  className="w-full p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl font-bold text-xs bg-gradient-to-r from-indigo-500 via-indigo-600 to-cyan-500 hover:opacity-95 text-white transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Form...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{`Submit Form — ${selectedPlan}`}</span>
                    </>
                  )}
                </button>
                <p className="mt-2.5 text-center text-[11px] text-zinc-500">
                  🔒 Your contact information is never shared. Verified and stored securely in Super Admin Platform Registry.
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Guarantees Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
          <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
            <ShieldCheck className="w-5 h-5 text-indigo-400 mx-auto mb-1.5" />
            <h4 className="text-xs font-bold text-white">14-Day Money-Back Guarantee</h4>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Risk-free trial with full access to enterprise features.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
            <Zap className="w-5 h-5 text-cyan-400 mx-auto mb-1.5" />
            <h4 className="text-xs font-bold text-white">Instant Provisioning</h4>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Workspaces and team member invites active in seconds.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
            <Headphones className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" />
            <h4 className="text-xs font-bold text-white">Direct WhatsApp VIP Support</h4>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Real engineers available directly via phone &amp; WhatsApp.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#070913] py-8 text-center text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 sm:pr-20">
          <span>© 2027 Adsetspro Flow Inc. All rights reserved.</span>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link href="/" className="hover:text-zinc-300 transition-colors">
              Home
            </Link>
            <Link href="/contact" className="hover:text-zinc-300 transition-colors">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-zinc-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-zinc-300 transition-colors">
              Terms of Service
            </Link>
            <SocialMediaLinks size="sm" />
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .pr-offer-box {
          animation: prOfferGlow 3.2s ease-in-out infinite alternate;
        }
        .pr-offer-shine {
          animation: prOfferSweep 3.4s ease-in-out infinite;
        }
        .pr-gift-icon {
          animation: prGiftPulse 2.4s ease-in-out infinite;
        }
        @keyframes prOfferGlow {
          0% {
            border-color: rgba(244, 114, 182, 0.4);
            box-shadow: 0 0 18px -4px rgba(236, 72, 153, 0.35);
          }
          100% {
            border-color: rgba(34, 211, 238, 0.6);
            box-shadow: 0 0 28px -2px rgba(236, 72, 153, 0.55), 0 0 16px -4px rgba(34, 211, 238, 0.35);
          }
        }
        @keyframes prOfferSweep {
          0% {
            transform: translateX(-160%) skewX(-12deg);
            opacity: 0;
          }
          25%, 70% {
            opacity: 1;
          }
          100% {
            transform: translateX(320%) skewX(-12deg);
            opacity: 0;
          }
        }
        @keyframes prGiftPulse {
          0%, 100% {
            transform: scale(1) rotate(0deg);
          }
          50% {
            transform: scale(1.08) rotate(-4deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .pr-offer-box,
          .pr-offer-shine,
          .pr-gift-icon {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
