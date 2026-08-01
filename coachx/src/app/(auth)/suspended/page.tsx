'use client';

import React from 'react';
import Link from 'next/link';
import { Ban, Mail, ArrowLeft } from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Button, Badge } from '@/components/ui';

export default function SuspendedPage() {
  const { currentUser } = useDemoStore();

  return (
    <div className="space-y-8 animate-fade-in text-center max-w-md mx-auto">
      <div className="w-20 h-20 rounded-3xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mx-auto">
        <Ban className="w-10 h-10" />
      </div>
      <div className="space-y-2">
        <Badge variant="rose">ACCOUNT SUSPENDED</Badge>
        <h1 className="text-3xl font-extrabold font-[family-name:var(--font-outfit)] text-white">Account Access Restricted</h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          Your CoachX account has been temporarily suspended by an administrator. If you believe this was a mistake, please contact our support team.
        </p>
      </div>
      <Card variant="card" className="p-6 text-left space-y-3 border-rose-500/20">
        <p className="text-xs text-slate-400">Account: <span className="text-white font-semibold">{currentUser?.email || 'N/A'}</span></p>
        <p className="text-xs text-slate-400">Status: <Badge variant="rose">SUSPENDED</Badge></p>
      </Card>
      <div className="flex flex-col items-center gap-3">
        <a href="mailto:support@coachx.app">
          <Button size="md"><Mail className="w-4 h-4" /> Contact Support</Button>
        </a>
        <Link href="/login" className="text-xs text-slate-400 hover:text-white flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to login
        </Link>
      </div>
    </div>
  );
}
