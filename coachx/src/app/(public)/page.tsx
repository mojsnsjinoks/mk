'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Zap,
  ArrowRight,
  ShieldCheck,
  Users,
  Dumbbell,
  Apple,
  Sparkles,
  CreditCard,
  BarChart3,
  CheckCircle2,
  Star,
  ChevronLeft,
  ChevronRight,
  Play,
  TrendingUp,
  Activity,
  Award,
  Layers,
  Clock,
  Check,
  Building2,
  Bot
} from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';

// Mock Testimonials
const TESTIMONIALS = [
  {
    id: 1,
    name: 'Alex Rivera',
    role: 'Strength & Performance Coach',
    business: 'Apex Performance',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    content:
      'CoachX completely revolutionized how I manage my 40+ clients. Program building takes me 5 minutes instead of hours, and automated invoicing doubled my collection rate!',
    rating: 5,
    growth: '+140% Client Load',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Nutrition & Holistic Fitness Lead',
    business: 'Mind & Muscle Lab',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    content:
      'The AI assistant and custom nutrition plan templates saved me 15 hours a week. My clients love the mobile portal experience and real-time check-in logs.',
    rating: 5,
    growth: '15h Saved / Week',
  },
  {
    id: 3,
    name: 'Marcus Vance',
    role: 'CrossFit L2 & Endurance Trainer',
    business: 'Vance Hybrid Fitness',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    content:
      'Switching from scattered Google Sheets and Stripe payment links to CoachX was the single best business decision I made this year. Total game changer.',
    rating: 5,
    growth: '$12k/mo MRR Growth',
  },
];

const FEATURES = [
  {
    icon: Users,
    title: 'Client Management CRM',
    description: 'Centralized roster with detailed bio-data, goals, medical history, check-in logs, and activity streams.',
    badge: 'Core CRM',
    color: 'from-violet-500/20 to-indigo-500/10',
    borderColor: 'border-violet-500/30',
  },
  {
    icon: Dumbbell,
    title: 'Smart Program Builder',
    description: 'Drag-and-drop exercise library with video demonstrations, progressive overload formulas, and custom templates.',
    badge: 'Workout Builder',
    color: 'from-indigo-500/20 to-blue-500/10',
    borderColor: 'border-indigo-500/30',
  },
  {
    icon: Apple,
    title: 'Macro & Nutrition Plans',
    description: 'Custom macro target calculators, meal prep templates, ingredient databases, and compliance reporting.',
    badge: 'Nutrition',
    color: 'from-emerald-500/20 to-teal-500/10',
    borderColor: 'border-emerald-500/30',
  },
  {
    icon: Sparkles,
    title: 'AI Coach Copilot',
    description: 'Generate customized workout blocks, analyze client check-in notes, and tweak programs in seconds using AI.',
    badge: 'Next-Gen AI',
    color: 'from-amber-500/20 to-orange-500/10',
    borderColor: 'border-amber-500/30',
  },
  {
    icon: CreditCard,
    title: 'Automated Billing & Invoices',
    description: 'Recurring monthly subscriptions, single-click invoices, payment status tracking, and direct payout sync.',
    badge: 'Monetization',
    color: 'from-purple-500/20 to-violet-500/10',
    borderColor: 'border-purple-500/30',
  },
  {
    icon: BarChart3,
    title: 'Business Analytics & Growth',
    description: 'Track Monthly Recurring Revenue (MRR), client retention rates, program completion stats, and active leads.',
    badge: 'Analytics',
    color: 'from-rose-500/20 to-pink-500/10',
    borderColor: 'border-rose-500/30',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Set Up Your Profile & Brand',
    description: 'Create your professional coach hub with custom branding, specialties, and onboarding questionnaire.',
    icon: Building2,
  },
  {
    step: '02',
    title: 'Build Programs & Nutrition Templates',
    description: 'Design re-usable workout routines and custom meal templates or generate them with our AI Assistant.',
    icon: Layers,
  },
  {
    step: '03',
    title: 'Invite Clients & Automate Billing',
    description: 'Send direct client invites, assign personalized plans, and automate monthly recurring subscriptions.',
    icon: Users,
  },
  {
    step: '04',
    title: 'Track Check-ins & Scale Revenue',
    description: 'Monitor client compliance, chat in real-time, adjust programs, and watch your business scale effortlessly.',
    icon: TrendingUp,
  },
];

