'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Zap } from 'lucide-react';
import { Card, Button, Badge } from '@/components/ui';
import { useDemoStore } from '@/lib/store/demoStore';
import { formatCurrency } from '@/lib/utils/formatters';

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const { plans } = useDemoStore();

  return (
    <div className="py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center space-y-6">
        <Badge variant="violet">SIMPLE TRANSPARENT PRICING</Badge>
        <h1 className="text-4xl sm:text-6xl font-extrabold font-[family-name:var(--font-outfit)] text-white">
          Predictable Pricing for <span className="gradient-text">Every Stage</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          No hidden fees. Choose the plan that fits your client roster and unlock full access.
        </p>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 pt-4">
          <span className={`text-sm font-semibold ${!annual ? 'text-white' : 'text-slate-400'}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className="w-14 h-8 rounded-full bg-slate-800 border border-slate-700 p-1 transition-colors relative"
          >
            <div
              className={`w-6 h-6 rounded-full bg-violet-500 transition-transform ${
                annual ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={`text-sm font-semibold flex items-center gap-2 ${annual ? 'text-white' : 'text-slate-400'}`}>
            Annual Billing
            <Badge variant="emerald">SAVE 20%</Badge>
          </span>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => {
          const price = annual && plan.price_yearly ? Math.round(plan.price_yearly / 12) : plan.price_monthly;

          return (
            <Card
              key={plan.id}
              variant="card"
              className={`p-8 space-y-8 flex flex-col justify-between relative ${
                plan.is_popular ? 'border-violet-500 shadow-2xl shadow-violet-500/10' : ''
              }`}
            >
              {plan.is_popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <Badge variant="violet">MOST POPULAR</Badge>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-outfit)]">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 min-h-[36px]">{plan.description}</p>
                </div>

                <div>
                  <span className="text-4xl font-extrabold text-white">{formatCurrency(price)}</span>
                  <span className="text-xs text-slate-400">/month</span>
                </div>

                <div className="space-y-3 pt-6 border-t border-slate-800">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link href="/signup" className="w-full">
                <Button variant={plan.is_popular ? 'primary' : 'secondary'} className="w-full">
                  Get Started
                </Button>
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
