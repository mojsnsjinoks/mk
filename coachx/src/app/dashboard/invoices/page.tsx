'use client';

import React, { useState } from 'react';
import { FileText, Plus, Search, Eye, Send, DollarSign } from 'lucide-react';
import { Card, Badge, Button, Avatar, Input } from '@/components/ui';
import { formatCurrency, formatDate } from '@/lib/utils/formatters';

const INVOICES = [
  { id: 'INV-001', client: 'David Miller', amount: 450, tax: 45, total: 495, status: 'paid' as const, due: '2026-07-15', paid: '2026-07-14', items: [{ desc: 'Monthly Training (July)', qty: 1, rate: 450, amount: 450 }] },
  { id: 'INV-002', client: 'Elena Rostova', amount: 350, tax: 35, total: 385, status: 'sent' as const, due: '2026-08-01', paid: null, items: [{ desc: 'Monthly Training (August)', qty: 1, rate: 350, amount: 350 }] },
  { id: 'INV-003', client: 'James Park', amount: 600, tax: 60, total: 660, status: 'overdue' as const, due: '2026-07-01', paid: null, items: [{ desc: 'Quarterly Training Package', qty: 1, rate: 600, amount: 600 }] },
  { id: 'INV-004', client: 'Sofia Martinez', amount: 200, tax: 20, total: 220, status: 'draft' as const, due: '2026-08-15', paid: null, items: [{ desc: 'Nutrition Consultation', qty: 1, rate: 200, amount: 200 }] },
];

const statusColors = { paid: 'emerald', sent: 'violet', overdue: 'rose', draft: 'slate', canceled: 'slate' } as const;

export default function InvoicesPage() {
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  const filtered = INVOICES.filter((inv) =>
    inv.client.toLowerCase().includes(search.toLowerCase()) || inv.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-violet-400" /> Invoices
          </h1>
          <p className="text-slate-400 text-sm mt-1">Create, send, and track client invoices.</p>
        </div>
        <Button size="sm" onClick={() => setShowCreate(!showCreate)}>
          <Plus className="w-4 h-4" /> Create Invoice
        </Button>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card variant="card" className="p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Total Revenue</p>
          <p className="text-xl font-bold text-white">{formatCurrency(1760)}</p>
        </Card>
        <Card variant="card" className="p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Outstanding</p>
          <p className="text-xl font-bold text-amber-400">{formatCurrency(1045)}</p>
        </Card>
        <Card variant="card" className="p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Overdue</p>
          <p className="text-xl font-bold text-rose-400">{formatCurrency(660)}</p>
        </Card>
        <Card variant="card" className="p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Paid (Month)</p>
          <p className="text-xl font-bold text-emerald-400">{formatCurrency(495)}</p>
        </Card>
      </div>

      {/* Search */}
      <div className="relative w-full sm:w-80">
        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        <input type="text" placeholder="Search invoices..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-base pl-9 text-xs" />
      </div>

      {/* Create Invoice Modal */}
      {showCreate && (
        <Card variant="card" className="p-6 space-y-4 border-violet-500/30">
          <h3 className="font-semibold text-white">New Invoice</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Client Name" placeholder="David Miller" />
            <Input label="Amount ($)" type="number" placeholder="450" />
            <Input label="Due Date" type="date" />
            <Input label="Description" placeholder="Monthly Training Package" />
          </div>
          <div className="flex gap-2">
            <Button size="sm"><Send className="w-3.5 h-3.5" /> Create & Send</Button>
            <Button size="sm" variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
          </div>
        </Card>
      )}

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Client</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Due Date</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inv) => (
              <tr key={inv.id}>
                <td className="font-mono text-xs text-violet-400 font-semibold">{inv.id}</td>
                <td className="font-semibold text-white">{inv.client}</td>
                <td className="font-bold text-white">{formatCurrency(inv.total)}</td>
                <td><Badge variant={statusColors[inv.status]}>{inv.status.toUpperCase()}</Badge></td>
                <td className="text-xs text-slate-400">{formatDate(inv.due)}</td>
                <td className="text-right">
                  <Button size="sm" variant="ghost" className="text-xs py-1"><Eye className="w-3.5 h-3.5" /> View</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
