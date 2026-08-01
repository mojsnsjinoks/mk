'use client';

import React from 'react';
import { CreditCard, ArrowUpRight, ArrowDownRight, DollarSign, Wallet } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { formatCurrency, formatDate } from '@/lib/utils/formatters';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const PAYMENT_DATA = [
  { month: 'Feb', amount: 1200 },
  { month: 'Mar', amount: 1800 },
  { month: 'Apr', amount: 2400 },
  { month: 'May', amount: 3100 },
  { month: 'Jun', amount: 2900 },
  { month: 'Jul', amount: 3600 },
];

const TRANSACTIONS = [
  { id: 'TXN-001', client: 'David Miller', amount: 495, method: 'Stripe', date: '2026-07-14', status: 'completed' },
  { id: 'TXN-002', client: 'Elena Rostova', amount: 385, method: 'Stripe', date: '2026-07-10', status: 'completed' },
  { id: 'TXN-003', client: 'James Park', amount: 660, method: 'Bank Transfer', date: '2026-06-28', status: 'pending' },
  { id: 'TXN-004', client: 'Sofia Martinez', amount: 220, method: 'Stripe', date: '2026-06-15', status: 'completed' },
];

export default function PaymentsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <CreditCard className="w-6 h-6 text-violet-400" /> Payments
        </h1>
        <p className="text-slate-400 text-sm mt-1">Track incoming payments from clients and manage payouts.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="card" className="p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Total Received</p>
          <p className="text-2xl font-bold text-white">{formatCurrency(15000)}</p>
          <p className="text-xs text-emerald-400 flex items-center gap-1 mt-1"><ArrowUpRight className="w-3 h-3" />+22% vs last quarter</p>
        </Card>
        <Card variant="card" className="p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">This Month</p>
          <p className="text-2xl font-bold text-emerald-400">{formatCurrency(3600)}</p>
        </Card>
        <Card variant="card" className="p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Pending</p>
          <p className="text-2xl font-bold text-amber-400">{formatCurrency(660)}</p>
        </Card>
      </div>

      {/* Chart */}
      <Card variant="card" className="p-6 space-y-4">
        <h3 className="font-semibold text-white">Monthly Payment Volume</h3>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PAYMENT_DATA}>
              <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={12} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px', color: '#FFF' }} formatter={(v: any) => [formatCurrency(Number(v)), 'Revenue']} />
              <Bar dataKey="amount" fill="#7C3AED" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Transactions Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr><th>Transaction</th><th>Client</th><th>Amount</th><th>Method</th><th>Date</th><th>Status</th></tr>
          </thead>
          <tbody>
            {TRANSACTIONS.map((t) => (
              <tr key={t.id}>
                <td className="font-mono text-xs text-violet-400">{t.id}</td>
                <td className="font-semibold text-white">{t.client}</td>
                <td className="font-bold text-emerald-400">{formatCurrency(t.amount)}</td>
                <td className="text-xs text-slate-300">{t.method}</td>
                <td className="text-xs text-slate-400">{formatDate(t.date)}</td>
                <td><Badge variant={t.status === 'completed' ? 'emerald' : 'amber'}>{t.status.toUpperCase()}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
