'use client';

import React from 'react';
import { BarChart3, Activity, Cpu, Database } from 'lucide-react';
import { Card, Badge } from '@/components/ui';

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-rose-400" />
          System & Platform Analytics
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Monitor server load, active client sessions, database query response times, and feature engagement.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card variant="card">
          <p className="text-xs text-slate-400 uppercase font-semibold">Active Sessions</p>
          <p className="text-2xl font-bold text-white mt-1">1,420</p>
        </Card>
        <Card variant="card">
          <p className="text-xs text-slate-400 uppercase font-semibold">Avg API Response</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">42ms</p>
        </Card>
        <Card variant="card">
          <p className="text-xs text-slate-400 uppercase font-semibold">CPU Utilization</p>
          <p className="text-2xl font-bold text-blue-400 mt-1">18%</p>
        </Card>
        <Card variant="card">
          <p className="text-xs text-slate-400 uppercase font-semibold">DB Query Health</p>
          <p className="text-2xl font-bold text-violet-400 mt-1">100%</p>
        </Card>
      </div>
    </div>
  );
}
