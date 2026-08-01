'use client';

import React, { useState } from 'react';
import { User, Camera, Save, CheckCircle2, Globe } from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Badge, Button, Input, Avatar } from '@/components/ui';

export default function ProfilePage() {
  const { currentUser } = useDemoStore();
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <User className="w-6 h-6 text-violet-400" /> My Profile
        </h1>
        <p className="text-slate-400 text-sm mt-1">Customize your public coaching profile and personal info.</p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2 animate-slide-down">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Profile updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Avatar section */}
        <Card variant="card" className="p-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar name={currentUser?.full_name || 'Coach'} src={currentUser?.avatar_url} size="xl" />
              <button type="button" className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-violet-600 border-2 border-slate-900 flex items-center justify-center text-white hover:bg-violet-500 transition-colors">
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{currentUser?.full_name}</h3>
              <p className="text-sm text-slate-400">{currentUser?.email}</p>
              <Badge variant="emerald" className="mt-2">{currentUser?.status?.toUpperCase()}</Badge>
            </div>
          </div>
        </Card>

        {/* Personal info */}
        <Card variant="card" className="p-6 space-y-4">
          <h3 className="text-base font-semibold text-white">Personal Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Full Name" defaultValue={currentUser?.full_name || ''} />
            <Input label="Email" defaultValue={currentUser?.email || ''} type="email" />
            <Input label="Phone" defaultValue={currentUser?.phone || ''} />
            <Input label="Specialty" defaultValue={currentUser?.specialty || ''} />
          </div>
        </Card>

        {/* Bio */}
        <Card variant="card" className="p-6 space-y-4">
          <h3 className="text-base font-semibold text-white">Bio & Description</h3>
          <textarea
            rows={4}
            defaultValue={currentUser?.bio || ''}
            placeholder="Tell your clients about your coaching philosophy, certifications, and experience..."
            className="input-base"
          />
        </Card>

        {/* Social */}
        <Card variant="card" className="p-6 space-y-4">
          <h3 className="text-base font-semibold text-white">Social Links</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Website" defaultValue={currentUser?.website || ''} placeholder="https://" />
            <Input label="Instagram" defaultValue={currentUser?.social_links?.instagram || ''} placeholder="@username" />
          </div>
        </Card>

        <Button type="submit" size="lg">
          <Save className="w-4 h-4" /> Save Profile
        </Button>
      </form>
    </div>
  );
}
