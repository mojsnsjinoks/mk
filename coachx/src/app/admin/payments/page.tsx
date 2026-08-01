'use client';

import React from 'react';
import { DollarSign, ArrowUpRight, Shield } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { formatCurrency } from '@/lib/utils/formatters';

const PAYMENTS = [
  { id: 'pay-1', coach: 'Alex Rivera', amount: 79.0, method: 'Visa ending 4242', date: '2026-07-28', status: 'completed' },
  { id: 'pay-2', coach: 'Sarah Chen', amount: 149.0, method: 'Mastercard ending 8812', date: '2026-07-25', status: 'completed' },
  { id: 'pay-3', coach: 'Marcus Vance', amount: 29.0, method: 'Amex ending 1004', date: '2026-07-20', status: 'completed' },
];

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-rose-400" />
          Platform Payments
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Track incoming platform subscription charges and fee processing.
        </p>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Coach</th>
              <th>Amount</th>
              <th>Payment Method</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {PAYMENTS.map((p) => (
              <tr key={p.id}>
                <td className="font-mono text-xs text-rose-400">{p.id}</td>
                <td className="font-semibold text-white">{p.coach}</td>
                <td className="font-bold text-emerald-400">{formatCurrency(p.amount)}</td>
                <td className="text-xs text-slate-300">{p.method}</td>
                <td className="text-xs text-slate-400">{p.date}</td>
                <td>
                  <Badge variant="emerald">{p.status.toUpperCase()}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
