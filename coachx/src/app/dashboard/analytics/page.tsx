'use client';

import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Dumbbell, DollarSign } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { formatCurrency } from '@/lib/utils/formatters';
import { ResponsiveContainer, LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';

const CLIENT_GROWTH = [
  { month: 'Jan', clients: 6 }, { month: 'Feb', clients: 8 }, { month: 'Mar', clients: 11 },
  { month: 'Apr', clients: 14 }, { month: 'May', clients: 18 }, { month: 'Jun', clients: 22 }, { month: 'Jul', clients: 26 },
];

const REVENUE_TREND = [
  { month: 'Jan', revenue: 1800 }, { month: 'Feb', revenue: 2400 }, { month: 'Mar', revenue: 3300 },
  { month: 'Apr', revenue: 4200 }, { month: 'May', revenue: 5400 }, { month: 'Jun', revenue: 6600 }, { month: 'Jul', revenue: 7800 },
];

const PROGRAM_POPULARITY = [
  { name: 'Hypertrophy', count: 12 }, { name: 'Strength', count: 8 }, { name: 'Mobility', count: 6 },
  { name: 'HIIT', count: 5 }, { name: 'Endurance', count: 3 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-violet-400" /> Analytics
        </h1>
        <p className="text-slate-400 text-sm mt-1">Track your coaching business growth and performance metrics.</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card variant="card" className="p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Total Clients</p>
          <p className="text-2xl font-bold text-white">26</p>
          <p className="text-xs text-emerald-400 mt-1">+18% this quarter</p>
        </Card>
        <Card variant="card" className="p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Active Programs</p>
          <p className="text-2xl font-bold text-violet-400">8</p>
        </Card>
        <Card variant="card" className="p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Session Rate</p>
          <p className="text-2xl font-bold text-emerald-400">94%</p>
        </Card>
        <Card variant="card" className="p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Monthly Revenue</p>
          <p className="text-2xl font-bold text-white">{formatCurrency(7800)}</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="card" className="p-6 space-y-4">
          <h3 className="font-semibold text-white">Client Growth</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CLIENT_GROWTH}>
                <defs>
                  <linearGradient id="colorClients" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px', color: '#FFF' }} />
                <Area type="monotone" dataKey="clients" stroke="#7C3AED" strokeWidth={3} fillOpacity={1} fill="url(#colorClients)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card variant="card" className="p-6 space-y-4">
          <h3 className="font-semibold text-white">Revenue Trend</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={REVENUE_TREND}>
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px', color: '#FFF' }} formatter={(v: any) => [formatCurrency(Number(v)), 'Revenue']} />
                <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Program Popularity */}
      <Card variant="card" className="p-6 space-y-4">
        <h3 className="font-semibold text-white">Most Popular Programs</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PROGRAM_POPULARITY} layout="vertical">
              <XAxis type="number" stroke="#64748B" fontSize={12} tickLine={false} />
              <YAxis type="category" dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} width={100} />
              <Tooltip contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px', color: '#FFF' }} />
              <Bar dataKey="count" fill="#4F46E5" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
