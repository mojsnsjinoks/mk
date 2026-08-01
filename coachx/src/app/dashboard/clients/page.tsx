'use client';

import React, { useState } from 'react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Button, Badge, Avatar, Input } from '@/components/ui';
import { Client, ClientStatus } from '@/types';
import {
  Users,
  Search,
  Plus,
  Filter,
  MoreVertical,
  Mail,
  Phone,
  Calendar,
  Target,
  FileText,
  Activity,
  X,
  Edit,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Dumbbell,
  ShieldAlert,
  ChevronRight,
  HeartPulse
} from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

const EXTENDED_MOCK_CLIENTS: Client[] = [
  {
    id: 'client-1',
    coach_id: 'coach-1',
    full_name: 'David Miller',
    email: 'david.m@example.com',
    phone: '+1 (555) 111-2222',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    status: 'active',
    goals: 'Hypertrophy & Body Fat Loss',
    notes: 'Prior shoulder impingement, keep bench press angle neutral.',
    date_of_birth: '1992-05-14',
    height_cm: 182,
    weight_kg: 84.5,
    medical_notes: 'Right AC Joint tightness',
    emergency_contact: 'Wife: Jane Miller (+1 555 111 3333)',
    start_date: '2025-02-01',
    created_at: '2025-02-01T10:00:00Z',
    updated_at: '2026-07-28T10:00:00Z',
  },
  {
    id: 'client-2',
    coach_id: 'coach-1',
    full_name: 'Elena Rostova',
    email: 'elena.r@example.com',
    phone: '+1 (555) 333-4444',
    avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    status: 'active',
    goals: 'Marathon Prep & Core Strength',
    notes: 'Trains 4x/week outdoors, 2x strength in gym.',
    date_of_birth: '1996-08-22',
    height_cm: 168,
    weight_kg: 59.0,
    medical_notes: 'Mild asthma during cold weather',
    emergency_contact: 'Mother: Irina (+1 555 333 5555)',
    start_date: '2025-04-10',
    created_at: '2025-04-10T10:00:00Z',
    updated_at: '2026-07-25T10:00:00Z',
  },
  {
    id: 'client-3',
    coach_id: 'coach-1',
    full_name: 'Marcus Vance',
    email: 'marcus.vance@example.com',
    phone: '+1 (555) 456-7890',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    status: 'active',
    goals: 'Powerlifting 500kg Total',
    notes: 'Focus on squat depth & deadlift lockouts.',
    date_of_birth: '1989-11-03',
    height_cm: 188,
    weight_kg: 96.0,
    medical_notes: 'None',
    emergency_contact: 'Brother: Alex Vance (+1 555 456 7899)',
    start_date: '2025-01-15',
    created_at: '2025-01-15T10:00:00Z',
    updated_at: '2026-07-18T10:00:00Z',
  },
  {
    id: 'client-4',
    coach_id: 'coach-1',
    full_name: 'Sophia Williams',
    email: 'sophia.w@example.com',
    phone: '+1 (555) 888-9999',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    status: 'lead',
    goals: 'Post-partum Fitness Reset',
    notes: 'Requested consultation call for custom nutrition plan.',
    date_of_birth: '1994-03-30',
    height_cm: 165,
    weight_kg: 64.0,
    medical_notes: 'Cleared by physician 6 months post-partum',
    emergency_contact: 'Husband: Chris (+1 555 888 1010)',
    start_date: '2026-07-20',
    created_at: '2026-07-20T10:00:00Z',
    updated_at: '2026-07-20T10:00:00Z',
  },
  {
    id: 'client-5',
    coach_id: 'coach-1',
    full_name: 'James Anderson',
    email: 'james.a@example.com',
    phone: '+1 (555) 777-6666',
    avatar_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    status: 'inactive',
    goals: 'Weight Loss 15kg',
    notes: 'Completed 6-month contract, taking summer break.',
    date_of_birth: '1985-07-12',
    height_cm: 178,
    weight_kg: 88.0,
    medical_notes: 'Hypertension controlled by diet',
    emergency_contact: 'Wife: Sarah (+1 555 777 8888)',
    start_date: '2024-11-01',
    created_at: '2024-11-01T10:00:00Z',
    updated_at: '2026-05-30T10:00:00Z',
  },
];

