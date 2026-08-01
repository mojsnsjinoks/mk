'use client';

import React, { useState } from 'react';
import { Settings, Shield, Bell, Lock, CheckCircle2 } from 'lucide-react';
import { Card, Button, Input } from '@/components/ui';

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-rose-400" />
          Super Admin Settings
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Configure global platform settings, security standards, and notification routing.
        </p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Platform settings updated successfully!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <Card variant="card" className="space-y-4">
          <h3 className="text-base font-semibold text-white">General Configuration</h3>
          <Input label="Platform Name" defaultValue="CoachX SaaS Platform" />
          <Input label="Support Contact Email" defaultValue="support@coachx.app" />
          <Input label="Admin Alert Webhook" defaultValue="https://discord.com/api/webhooks/..." />
        </Card>

        <Card variant="card" className="space-y-4">
          <h3 className="text-base font-semibold text-white">Security & Maintenance</h3>
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <div>
              <p className="text-sm font-semibold text-white">Require Manual Coach Approval</p>
              <p className="text-xs text-slate-400">All new signups require super admin activation before access</p>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4 accent-rose-500 rounded" />
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <div>
              <p className="text-sm font-semibold text-white">System Maintenance Mode</p>
              <p className="text-xs text-slate-400">Temporarily restrict coach access for scheduled upgrades</p>
            </div>
            <input type="checkbox" className="w-4 h-4 accent-rose-500 rounded" />
          </div>
        </Card>

        <Button type="submit" size="md" className="bg-rose-600 hover:bg-rose-500 text-white">
          Save Admin Settings
        </Button>
      </form>
    </div>
  );
}
