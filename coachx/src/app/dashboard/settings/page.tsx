'use client';

import React, { useState } from 'react';
import { Settings, Bell, CreditCard, Shield, CheckCircle2, Globe, Palette } from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Badge, Button, Input } from '@/components/ui';
import { formatCurrency } from '@/lib/utils/formatters';

export default function SettingsPage() {
  const { currentUser, plans } = useDemoStore();
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'general' | 'notifications' | 'billing'>('general');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-violet-400" /> Settings
        </h1>
        <p className="text-slate-400 text-sm mt-1">Manage your business profile, notifications, and subscription.</p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2 animate-slide-down">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Settings saved successfully!
        </div>
      )}

      {/* Tab bar */}
      <div className="tab-group w-fit">
        {(['general', 'notifications', 'billing'] as const).map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`tab-item ${activeTab === tab ? 'active' : ''}`}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'general' && (
        <form onSubmit={handleSave} className="space-y-6">
          <Card variant="card" className="p-6 space-y-4">
            <h3 className="text-base font-semibold text-white flex items-center gap-2"><Globe className="w-4 h-4 text-violet-400" /> Business Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Business Name" defaultValue={currentUser?.business_name || ''} />
              <Input label="Website" defaultValue={currentUser?.website || ''} placeholder="https://yoursite.com" />
              <Input label="Phone" defaultValue={currentUser?.phone || ''} />
              <Input label="Timezone" defaultValue={currentUser?.timezone || 'America/New_York'} />
            </div>
          </Card>
          <Button type="submit">Save Changes</Button>
        </form>
      )}

      {activeTab === 'notifications' && (
        <Card variant="card" className="p-6 space-y-4">
          <h3 className="text-base font-semibold text-white flex items-center gap-2"><Bell className="w-4 h-4 text-violet-400" /> Notification Preferences</h3>
          {[
            { label: 'New client signup alerts', desc: 'Receive email when a new client registers', default: true },
            { label: 'Payment received notifications', desc: 'Get notified when a client payment clears', default: true },
            { label: 'Session reminders', desc: 'Reminder 30 minutes before scheduled sessions', default: true },
            { label: 'Weekly analytics digest', desc: 'Receive a summary of your coaching metrics each Monday', default: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <div>
                <p className="text-sm font-semibold text-white">{item.label}</p>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
              <input type="checkbox" defaultChecked={item.default} className="w-4 h-4 accent-violet-500 rounded" />
            </div>
          ))}
        </Card>
      )}

      {activeTab === 'billing' && (
        <div className="space-y-6">
          <Card variant="card" className="p-6 space-y-4">
            <h3 className="text-base font-semibold text-white flex items-center gap-2"><CreditCard className="w-4 h-4 text-violet-400" /> Current Subscription</h3>
            <div className="flex items-center justify-between p-4 rounded-xl bg-violet-950/30 border border-violet-500/20">
              <div>
                <p className="text-lg font-bold text-white">Professional Plan</p>
                <p className="text-sm text-slate-400">{formatCurrency(79)}/month • Renews Aug 28, 2026</p>
              </div>
              <Badge variant="emerald">ACTIVE</Badge>
            </div>
          </Card>

          <Card variant="card" className="p-6 space-y-4">
            <h3 className="text-base font-semibold text-white">Upgrade Plan</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <div key={plan.id} className={`p-4 rounded-xl border transition-all ${plan.name === 'Professional' ? 'border-violet-500 bg-violet-950/30' : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'}`}>
                  <p className="font-bold text-white">{plan.name}</p>
                  <p className="text-lg font-extrabold text-white mt-1">{formatCurrency(plan.price_monthly)}<span className="text-xs text-slate-400 font-normal">/mo</span></p>
                  {plan.name === 'Professional' && <Badge variant="violet" className="mt-2">CURRENT</Badge>}
                  {plan.name === 'Enterprise' && <Button size="sm" className="mt-3 w-full">Upgrade</Button>}
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