export default function ClientsPage() {
  const { clients, addClient } = useDemoStore();

  const allClients = clients.length >= 5 ? clients : [...clients, ...EXTENDED_MOCK_CLIENTS.filter(m => !clients.some(c => c.id === m.id))];

  const [statusFilter, setStatusFilter] = useState<'all' | ClientStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form fields for new client
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    status: 'active' as ClientStatus,
    goals: '',
    height_cm: '175',
    weight_kg: '75',
    notes: '',
    medical_notes: '',
    emergency_contact: '',
  });

  const filteredClients = allClients.filter((c) => {
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesSearch =
      c.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.email && c.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (c.goals && c.goals.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.full_name) return;

    addClient({
      coach_id: 'coach-1',
      full_name: formData.full_name,
      email: formData.email || null,
      phone: formData.phone || null,
      avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.full_name}`,
      status: formData.status,
      goals: formData.goals || null,
      notes: formData.notes || null,
      date_of_birth: '1995-01-01',
      height_cm: parseFloat(formData.height_cm) || 175,
      weight_kg: parseFloat(formData.weight_kg) || 75,
      medical_notes: formData.medical_notes || null,
      emergency_contact: formData.emergency_contact || null,
      start_date: new Date().toISOString().split('T')[0],
    });

    setFormData({
      full_name: '',
      email: '',
      phone: '',
      status: 'active',
      goals: '',
      height_cm: '175',
      weight_kg: '75',
      notes: '',
      medical_notes: '',
      emergency_contact: '',
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Users className="w-7 h-7 text-violet-400" />
            Client Roster & Profiles
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your client roster, check health goals, progress notes, and emergency info.
          </p>
        </div>

        <Button variant="primary" onClick={() => setShowAddModal(true)}>
          <Plus className="w-4 h-4" />
          <span>Add New Client</span>
        </Button>
      </div>

      {/* FILTER TABS & SEARCH BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
        {/* Status Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          {(['all', 'active', 'inactive', 'lead'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                statusFilter === st
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/25'
                  : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {st === 'all' ? `All (${allClients.length})` : `${st} (${allClients.filter((c) => c.status === st).length})`}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, email, goals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {/* CLIENT CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client) => (
          <Card
            key={client.id}
            variant="card"
            className="flex flex-col justify-between space-y-4 hover:border-violet-500/40 transition-all cursor-pointer group"
            onClick={() => setSelectedClient(client)}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar src={client.avatar_url} name={client.full_name} size="lg" />
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-violet-400 transition-colors">
                      {client.full_name}
                    </h3>
                    <p className="text-xs text-slate-400 truncate max-w-[170px]">
                      {client.email || 'No email provided'}
                    </p>
                  </div>
                </div>
                <Badge
                  variant={
                    client.status === 'active'
                      ? 'emerald'
                      : client.status === 'lead'
                      ? 'violet'
                      : 'slate'
                  }
                >
                  {client.status.toUpperCase()}
                </Badge>
              </div>

              {/* Goal & Metrics */}
              <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Target className="w-3.5 h-3.5 text-violet-400" /> Goal:
                  </span>
                  <span className="font-semibold text-white truncate max-w-[150px]">{client.goals || 'General Fitness'}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800/50">
                  <span>Height: {client.height_cm ? `${client.height_cm} cm` : 'N/A'}</span>
                  <span>Weight: {client.weight_kg ? `${client.weight_kg} kg` : 'N/A'}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" /> Joined {formatDate(client.start_date)}
              </span>
              <span className="text-violet-400 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                View Details <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Card>
        ))}
      </div>

      {filteredClients.length === 0 && (
        <div className="p-12 text-center bg-slate-900/40 border border-slate-800 rounded-2xl space-y-3">
          <Users className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="text-base font-semibold text-white">No clients found</h3>
          <p className="text-xs text-slate-400">Try adjusting your filters or search terms.</p>
        </div>
      )}

      {/* CLIENT DETAIL DRAWER / MODAL */}
      {selectedClient && (
        <div className="modal-overlay" onClick={() => setSelectedClient(null)}>
          <div
            className="modal-content max-w-2xl p-6 space-y-6 animate-in fade-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-4">
                <Avatar src={selectedClient.avatar_url} name={selectedClient.full_name} size="xl" />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-white">{selectedClient.full_name}</h2>
                    <Badge
                      variant={
                        selectedClient.status === 'active'
                          ? 'emerald'
                          : selectedClient.status === 'lead'
                          ? 'violet'
                          : 'slate'
                      }
                    >
                      {selectedClient.status.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-violet-400" /> {selectedClient.email || 'No email'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-emerald-400" /> {selectedClient.phone || 'No phone'}
                    </span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedClient(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Metrics Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-center">
                <p className="text-[11px] font-semibold text-slate-400 uppercase">Height</p>
                <p className="text-lg font-bold text-white mt-1">
                  {selectedClient.height_cm ? `${selectedClient.height_cm} cm` : 'N/A'}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-center">
                <p className="text-[11px] font-semibold text-slate-400 uppercase">Weight</p>
                <p className="text-lg font-bold text-white mt-1">
                  {selectedClient.weight_kg ? `${selectedClient.weight_kg} kg` : 'N/A'}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-center">
                <p className="text-[11px] font-semibold text-slate-400 uppercase">Start Date</p>
                <p className="text-xs font-bold text-white mt-2">{formatDate(selectedClient.start_date)}</p>
              </div>
            </div>

            {/* Goals & Medical Notes */}
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/80 space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-violet-400 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> Primary Fitness Goal
                </h4>
                <p className="text-sm font-medium text-white">{selectedClient.goals || 'General health & fitness'}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/80 space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                  <HeartPulse className="w-4 h-4" /> Medical & Injury History
                </h4>
                <p className="text-sm text-slate-300">{selectedClient.medical_notes || 'No reported medical conditions or injuries.'}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/80 space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" /> Emergency Contact
                </h4>
                <p className="text-sm text-slate-300">{selectedClient.emergency_contact || 'None listed'}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/80 space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <FileText className="w-4 h-4" /> Coach Progress Notes
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">{selectedClient.notes || 'No additional notes added yet.'}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <Button variant="secondary" size="sm" onClick={() => setSelectedClient(null)}>
                Close Drawer
              </Button>
              <div className="flex items-center gap-2">
                <Button variant="primary" size="sm" onClick={() => alert(`Assigned custom program to ${selectedClient.full_name}!`)}>
                  <Dumbbell className="w-4 h-4" /> Assign Program
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD NEW CLIENT FORM MODAL */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content max-w-lg p-6 space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-violet-400" />
                Add New Client
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateClient} className="space-y-4">
              <Input
                label="Full Name *"
                placeholder="e.g. Marcus Vance"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="marcus@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <Input
                  label="Phone Number"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as ClientStatus })}
                    className="input-base bg-slate-900"
                  >
                    <option value="active">Active</option>
                    <option value="lead">Lead</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <Input
                  label="Height (cm)"
                  type="number"
                  value={formData.height_cm}
                  onChange={(e) => setFormData({ ...formData, height_cm: e.target.value })}
                />
                <Input
                  label="Weight (kg)"
                  type="number"
                  value={formData.weight_kg}
                  onChange={(e) => setFormData({ ...formData, weight_kg: e.target.value })}
                />
              </div>

              <Input
                label="Fitness Goals"
                placeholder="e.g. Muscle gain, 10% Bodyfat target"
                value={formData.goals}
                onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
              />

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Medical Notes / Limitations
                </label>
                <textarea
                  rows={2}
                  placeholder="Any injuries, past surgeries, or allergies..."
                  value={formData.medical_notes}
                  onChange={(e) => setFormData({ ...formData, medical_notes: e.target.value })}
                  className="input-base"
                />
              </div>

              <Input
                label="Emergency Contact"
                placeholder="e.g. Spouse: Jane (+1 555 123 4567)"
                value={formData.emergency_contact}
                onChange={(e) => setFormData({ ...formData, emergency_contact: e.target.value })}
              />

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <Button type="button" variant="ghost" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Save Client
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
