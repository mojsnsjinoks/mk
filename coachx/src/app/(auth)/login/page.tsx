'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogIn, ArrowRight, Shield, Zap, Lock, Mail } from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Button, Input, Badge } from '@/components/ui';

export default function LoginPage() {
  const router = useRouter();
  const { loginAs, coaches } = useDemoStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const coachMatch = coaches.find((c) => c.email.toLowerCase() === email.toLowerCase());

    if (coachMatch) {
      if (coachMatch.status === 'pending') {
        loginAs('coach', coachMatch.email);
        router.push('/waiting-approval');
        return;
      }
      if (coachMatch.status === 'suspended') {
        loginAs('coach', coachMatch.email);
        router.push('/suspended');
        return;
      }
      if (coachMatch.role === 'super_admin') {
        loginAs('super_admin', coachMatch.email);
        router.push('/admin');
        return;
      }
      loginAs('coach', coachMatch.email);
      router.push('/dashboard');
      return;
    }

    // Default demo fallback
    const user = loginAs('coach');
    if (user?.status === 'pending') {
      router.push('/waiting-approval');
    } else {
      router.push('/dashboard');
    }
  };

  const quickLoginAs = (role: 'coach' | 'super_admin', status?: 'active' | 'pending' | 'suspended') => {
    let targetEmail = role === 'super_admin' ? 'admin@coachx.app' : 'alex.rivera@fitcoach.io';

    if (status === 'pending') {
      const pendingCoach = coaches.find((c) => c.status === 'pending');
      if (pendingCoach) targetEmail = pendingCoach.email;
    }

    const user = loginAs(role, targetEmail);

    if (user?.status === 'pending') {
      router.push('/waiting-approval');
    } else if (user?.status === 'suspended') {
      router.push('/suspended');
    } else if (role === 'super_admin') {
      router.push('/admin');
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white">
          Welcome back
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Sign in to access your CoachX workspace.
        </p>
      </div>

      {/* Demo Quick Logins */}
      <div className="p-4 rounded-xl bg-violet-950/40 border border-violet-500/30 space-y-3">
        <p className="text-xs font-semibold text-violet-300 flex items-center gap-1">
          <Zap className="w-3.5 h-3.5" /> DEMO QUICK-ACCESS:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            onClick={() => quickLoginAs('coach', 'active')}
            className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-white hover:border-violet-500 hover:bg-violet-600/10 transition-all text-center"
          >
            🔑 Coach (Active)
          </button>
          <button
            onClick={() => quickLoginAs('coach', 'pending')}
            className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-amber-300 hover:border-amber-500 hover:bg-amber-600/10 transition-all text-center"
          >
            ⏳ Coach (Pending)
          </button>
          <button
            onClick={() => quickLoginAs('super_admin')}
            className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-rose-300 hover:border-rose-500 hover:bg-rose-600/10 transition-all text-center"
          >
            🛡️ Super Admin
          </button>
        </div>
      </div>

      {error && <p className="text-xs text-rose-400 bg-rose-500/10 p-3 rounded-xl border border-rose-500/20">{error}</p>}

      <form onSubmit={handleLogin} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="alex@fitcoach.io"
        />

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase text-slate-400">Password</label>
            <Link href="/forgot-password" className="text-xs text-violet-400 hover:underline">
              Forgot password?
            </Link>
          </div>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="input-base"
          />
        </div>

        <Button type="submit" size="lg" className="w-full">
          <LogIn className="w-4 h-4" /> Sign In
        </Button>
      </form>

      <p className="text-xs text-slate-400 text-center">
        Don't have an account yet?{' '}
        <Link href="/signup" className="text-violet-400 font-semibold hover:underline">
          Create account
        </Link>
      </p>
    </div>
  );
}
