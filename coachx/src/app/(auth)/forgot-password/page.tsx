'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { KeyRound, ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { Button, Input } from '@/components/ui';

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="space-y-6 animate-fade-in text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white">Check Your Email</h1>
        <p className="text-sm text-slate-400">We've sent a password reset link to your email address. Please check your inbox and follow the instructions.</p>
        <Link href="/login">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4" /> Back to Login
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white">Reset Password</h1>
        <p className="text-sm text-slate-400 mt-1">Enter your email and we'll send you a reset link.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Email Address" type="email" required placeholder="alex@fitcoach.io" />
        <Button type="submit" size="lg" className="w-full">
          <Mail className="w-4 h-4" /> Send Reset Link
        </Button>
      </form>
      <Link href="/login" className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to login
      </Link>
    </div>
  );
}
