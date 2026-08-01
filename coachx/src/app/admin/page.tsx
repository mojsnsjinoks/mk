'use client';

import React from 'react';
import Link from 'next/link';
import {
  Users,
  UserCheck,
  TrendingUp,
  CreditCard,
  DollarSign,
  AlertCircle,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Activity
} from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Badge, Button, Avatar } from '@/components/ui';
import { formatCurrency, formatDate } from '@/lib/utils/formatters';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const REVENUE_TREND = [
  { month: 'Jan', mrr: 12400 },
  { month: 'Feb', mrr: 15800 },
  { month: 'Mar', mrr: 19200 },
  { month: 'Apr', mrr: 24500 },
  { month: 'May', mrr: 31000 },
  { month: 'Jun', mrr: 38400 },
  { month: 'Jul', mrr: 45900 },
];

export default function AdminOverviewPage() {
  const { coaches, approveCoach, suspendCoach } = useDemoStore();

  const totalCoaches = coaches.length;
  const activeCoaches = coaches.filter((c) => c.status === 'active').length;
  const pendingCoaches = coaches.filter((c) => c.status === 'pending');
  const suspendedCoaches = coaches.filter((c) => c.status === 'suspended').length;

  const estimatedMRR = activeCoaches * 79; // Average plan price

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white">
            Super Admin Overview
          </h1>
          <p className="text-slate-400 text-sm">
            Monitor platform metrics, approve new coach registrations, and manage system growth.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/pending">
            <Button variant="secondary" size="sm" className="relative">
              <UserCheck className="w-4 h-4 text-rose-400" />
              <span>Pending Queue ({pendingCoaches.length})</span>
              {pendingCoaches.length > 0 && (
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping absolute -top-1 -right-1" />
              )}
            </Button>
          </Link>
        </div>
      </div>

      {/* Pending Alert Banner if any */}
      {pendingCoaches.length > 0 && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-950/60 to-slate-900 border border-rose-500/30 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
              <AlertCircle className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                {pendingCoaches.length} Coach Registration{pendingCoaches.length > 1 ? 's' : ''} Awaiting Approval
              </h3>
              <p className="text-xs text-slate-400">
                New fitness coaches are waiting to access their dashboards. Review and activate their accounts.
              </p>
            </div>
          </div>
          <Link href="/admin/pending">
            <Button size="sm" className="bg-rose-600 hover:bg-rose-500 text-white shrink-0">
              Review Registrations
            </Button>
          </Link>
        </div>
      )}

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="card" className="border-rose-900/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Coaches
            </span>
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">{totalCoaches}</p>
          <div className="flex items-center justify-between text-xs text-slate-400 mt-2">
            <span>{activeCoaches} Active</span>
            <span className="text-rose-400 font-medium">{pendingCoaches.length} Pending</span>
          </div>
        </Card>

        <Card variant="card" className="border-emerald-900/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Platform MRR
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">{formatCurrency(estimatedMRR)}</p>
          <div className="flex items-center gap-1 text-xs text-emerald-400 mt-2">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+18.4% from last month</span>
          </div>
        </Card>

        <Card variant="card" className="border-violet-900/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Active Subscriptions
            </span>
            <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">{activeCoaches}</p>
          <p className="text-xs text-slate-400 mt-2">100% Pro & Enterprise ratio</p>
        </Card>

        <Card variant="card" className="border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              System Uptime
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">99.98%</p>
          <p className="text-xs text-slate-400 mt-2">All API services operational</p>
        </Card>
      </div>

      {/* Revenue Chart & Quick Coach Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <Card variant="card" className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white text-base">Monthly Recurring Revenue (MRR)</h3>
              <p className="text-xs text-slate-400">Platform subscription revenue growth over time</p>
            </div>
            <Badge variant="emerald">+24.5% YoY</Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_TREND}>
                <defs>
                  <linearGradient id="colorMRR" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#F43F5E" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px', color: '#FFF' }}
                  formatter={(value: any) => [formatCurrency(Number(value)), 'MRR']}
                />
                <Area type="monotone" dataKey="mrr" stroke="#F43F5E" strokeWidth={3} fillOpacity={1} fill="url(#colorMRR)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Coaches status list */}
        <Card variant="card" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-white text-base">Platform Coaches</h3>
            <Link href="/admin/coaches" className="text-xs text-rose-400 hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {coaches.map((coach) => (
              <div
                key={coach.id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all"
              >
                <div className="flex items-center gap-3">
                  <Avatar name={coach.full_name} src={coach.avatar_url} size="sm" />
                  <div>
                    <p className="text-xs font-semibold text-white">{coach.full_name}</p>
                    <p className="text-[10px] text-slate-400">{coach.specialty || 'Fitness Coach'}</p>
                  </div>
                </div>
                <Badge
                  variant={
                    coach.status === 'active'
                      ? 'emerald'
                      : coach.status === 'pending'
                      ? 'rose'
                      : 'slate'
                  }
                >
                  {coach.status.toUpperCase()}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
