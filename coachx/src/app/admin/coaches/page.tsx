'use client';

import React, { useState } from 'react';
import {
  Users,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Ban,
  Shield,
  MoreVertical,
  Mail
} from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Badge, Button, Avatar } from '@/components/ui';
import { formatDate } from '@/lib/utils/formatters';

export default function AdminCoachesPage() {
  const { coaches, approveCoach, suspendCoach, activateCoach } = useDemoStore();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'pending' | 'suspended'>('all');

  const filteredCoaches = coaches.filter((c) => {
    const matchesSearch =
      c.full_name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      (c.business_name && c.business_name.toLowerCase().includes(search.toLowerCase()));

    const matchesFilter = filterStatus === 'all' || c.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-rose-400" />
            Coaches Management
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            View, manage, activate, or suspend coach accounts platform-wide.
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search coach name, email, or business..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-base pl-9 text-xs"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          {(['all', 'active', 'pending', 'suspended'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                filterStatus === status
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Coach</th>
              <th>Specialty / Business</th>
              <th>Status</th>
              <th>Joined Date</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCoaches.map((coach) => (
              <tr key={coach.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <Avatar name={coach.full_name} src={coach.avatar_url} size="md" />
                    <div>
                      <p className="font-semibold text-white text-sm">{coach.full_name}</p>
                      <p className="text-xs text-slate-400">{coach.email}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <div>
                    <p className="text-xs font-semibold text-slate-200">
                      {coach.business_name || 'N/A'}
                    </p>
                    <p className="text-[11px] text-slate-400">{coach.specialty || 'General'}</p>
                  </div>
                </td>
                <td>
                  <Badge
                    variant={
                      coach.status === 'active'
                        ? 'emerald'
                        : coach.status === 'pending'
                        ? 'amber'
                        : 'rose'
                    }
                  >
                    {coach.status.toUpperCase()}
                  </Badge>
                </td>
                <td className="text-xs text-slate-400">{formatDate(coach.created_at)}</td>
                <td className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    {coach.status === 'pending' && (
                      <Button
                        onClick={() => activateCoach(coach.id)}
                        size="sm"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs py-1"
                      >
                        Activate
                      </Button>
                    )}
                    {coach.status === 'active' && (
                      <Button
                        onClick={() => suspendCoach(coach.id)}
                        size="sm"
                        variant="ghost"
                        className="text-rose-400 hover:bg-rose-500/10 text-xs py-1"
                      >
                        Suspend
                      </Button>
                    )}
                    {coach.status === 'suspended' && (
                      <Button
                        onClick={() => activateCoach(coach.id)}
                        size="sm"
                        variant="ghost"
                        className="text-emerald-400 hover:bg-emerald-500/10 text-xs py-1"
                      >
                        Re-Activate
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
