'use client';

import React from 'react';
import { Shield, Plus } from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Badge, Button, Avatar } from '@/components/ui';

export default function AdminAdminsPage() {
  const { coaches } = useDemoStore();
  const admins = coaches.filter((c) => c.role === 'super_admin');

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
            <Shield className="w-6 h-6 text-rose-400" />
            Super Administrators Management
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage super admin team privileges and access keys.
          </p>
        </div>
        <Button size="sm" className="bg-rose-600 hover:bg-rose-500 text-white">
          <Plus className="w-4 h-4" />
          <span>Invite Admin</span>
        </Button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Admin Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Access Level</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((a) => (
              <tr key={a.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <Avatar name={a.full_name} src={a.avatar_url} size="sm" />
                    <span className="font-semibold text-white">{a.full_name}</span>
                  </div>
                </td>
                <td className="text-slate-300">{a.email}</td>
                <td>
                  <Badge variant="rose">SUPER ADMIN</Badge>
                </td>
                <td>
                  <Badge variant="emerald">ACTIVE</Badge>
                </td>
                <td className="text-xs text-slate-400 font-mono">FULL_ROOT_ACCESS</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
