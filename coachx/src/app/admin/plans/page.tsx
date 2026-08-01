'use client';

import React, { useState } from 'react';
import { Package, Check, Plus, Edit2 } from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Badge, Button } from '@/components/ui';
import { formatCurrency } from '@/lib/utils/formatters';

export default function AdminPlansPage() {
  const { plans } = useDemoStore();

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-rose-400" />
            Subscription Plans Management
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Configure pricing tiers, features, client limits, and promotions.
          </p>
        </div>
        <Button size="sm" className="bg-rose-600 hover:bg-rose-500 text-white">
          <Plus className="w-4 h-4" />
          <span>Create Plan</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} variant="card" className="space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                {plan.is_popular && <Badge variant="rose">MOST POPULAR</Badge>}
              </div>
              <p className="text-xs text-slate-400 min-h-[36px]">{plan.description}</p>
              <div>
                <span className="text-3xl font-extrabold text-white">
                  {formatCurrency(plan.price_monthly)}
                </span>
                <span className="text-xs text-slate-400">/month</span>
              </div>
              <div className="pt-4 border-t border-slate-800 space-y-2">
                <p className="text-xs font-semibold text-slate-300 uppercase">Features:</p>
                {plan.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <Button variant="secondary" size="sm" className="w-full">
              <Edit2 className="w-3.5 h-3.5" />
              <span>Edit Pricing & Limits</span>
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
