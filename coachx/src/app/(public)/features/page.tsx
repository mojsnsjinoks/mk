'use client';

import React from 'react';
import Link from 'next/link';
import {
  Users,
  Dumbbell,
  Apple,
  Sparkles,
  CreditCard,
  BarChart3,
  Calendar,
  MessageSquare,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { Card, Button, Badge } from '@/components/ui';

export default function FeaturesPage() {
  return (
    <div className="py-16 space-y-24">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <Badge variant="violet">ENTERPRISE-GRADE CAPABILITIES</Badge>
        <h1 className="text-4xl sm:text-6xl font-extrabold font-[family-name:var(--font-outfit)] tracking-tight">
          Everything You Need to <span className="gradient-text">Scale Your Coaching</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          CoachX combines client management, workout design, nutrition planning, automated invoicing, and AI support into one seamless OS.
        </p>
      </section>

      {/* Feature Grids */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Feature 1: Client Management */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold font-[family-name:var(--font-outfit)] text-white">
              Smart Client Hub & Tracking
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Track progress photos, body measurements, medical disclosures, and training history for every client in one place.
            </p>
            <ul className="space-y-3 text-slate-300 text-sm">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Comprehensive client roster with custom tagging & status filtering
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Automated check-in reminders & feedback collection
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Centralized medical history and injury management logs
              </li>
            </ul>
          </div>
          <Card variant="card" className="p-8 border-violet-500/20 bg-slate-900/80 shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="font-bold text-white">David Miller</span>
                <Badge variant="emerald">ACTIVE CLIENT</Badge>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 bg-slate-950/60 rounded-xl">
                  <p className="text-xs text-slate-400">Weight</p>
                  <p className="font-bold text-white text-sm">84.5 kg</p>
                </div>
                <div className="p-3 bg-slate-950/60 rounded-xl">
                  <p className="text-xs text-slate-400">Compliance</p>
                  <p className="font-bold text-emerald-400 text-sm">96%</p>
                </div>
                <div className="p-3 bg-slate-950/60 rounded-xl">
                  <p className="text-xs text-slate-400">Program</p>
                  <p className="font-bold text-violet-400 text-sm">Hypertrophy</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Feature 2: AI Coach Assistant */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Card variant="card" className="order-2 lg:order-1 p-8 border-violet-500/20 bg-slate-900/80 shadow-2xl">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-violet-400 font-mono">
                <Sparkles className="w-4 h-4" /> AI COACH GENERATOR
              </div>
              <p className="text-sm text-slate-300 bg-slate-950/80 p-3 rounded-xl border border-slate-800 font-mono text-xs">
                &gt; Prompt: "Design 4-week strength taper for intermediate powerlifter..."
              </p>
              <div className="p-4 bg-violet-950/30 border border-violet-500/30 rounded-xl text-xs text-slate-200 space-y-2">
                <p className="font-bold text-white">Suggested Week 1 (75% 1RM):</p>
                <p>• Back Squat: 4x5 @ 140kg (RPE 7)</p>
                <p>• Bench Press: 4x5 @ 105kg (RPE 7)</p>
              </div>
            </div>
          </Card>
          <div className="space-y-6 order-1 lg:order-2">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold font-[family-name:var(--font-outfit)] text-white">
              AI Coach Copilot
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Save hours every week using our AI assistant trained on exercise science. Generate custom workout splits, macro targets, and response drafts instantly.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
        <Card variant="card" className="p-12 border-violet-500/30 bg-gradient-to-br from-violet-950/40 via-slate-900 to-indigo-950/40">
          <h2 className="text-3xl font-bold text-white font-[family-name:var(--font-outfit)]">
            Ready to experience CoachX?
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto mt-2 mb-6">
            Join thousands of personal trainers and online coaches growing their business today.
          </p>
          <Link href="/signup">
            <Button size="lg">Start Free Trial</Button>
          </Link>
        </Card>
      </section>
    </div>
  );
}
