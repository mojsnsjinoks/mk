'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Clock, CheckCircle2, ShieldCheck, Zap, Mail, ArrowRight, RefreshCw } from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Button, Badge } from '@/components/ui';

export default function WaitingApprovalPage() {
  const router = useRouter();
  const { currentUser, loginAs, coaches } = useDemoStore();
  const [checking, setChecking] = useState(false);

  // Poll store state to auto-redirect coach when Admin activates their account!
  useEffect(() => {
    const interval = setInterval(() => {
      if (currentUser?.id) {
        const latestState = useDemoStore.getState().coaches.find((c) => c.id === currentUser.id);
        if (latestState?.status === 'active') {
          useDemoStore.getState().activateCoach(currentUser.id);
          router.push('/dashboard');
        }
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [currentUser, router]);

  const handleManualCheck = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      const latestState = useDemoStore.getState().coaches.find((c) => c.id === currentUser?.id);
      if (latestState?.status === 'active') {
        router.push('/dashboard');
      }
    }, 800);
  };

  const handleSimulateAdminApproval = () => {
    if (currentUser?.id) {
      useDemoStore.getState().approveCoach(currentUser.id);
      router.push('/dashboard');
    } else {
      // If no current user, grab first pending coach or approve
      const pendingCoach = coaches.find((c) => c.status === 'pending');
      if (pendingCoach) {
        useDemoStore.getState().approveCoach(pendingCoach.id);
        loginAs('coach', pendingCoach.email);
        router.push('/dashboard');
      }
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-center max-w-md mx-auto">
      <div className="w-20 h-20 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto glow">
        <Clock className="w-10 h-10 animate-pulse" />
      </div>

      <div className="space-y-2">
        <Badge variant="amber">STATUS: PENDING APPROVAL</Badge>
        <h1 className="text-3xl font-extrabold font-[family-name:var(--font-outfit)] text-white">
          Account Under Review
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          Welcome to CoachX, <span className="text-white font-semibold">{currentUser?.full_name || 'Coach'}</span>! Your registration has been submitted to Super Admin for verification.
        </p>
      </div>

      <Card variant="card" className="p-6 text-left space-y-4 border-amber-500/20 bg-slate-900/80">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <p className="text-xs font-semibold text-white">Verification in Progress</p>
            <p className="text-[11px] text-slate-400">Our admin team reviews all coaching credentials to maintain platform quality.</p>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800 space-y-2">
          <p className="text-xs font-semibold text-slate-300">Registered Details:</p>
          <p className="text-xs text-slate-400">• Email: {currentUser?.email || 'Registered Email'}</p>
          <p className="text-xs text-slate-400">• Business: {currentUser?.business_name || 'N/A'}</p>
        </div>
      </Card>

      {/* Demo helper to simulate Super Admin Activation */}
      <div className="p-4 rounded-xl bg-violet-950/40 border border-violet-500/30 space-y-3">
        <p className="text-xs text-violet-300 font-semibold flex items-center justify-center gap-1">
          <Zap className="w-3.5 h-3.5" /> TESTING THE USER FLOW?
        </p>
        <p className="text-xs text-slate-400">
          You can open Super Admin in another tab to click "Activate", or click below to simulate Admin Activation:
        </p>
        <Button onClick={handleSimulateAdminApproval} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white">
          <CheckCircle2 className="w-4 h-4" /> Approve & Access Dashboard Now
        </Button>
      </div>

      <div className="flex items-center justify-center gap-4">
        <Button onClick={handleManualCheck} variant="secondary" size="sm" disabled={checking}>
          <RefreshCw className={`w-3.5 h-3.5 ${checking ? 'animate-spin' : ''}`} />
          {checking ? 'Checking...' : 'Check Status'}
        </Button>
        <Link href="/login" className="text-xs text-slate-400 hover:text-white underline">
          Back to Login
        </Link>
      </div>
    </div>
  );
}
