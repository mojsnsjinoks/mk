'use client';

import React from 'react';
import { TrendingUp, DollarSign, ArrowUpRight, PieChart } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { formatCurrency } from '@/lib/utils/formatters';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const REVENUE_DATA = [
  { month: 'Q1', revenue: 47400 },
  { month: 'Q2', revenue: 79500 },
  { month: 'Q3', revenue: 115300 },
  { month: 'Q4 (Est)', revenue: 165000 },
];

export default function AdminRevenuePage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-rose-400" />
          Revenue Analytics & ARR
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Detailed metrics on Annual Run Rate (ARR), expansion revenue, and plan profitability.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="card">
          <p className="text-xs text-slate-400 uppercase font-semibold">ARR (Annual Run Rate)</p>
          <p className="text-3xl font-bold text-white mt-1">{formatCurrency(550800)}</p>
        </Card>
        <Card variant="card">
          <p className="text-xs text-slate-400 uppercase font-semibold">Gross Profit Margin</p>
          <p className="text-3xl font-bold text-emerald-400 mt-1">88.5%</p>
        </Card>
        <Card variant="card">
          <p className="text-xs text-slate-400 uppercase font-semibold">Net Revenue Retention</p>
          <p className="text-3xl font-bold text-violet-400 mt-1">118%</p>
        </Card>
      </div>

      <Card variant="card" className="space-y-4">
        <h3 className="font-semibold text-white text-base">Quarterly Revenue Growth</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REVENUE_DATA}>
              <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={12} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px', color: '#FFF' }}
                formatter={(val: any) => [formatCurrency(Number(val)), 'Revenue']}
              />
              <Bar dataKey="revenue" fill="#F43F5E" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
