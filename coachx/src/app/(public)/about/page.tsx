import React from 'react';
import Link from 'next/link';
import {
  Zap,
  Target,
  Heart,
  Award,
  Users,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Globe,
  ArrowRight,
  Briefcase
} from 'lucide-react';
import { Card, Badge, Button, Avatar } from '@/components/ui';

const VALUES = [
  {
    icon: Target,
    title: 'Coach-Centric Innovation',
    description: 'We build tools designed by coaches for coaches. Every feature aims to solve real daily workflow bottlenecks.',
    color: 'from-violet-500/20 to-indigo-500/10',
    borderColor: 'border-violet-500/30',
  },
  {
    icon: Heart,
    title: 'Client Results & Empowerment',
    description: 'We believe fitness transforms lives. By giving coaches super-powers, we help end-clients reach their peak potential.',
    color: 'from-emerald-500/20 to-teal-500/10',
    borderColor: 'border-emerald-500/30',
  },
  {
    icon: Award,
    title: 'Uncompromising Quality',
    description: 'From software speed and sub-second loading to pixel-perfect design, we hold ourselves to elite performance standards.',
    color: 'from-amber-500/20 to-orange-500/10',
    borderColor: 'border-amber-500/30',
  },
  {
    icon: Sparkles,
    title: 'Ethical & Helpful AI',
    description: 'Our AI tools enhance human coaching empathy and expertise, never replacing the vital personal relationship.',
    color: 'from-rose-500/20 to-purple-500/10',
    borderColor: 'border-rose-500/30',
  },
];

const TEAM = [
  {
    name: 'Alex Rivera',
    role: 'Co-Founder & CEO',
    bio: 'Former Strength & Performance Coach with 8+ years experience training elite athletes & executives.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    twitter: '@alexriverafit',
    linkedin: 'alexrivera-coachx',
  },
  {
    name: 'Sarah Chen',
    role: 'Chief Product Officer',
    bio: 'Functional Nutrition Specialist and product strategist passionate about user experience.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    twitter: '@sarahchentech',
    linkedin: 'sarahchen-product',
  },
  {
    name: 'Marcus Vance',
    role: 'Head of AI Engineering',
    bio: 'AI researcher and CrossFit trainer creating next-gen intelligent workout generators.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    twitter: '@marcusvance_ai',
    linkedin: 'marcusvance-ai',
  },
  {
    name: 'Elena Rostova',
    role: 'VP of Coach Success',
    bio: 'Dedicated to helping fitness entrepreneurs launch, scale, and automate their coaching business.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    twitter: '@elenarostova',
    linkedin: 'elena-rostova-coach',
  },
];

export default function AboutPage() {
  return (
    <div className="relative py-12 lg:py-20">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-violet-600/20 via-indigo-600/10 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <Badge variant="violet">OUR MISSION</Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-[family-name:var(--font-outfit)] tracking-tight">
            Empowering Coaches to Build <br />
            <span className="gradient-text">Thriving Fitness Businesses</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            CoachX was founded with a clear mandate: eliminate the administrative burden of running a fitness coaching practice so trainers can focus on what they do best — changing lives.
          </p>
        </div>

        {/* Story Section Card */}
        <Card variant="glass" className="p-8 sm:p-12 border-violet-500/30">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <Badge variant="emerald">THE STORY BEHIND COACHX</Badge>
              <h2 className="text-3xl font-bold font-[family-name:var(--font-outfit)] text-white">
                From Disorganized Spreadsheets to an All-in-One Operating System
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Back in 2024, our founders were juggling dozens of 1-on-1 clients across scattered Google Sheets, WhatsApp groups, PayPal links, and PDF attachments. Too much time was wasted on billing reminders and manual check-in tracking.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                We built CoachX as the ultimate command center for personal trainers and online coaches. Fast forward to today, CoachX supports thousands of coaches processing millions of workouts globally.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <p className="text-4xl font-extrabold font-[family-name:var(--font-outfit)] text-violet-400">10k+</p>
                <p className="text-xs text-slate-400 font-medium">Coaches Empowered</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <p className="text-4xl font-extrabold font-[family-name:var(--font-outfit)] text-emerald-400">40+</p>
                <p className="text-xs text-slate-400 font-medium">Countries Worldwide</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <p className="text-4xl font-extrabold font-[family-name:var(--font-outfit)] text-amber-400">2.5M</p>
                <p className="text-xs text-slate-400 font-medium">Workouts Completed</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <p className="text-4xl font-extrabold font-[family-name:var(--font-outfit)] text-rose-400">$45M+</p>
                <p className="text-xs text-slate-400 font-medium">Revenue Billed</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Core Values Section */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="amber">OUR GUIDING PRINCIPLES</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-outfit)]">
              Core Values That Drive Us
            </h2>
            <p className="text-slate-400 text-sm">
              The fundamental standards guiding every decision, product release, and client interaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Card
                  key={idx}
                  variant="glass"
                  className={`p-8 border ${val.borderColor} bg-gradient-to-br ${val.color} space-y-4`}
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-900/80 border border-slate-700 flex items-center justify-center text-violet-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-[family-name:var(--font-outfit)]">
                    {val.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {val.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="violet">THE TEAM</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-outfit)]">
              Meet the People Behind CoachX
            </h2>
            <p className="text-slate-400 text-sm">
              A passionate team of fitness professionals, software engineers, and AI specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member, idx) => (
              <Card key={idx} variant="outline" className="p-6 text-center space-y-4 hover:border-violet-500/40 transition-all">
                <Avatar
                  name={member.name}
                  src={member.avatar}
                  size="xl"
                  className="mx-auto border-2 border-violet-500/40"
                />
                <div>
                  <h3 className="text-lg font-bold text-white font-[family-name:var(--font-outfit)]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-violet-400 mt-0.5">{member.role}</p>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {member.bio}
                </p>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <a href="#" className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-violet-600 transition-colors">
                    <Globe className="w-4 h-4" />
                  </a>
                  <a href="#" className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-violet-600 transition-colors">
                    <Briefcase className="w-4 h-4" />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center pt-8">
          <Link href="/signup">
            <Button size="lg" className="shadow-lg shadow-violet-600/30">
              <span>Join CoachX Today</span>
              <ArrowRight className="w-5 h-5 ml-1" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
