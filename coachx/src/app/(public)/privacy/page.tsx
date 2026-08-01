'use client';

import React from 'react';
import { Card } from '@/components/ui';

export default function PrivacyPage() {
  return (
    <div className="py-16 max-w-4xl mx-auto px-4 space-y-8">
      <h1 className="text-3xl font-bold text-white font-[family-name:var(--font-outfit)]">Privacy Policy</h1>
      <Card variant="card" className="p-8 text-sm text-slate-300 space-y-4 leading-relaxed">
        <p>Last updated: July 31, 2026</p>
        <p>At CoachX, we take your data privacy seriously. This privacy policy explains how we collect, use, and protect your information when using our fitness coaching SaaS platform.</p>
        <h2 className="text-lg font-semibold text-white">1. Data Collection</h2>
        <p>We collect account profile details, client records input by coaches, and platform usage analytics required to operate the service.</p>
        <h2 className="text-lg font-semibold text-white">2. Data Security</h2>
        <p>All client metrics, medical notes, and payment transactions are protected under strict Row Level Security (RLS) policies and encrypted in transit and at rest.</p>
      </Card>
    </div>
  );
}
