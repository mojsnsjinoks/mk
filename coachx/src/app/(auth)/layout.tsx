import React from 'react';
import Link from 'next/link';
import { Zap, ShieldCheck, Dumbbell, Sparkles } from 'lucide-react';
import { APP_NAME } from '@/lib/utils/constants';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col lg:flex-row text-slate-100 selection:bg-violet-500 selection:text-white">
      {/* Left side: Form */}
      <div className="flex-1 flex flex-col justify-between p-6 lg:p-12 max-w-xl mx-auto w-full">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 mb-8 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-[family-name:var(--font-outfit)]">
              {APP_NAME}
            </span>
          </Link>
        </div>

        <div className="my-auto py-8">{children}</div>

        <div className="text-xs text-slate-500 text-center lg:text-left pt-6 border-t border-slate-900">
          © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </div>
      </div>

      {/* Right side: Visual preview */}
      <div className="hidden lg:flex flex-1 relative bg-gradient-to-br from-violet-950 via-slate-900 to-indigo-950 p-12 items-center justify-center overflow-hidden border-l border-slate-800/50">
        <div className="absolute inset-0 bg-grid-dots opacity-30" />
        <div className="relative max-w-lg space-y-8 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Join 10,000+ Fitness Coaches
          </div>
          <h2 className="text-4xl font-extrabold text-white font-[family-name:var(--font-outfit)] leading-tight">
            The Complete OS for <span className="gradient-text">Fitness Professionals</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Automate workouts, manage nutrition plans, process payments, and harness AI to deliver unmatched client results.
          </p>

          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="text-xs text-slate-300">Bank-level encryption & Row Level Security</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
              <Dumbbell className="w-5 h-5 text-violet-400" />
              <span className="text-xs text-slate-300">Unlimited client workout splits & nutrition templates</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
