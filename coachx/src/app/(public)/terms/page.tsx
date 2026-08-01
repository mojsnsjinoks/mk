'use client';

import React from 'react';
import { Card } from '@/components/ui';

export default function TermsPage() {
  return (
    <div className="py-16 max-w-4xl mx-auto px-4 space-y-8">
      <h1 className="text-3xl font-bold text-white font-[family-name:var(--font-outfit)]">Terms of Service</h1>
      <Card variant="card" className="p-8 text-sm text-slate-300 space-y-4 leading-relaxed">
        <p>Last updated: July 31, 2026</p>
        <p>Welcome to CoachX. By accessing or using our platform, you agree to comply with and be bound by these terms.</p>
        <h2 className="text-lg font-semibold text-white">1. Coach Responsibilities</h2>
        <p>Coaches are responsible for maintaining appropriate fitness credentials and maintaining accurate client training records.</p>
        <h2 className="text-lg font-semibold text-white">2. Subscriptions & Billing</h2>
        <p>Subscriptions renew automatically according to the selected billing cycle unless canceled prior to the renewal date.</p>
      </Card>
    </div>
  );
}
