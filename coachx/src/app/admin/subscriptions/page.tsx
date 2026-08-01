'use client';

import React from 'react';
import { CreditCard, ShieldCheck, CheckCircle2, TrendingUp } from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Badge } from '@/components/ui';
import { formatCurrency, formatDate } from '@/lib/utils/formatters';

export default function AdminSubscriptionsPage() {
  const { coaches, plans } = useDemoStore();

  const activeCoaches = coaches.filter((c) => c.status === 'active');

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <CreditCard className="w-6 h-6 text-rose-400" />
          Subscriptions & Billing
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Monitor coach subscriptions, billing cycles, and tier distributions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="card">
          <p className="text-xs text-slate-400 uppercase font-semibold">Active Subscriptions</p>
          <p className="text-2xl font-bold text-white mt-1">{activeCoaches.length}</p>
        </Card>
        <Card variant="card">
          <p className="text-xs text-slate-400 uppercase font-semibold">Average Plan Value</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{formatCurrency(79)}/mo</p>
        </Card>
        <Card variant="card">
          <p className="text-xs text-slate-400 uppercase font-semibold">Churn Rate</p>
          <p className="text-2xl font-bold text-violet-400 mt-1">1.2%</p>
        </Card>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Coach</th>
              <th>Plan</th>
              <th>Billing Interval</th>
              <th>Status</th>
              <th>Next Renewal</th>
            </tr>
          </thead>
          <tbody>
            {activeCoaches.map((c) => (
              <tr key={c.id}>
                <td className="font-semibold text-white">{c.full_name}</td>
                <td>
                  <Badge variant="violet">Professional ($79/mo)</Badge>
                </td>
                <td className="text-xs text-slate-300">Monthly</td>
                <td>
                  <Badge variant="emerald">ACTIVE</Badge>
                </td>
                <td className="text-xs text-slate-400">Aug 28, 2026</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