export default function LandingPage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-violet-600/20 via-indigo-600/10 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-emerald-500/10 blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-2/3 right-0 w-96 h-96 bg-violet-600/10 blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-violet-500/30 text-xs font-semibold text-violet-300 shadow-lg shadow-violet-500/10 animate-fade-in">
              <Zap className="w-4 h-4 text-violet-400" />
              <span>Next-Gen Operating System for Fitness Professionals</span>
            </div>

            {/* Main Hero Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-[family-name:var(--font-outfit)] tracking-tight leading-[1.1]">
              Scale Your Coaching Business <br />
              <span className="gradient-text">Without the Headaches</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-slate-400 font-normal leading-relaxed max-w-2xl mx-auto">
              The all-in-one platform to program workouts, deliver custom nutrition, manage client check-ins, and automate recurring payments — backed by AI.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/signup" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-violet-600/25 hover:shadow-violet-600/40">
                  <span>Start Free 14-Day Trial</span>
                  <ArrowRight className="w-5 h-5 ml-1" />
                </Button>
              </Link>
              <Link href="/login" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  <Play className="w-4 h-4 mr-2 text-violet-400 fill-violet-400" />
                  <span>Explore Demo Account</span>
                </Button>
              </Link>
            </div>

            {/* Guarantee / trust signals */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 pt-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Cancel anytime in 1 click</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>4.9/5 rated by 10,000+ coaches</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Mockup Preview */}
          <div className="mt-16 relative max-w-5xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl opacity-30 blur-2xl group-hover:opacity-100 transition duration-1000" />
            <div className="relative glass border border-slate-700/50 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl overflow-hidden">
              {/* Glass header controls */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-500">coachx.app/dashboard</span>
                </div>
                <Badge variant="emerald">LIVE DEMO PREVIEW</Badge>
              </div>

              {/* Grid content inside mockup */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Card 1 */}
                <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Monthly Revenue</span>
                    <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                      <TrendingUp className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">$14,850</h3>
                    <p className="text-xs text-emerald-400 mt-0.5">+24.5% vs last month</p>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-violet-500 to-emerald-400 w-[78%]" />
                  </div>
                </div>

                {/* Card 2 */}
                <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Active Roster</span>
                    <span className="p-1.5 rounded-lg bg-violet-500/10 text-violet-400">
                      <Users className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">48 Clients</h3>
                    <p className="text-xs text-violet-400 mt-0.5">96% check-in compliance</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>12 pending check-ins today</span>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">AI Workout Copilot</span>
                    <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
                      <Sparkles className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-amber-300 font-mono">"Generate 4-day hypertrophy program for client with shoulder impingement"</p>
                    <div className="px-2.5 py-1 rounded bg-amber-500/10 text-[11px] text-amber-400 font-semibold inline-block">
                      Generated in 1.4s
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-12 border-y border-slate-800/60 bg-slate-900/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <p className="text-3xl sm:text-5xl font-black font-[family-name:var(--font-outfit)] gradient-text">
                10,000+
              </p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">Active Fitness Coaches</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-5xl font-black font-[family-name:var(--font-outfit)] text-emerald-400">
                2.5M+
              </p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">Workouts Completed</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-5xl font-black font-[family-name:var(--font-outfit)] text-indigo-400">
                $45M+
              </p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">Coach Revenue Processed</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-5xl font-black font-[family-name:var(--font-outfit)] text-amber-400">
                99.9%
              </p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">System Uptime SLA</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <Badge variant="violet">POWERFUL SUITE</Badge>
            <h2 className="text-3xl sm:text-5xl font-bold font-[family-name:var(--font-outfit)]">
              Everything You Need to Run & Grow
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              Engineered specifically for personal trainers, online coaches, and hybrid fitness studios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  variant="glass"
                  className={`relative p-8 border ${feature.borderColor} bg-gradient-to-br ${feature.color} hover:border-violet-500/50 transition-all duration-300 group`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-900/80 border border-slate-700/60 flex items-center justify-center text-violet-400 group-hover:scale-110 group-hover:text-white group-hover:bg-violet-600 transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-900/60 border border-slate-700 text-slate-300">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 font-[family-name:var(--font-outfit)]">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link href="/features">
              <Button variant="secondary" size="md">
                <span>View Full Feature Specifications</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Visual Flow */}
      <section className="py-24 bg-slate-900/40 border-y border-slate-800/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <Badge variant="emerald">STREAMLINED WORKFLOW</Badge>
            <h2 className="text-3xl sm:text-5xl font-bold font-[family-name:var(--font-outfit)]">
              How CoachX Works in 4 Simple Steps
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              From signing up to scaling your client roster — onboarding takes under 10 minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {STEPS.map((stepItem, idx) => {
              const StepIcon = stepItem.icon;
              return (
                <div key={idx} className="relative group">
                  <Card variant="outline" className="h-full p-6 relative overflow-hidden group-hover:border-violet-500/40 transition-all">
                    <div className="text-4xl font-black text-slate-800 font-mono mb-4 group-hover:text-violet-500/40 transition-colors">
                      {stepItem.step}
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-violet-600/10 border border-violet-500/20 text-violet-400 flex items-center justify-center mb-4">
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 font-[family-name:var(--font-outfit)]">
                      {stepItem.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {stepItem.description}
                    </p>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <Badge variant="amber">COACH SUCCESS</Badge>
            <h2 className="text-3xl sm:text-5xl font-bold font-[family-name:var(--font-outfit)]">
              Trusted By Top Fitness Professionals
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              See how real coaches transformed their routines and multiplied their revenue with CoachX.
            </p>
          </div>

          {/* Testimonial Active Display */}
          <div className="max-w-4xl mx-auto">
            <Card variant="glass" className="p-8 sm:p-12 relative overflow-hidden border-violet-500/30">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-2 border-violet-500/40 shrink-0 shadow-xl shadow-violet-500/20">
                  <img
                    src={TESTIMONIALS[activeTestimonial].avatar}
                    alt={TESTIMONIALS[activeTestimonial].name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4 text-center md:text-left flex-1">
                  <div className="flex justify-center md:justify-start gap-1">
                    {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  <blockquote className="text-lg sm:text-xl font-medium text-slate-200 leading-relaxed italic">
                    "{TESTIMONIALS[activeTestimonial].content}"
                  </blockquote>

                  <div>
                    <h4 className="text-lg font-bold text-white font-[family-name:var(--font-outfit)]">
                      {TESTIMONIALS[activeTestimonial].name}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {TESTIMONIALS[activeTestimonial].role} • <span className="text-violet-400 font-medium">{TESTIMONIALS[activeTestimonial].business}</span>
                    </p>
                  </div>

                  <Badge variant="emerald" className="mt-2">
                    {TESTIMONIALS[activeTestimonial].growth}
                  </Badge>
                </div>
              </div>

              {/* Navigation controls */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-800">
                <div className="flex gap-2">
                  {TESTIMONIALS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTestimonial(idx)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        activeTestimonial === idx ? 'bg-violet-500 w-8' : 'bg-slate-700 hover:bg-slate-500'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-violet-500 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-violet-500 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Preview Cards Section */}
      <section className="py-24 bg-slate-900/30 border-t border-slate-800/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <Badge variant="violet">TRANSPARENT PRICING</Badge>
            <h2 className="text-3xl sm:text-5xl font-bold font-[family-name:var(--font-outfit)]">
              Simple Plans For Every Stage
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              Start with a 14-day free trial. Upgrade or downgrade at any time.
            </p>

            {/* Monthly / Yearly Toggle */}
            <div className="flex items-center justify-center gap-4 pt-4">
              <span className={`text-xs font-semibold ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-400'}`}>
                Monthly Billing
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                className="w-14 h-8 rounded-full bg-slate-800 border border-slate-700 p-1 relative transition-colors focus:outline-none"
              >
                <div
                  className={`w-6 h-6 rounded-full bg-violet-600 transition-transform ${
                    billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
              <div className="flex items-center gap-1.5">
                <span className={`text-xs font-semibold ${billingCycle === 'yearly' ? 'text-white' : 'text-slate-400'}`}>
                  Annual Billing
                </span>
                <Badge variant="emerald">Save 20%</Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <Card variant="outline" className="p-8 space-y-6 flex flex-col justify-between hover:border-slate-700">
              <div className="space-y-4">
                <Badge variant="slate">STARTER</Badge>
                <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-outfit)]">Starter</h3>
                <p className="text-xs text-slate-400">Ideal for new coaches establishing their roster.</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">
                    ${billingCycle === 'monthly' ? '29' : '23'}
                  </span>
                  <span className="text-xs text-slate-400">/ month</span>
                </div>
                <ul className="space-y-3 pt-4 border-t border-slate-800 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Up to 10 Active Clients</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Workout Program Builder</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Basic Analytics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Email Support</span>
                  </li>
                </ul>
              </div>
              <Link href="/signup?plan=starter">
                <Button variant="secondary" className="w-full">
                  Start Free Trial
                </Button>
              </Link>
            </Card>

            {/* Professional Plan (Popular) */}
            <Card variant="glass" className="p-8 space-y-6 flex flex-col justify-between border-violet-500/50 relative shadow-2xl shadow-violet-500/10">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge variant="violet" className="shadow-lg shadow-violet-500/40">
                  MOST POPULAR
                </Badge>
              </div>
              <div className="space-y-4 pt-2">
                <Badge variant="violet">PROFESSIONAL</Badge>
                <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-outfit)]">Professional</h3>
                <p className="text-xs text-slate-400">For growing coaching practices scaling operations.</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">
                    ${billingCycle === 'monthly' ? '79' : '63'}
                  </span>
                  <span className="text-xs text-slate-400">/ month</span>
                </div>
                <ul className="space-y-3 pt-4 border-t border-slate-800 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Up to 50 Active Clients</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Unlimited Programs & Nutrition Plans</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400" />
                    <span>AI Coach Assistant</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Automated Billing & Invoices</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Custom Branding & Portal</span>
                  </li>
                </ul>
              </div>
              <Link href="/signup?plan=professional">
                <Button className="w-full">
                  Start Free Trial
                </Button>
              </Link>
            </Card>

            {/* Enterprise Plan */}
            <Card variant="outline" className="p-8 space-y-6 flex flex-col justify-between hover:border-slate-700">
              <div className="space-y-4">
                <Badge variant="amber">ENTERPRISE</Badge>
                <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-outfit)]">Enterprise</h3>
                <p className="text-xs text-slate-400">For established fitness agencies and multi-coach teams.</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">
                    ${billingCycle === 'monthly' ? '149' : '119'}
                  </span>
                  <span className="text-xs text-slate-400">/ month</span>
                </div>
                <ul className="space-y-3 pt-4 border-t border-slate-800 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Unlimited Clients</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>White-label Custom Domain</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>AI Coach Pro + API Access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>24/7 Priority Support</span>
                  </li>
                </ul>
              </div>
              <Link href="/pricing">
                <Button variant="secondary" className="w-full">
                  View Full Comparison
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative glass border border-violet-500/40 rounded-3xl p-8 sm:p-16 text-center overflow-hidden shadow-2xl shadow-violet-500/20">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 via-indigo-600/10 to-emerald-500/10 pointer-events-none" />

            <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-violet-600 flex items-center justify-center mx-auto shadow-lg shadow-violet-600/40">
                <Zap className="w-8 h-8 text-white" />
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold font-[family-name:var(--font-outfit)] tracking-tight">
                Ready to 10x Your Coaching Business?
              </h2>

              <p className="text-slate-300 text-sm sm:text-base">
                Join over 10,000 fitness professionals using CoachX to automate their daily routines, deliver exceptional client results, and grow recurring revenue.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link href="/signup" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-violet-600/30">
                    <span>Create Your Free Account</span>
                    <ArrowRight className="w-5 h-5 ml-1" />
                  </Button>
                </Link>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    <span>Talk to Sales / Schedule Demo</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
