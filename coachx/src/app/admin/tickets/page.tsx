'use client';

import React from 'react';
import { LifeBuoy, CheckCircle2, Clock } from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';

const TICKETS = [
  { id: 'TICK-101', coach: 'Alex Rivera', subject: 'Stripe Payout Question', priority: 'high', status: 'open', date: '2026-07-30' },
  { id: 'TICK-102', coach: 'Sarah Chen', subject: 'Custom Domain Setup Request', priority: 'medium', status: 'in_progress', date: '2026-07-29' },
  { id: 'TICK-103', coach: 'Marcus Vance', subject: 'Bulk Client Import CSV', priority: 'low', status: 'resolved', date: '2026-07-28' },
];

export default function AdminTicketsPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <LifeBuoy className="w-6 h-6 text-rose-400" />
          Coach Support Desk
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Respond to support inquiries, technical requests, and billing issues from coaches.
        </p>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>Coach</th>
              <th>Subject</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Date</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {TICKETS.map((t) => (
              <tr key={t.id}>
                <td className="font-mono text-xs text-rose-400">{t.id}</td>
                <td className="font-semibold text-white">{t.coach}</td>
                <td className="text-slate-300">{t.subject}</td>
                <td>
                  <Badge variant={t.priority === 'high' ? 'rose' : t.priority === 'medium' ? 'amber' : 'slate'}>
                    {t.priority.toUpperCase()}
                  </Badge>
                </td>
                <td>
                  <Badge variant={t.status === 'resolved' ? 'emerald' : t.status === 'in_progress' ? 'violet' : 'rose'}>
                    {t.status.replace('_', ' ').toUpperCase()}
                  </Badge>
                </td>
                <td className="text-xs text-slate-400">{t.date}</td>
                <td className="text-right">
                  <Button size="sm" variant="ghost" className="text-rose-400 text-xs py-1">
                    Reply
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
