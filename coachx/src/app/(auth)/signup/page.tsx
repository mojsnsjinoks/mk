'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserPlus, Sparkles, CheckCircle2 } from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Button, Input } from '@/components/ui';
import { SPECIALTIES } from '@/lib/utils/constants';

export default function SignupPage() {
  const router = useRouter();
  const { signupCoach } = useDemoStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [specialty, setSpecialty] = useState<any>(SPECIALTIES[0]);
  const [businessName, setBusinessName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Signup creates account with status = 'pending'
    signupCoach({
      full_name: fullName,
      email,
      specialty,
      business_name: businessName,
    });

    // EXACT USER FLOW: Account status = Pending -> User is redirected to a "Waiting for Approval" page
    router.push('/waiting-approval');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white">
          Create Coach Account
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Start your 14-day trial. Registration requires super admin review.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Marcus Vance"
        />

        <Input
          label="Work Email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="marcus@vancefit.com"
        />

        <Input
          label="Business / Brand Name"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          placeholder="Vance Hybrid Athletics"
        />

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Primary Coaching Specialty
          </label>
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="input-base bg-slate-900"
          >
            {SPECIALTIES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Newly registered coach accounts require Super Admin activation before full dashboard access.</span>
        </div>

        <Button type="submit" size="lg" className="w-full">
          <UserPlus className="w-4 h-4" /> Create Account & Request Approval
        </Button>
      </form>

      <p className="text-xs text-slate-400 text-center">
        Already registered?{' '}
        <Link href="/login" className="text-violet-400 font-semibold hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
