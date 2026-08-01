'use client';

import React, { useState } from 'react';
import {
  UserCheck,
  CheckCircle2,
  XCircle,
  Clock,
  Mail,
  Shield,
  Building,
  Globe,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Badge, Button, Avatar } from '@/components/ui';
import { formatDate } from '@/lib/utils/formatters';

export default function AdminPendingPage() {
  const { coaches, approveCoach, suspendCoach } = useDemoStore();
  const [notification, setNotification] = useState<string | null>(null);

  const pendingCoaches = coaches.filter((c) => c.status === 'pending');

  const handleApprove = (id: string, name: string) => {
    approveCoach(id);
    setNotification(`✅ Activated ${name}'s account! Activation notification sent.`);
    setTimeout(() => setNotification(null), 5000);
  };

  const handleReject = (id: string, name: string) => {
    suspendCoach(id);
    setNotification(`❌ Rejected ${name}'s registration.`);
    setTimeout(() => setNotification(null), 5000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <UserCheck className="w-6 h-6 text-rose-400" />
          Pending Approvals Queue
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Review new fitness coach signups. Approving a coach grants immediate dashboard access.
        </p>
      </div>

      {/* Success Notification */}
      {notification && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-medium animate-slide-down flex items-center gap-2 shadow-lg">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Queue items */}
      {pendingCoaches.length === 0 ? (
        <Card variant="card" className="p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">All Caught Up!</h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto mt-1">
              There are no pending coach signups in the queue right now. New registrations will automatically appear here.
            </p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {pendingCoaches.map((coach) => (
            <Card
              key={coach.id}
              variant="card"
              className="border-rose-900/40 hover:border-rose-500/40 p-6 transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                {/* Coach details */}
                <div className="flex items-start gap-4">
                  <Avatar name={coach.full_name} src={coach.avatar_url} size="xl" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-lg font-bold text-white">{coach.full_name}</h3>
                      <Badge variant="rose">PENDING APPROVAL</Badge>
                    </div>
                    <p className="text-sm text-slate-300 flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      {coach.email}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-400 pt-1 flex-wrap">
                      <span className="flex items-center gap-1">
                        <Building className="w-3.5 h-3.5 text-rose-400" />
                        {coach.business_name || 'Individual Coach'}
                      </span>
                      <span className="flex items-center gap-1">
                        <Shield className="w-3.5 h-3.5 text-violet-400" />
                        Specialty: {coach.specialty || 'General Training'}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        Submitted: {formatDate(coach.created_at)}
                      </span>
                    </div>
                    {coach.bio && (
                      <p className="text-xs text-slate-400 italic mt-2 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                        "{coach.bio}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-800">
                  <Button
                    onClick={() => handleReject(coach.id, coach.full_name)}
                    variant="ghost"
                    size="sm"
                    className="text-rose-400 hover:bg-rose-500/10 hover:text-rose-300"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Reject</span>
                  </Button>

                  <Button
                    onClick={() => handleApprove(coach.id, coach.full_name)}
                    size="md"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Activate Account</span>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
