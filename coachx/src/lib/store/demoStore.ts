'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Profile, Client, Program, Invoice, Payment, SupportTicket, Plan } from '@/types';

interface DemoStoreState {
  currentUser: Profile | null;
  coaches: Profile[];
  clients: Client[];
  programs: Program[];
  invoices: Invoice[];
  payments: Payment[];
  tickets: SupportTicket[];
  plans: Plan[];
  
  // Actions
  loginAs: (role: 'coach' | 'super_admin', email?: string) => Profile | null;
  logout: () => void;
  signupCoach: (data: { full_name: string; email: string; specialty: string; business_name?: string }) => Profile;
  approveCoach: (coachId: string) => void;
  suspendCoach: (coachId: string) => void;
  activateCoach: (coachId: string) => void;
  addClient: (client: Omit<Client, 'id' | 'created_at' | 'updated_at'>) => void;
  addProgram: (program: Omit<Program, 'id' | 'created_at' | 'updated_at'>) => void;
  addInvoice: (invoice: Omit<Invoice, 'id' | 'created_at' | 'updated_at'>) => void;
  createTicket: (ticket: Omit<SupportTicket, 'id' | 'created_at' | 'updated_at'>) => void;
}

const INITIAL_PLANS: Plan[] = [
  {
    id: 'plan-1',
    name: 'Starter',
    description: 'Perfect for new coaches getting started',
    price_monthly: 29,
    price_yearly: 290,
    features: ['Up to 10 clients', 'Basic programs', 'Email support', 'Basic analytics', '1 nutrition plan template'],
    max_clients: 10,
    is_active: true,
    is_popular: false,
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'plan-2',
    name: 'Professional',
    description: 'For growing coaching businesses',
    price_monthly: 79,
    price_yearly: 790,
    features: ['Up to 50 clients', 'Unlimited programs', 'Priority support', 'Advanced analytics', 'AI Coach assistant', 'Custom branding', 'Invoice management', 'Unlimited nutrition plans'],
    max_clients: 50,
    is_active: true,
    is_popular: true,
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'plan-3',
    name: 'Enterprise',
    description: 'For established coaching organizations',
    price_monthly: 149,
    price_yearly: 1490,
    features: ['Unlimited clients', 'Unlimited everything', '24/7 dedicated support', 'Custom integrations', 'AI Coach Pro', 'White-label option', 'API access', 'Team management', 'Revenue analytics'],
    max_clients: null,
    is_active: true,
    is_popular: false,
    sort_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const INITIAL_COACHES: Profile[] = [
  {
    id: 'coach-1',
    email: 'alex.rivera@fitcoach.io',
    full_name: 'Alex Rivera',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    bio: 'Elite Strength & Performance Coach with 8+ years helping executives transform their physique.',
    specialty: 'Personal Training',
    phone: '+1 (555) 234-5678',
    website: 'https://alexriverafit.com',
    social_links: { instagram: '@alexriverafit', twitter: '@alexriverafit' },
    role: 'coach',
    status: 'active',
    business_name: 'Apex Performance',
    timezone: 'America/New_York',
    created_at: '2025-01-15T10:00:00Z',
    updated_at: '2026-07-20T14:30:00Z',
  },
  {
    id: 'coach-2',
    email: 'sarah.chen@mindbody.fit',
    full_name: 'Sarah Chen',
    avatar_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    bio: 'Holistic Functional Fitness & Nutrition Specialist.',
    specialty: 'Nutrition Coaching',
    phone: '+1 (555) 987-6543',
    website: 'https://sarahchenfit.com',
    social_links: { instagram: '@sarahchennutrition' },
    role: 'coach',
    status: 'active',
    business_name: 'Mind & Muscle Lab',
    timezone: 'America/Los_Angeles',
    created_at: '2025-03-01T12:00:00Z',
    updated_at: '2026-07-15T09:15:00Z',
  },
  {
    id: 'coach-pending-1',
    email: 'marcus.vance@beastmode.com',
    full_name: 'Marcus Vance',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    bio: 'CrossFit L2 Trainer & Endurance Athlete.',
    specialty: 'CrossFit',
    phone: '+1 (555) 456-7890',
    website: '',
    social_links: {},
    role: 'coach',
    status: 'pending',
    business_name: 'Vance Hybrid Fitness',
    timezone: 'America/Chicago',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'admin-1',
    email: 'admin@coachx.app',
    full_name: 'Super Administrator',
    avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    bio: 'Head of Operations at CoachX',
    specialty: 'System Admin',
    phone: '+1 (800) 555-0199',
    website: 'https://coachx.app',
    social_links: {},
    role: 'super_admin',
    status: 'active',
    business_name: 'CoachX HQ',
    timezone: 'UTC',
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z',
  }
];

const INITIAL_CLIENTS: Client[] = [
  {
    id: 'client-1',
    coach_id: 'coach-1',
    full_name: 'David Miller',
    email: 'david.m@example.com',
    phone: '+1 (555) 111-2222',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    status: 'active',
    goals: 'Hypertrophy & Fat Loss',
    notes: 'Prior shoulder impringement, keep bench press angle neutral.',
    date_of_birth: '1992-05-14',
    height_cm: 182,
    weight_kg: 84.5,
    medical_notes: 'None',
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
    goals: 'Marathon Preparation & Core Strength',
    notes: 'Trains 4x/week outdoors, 2x strength in gym.',
    date_of_birth: '1996-08-22',
    height_cm: 168,
    weight_kg: 59.0,
    medical_notes: 'Mild asthma',
    emergency_contact: 'Mother (+1 555 333 5555)',
    start_date: '2025-04-10',
    created_at: '2025-04-10T10:00:00Z',
    updated_at: '2026-07-25T10:00:00Z',
  },
];

const INITIAL_PROGRAMS: Program[] = [
  {
    id: 'prog-1',
    coach_id: 'coach-1',
    name: '12-Week Hypertrophy Mastery',
    description: '4-day upper/lower split optimized for progressive overload and muscular endurance.',
    duration_weeks: 12,
    difficulty: 'advanced',
    category: 'Hypertrophy',
    is_template: true,
    created_at: '2025-01-20T10:00:00Z',
    updated_at: '2026-06-15T10:00:00Z',
  },
  {
    id: 'prog-2',
    coach_id: 'coach-1',
    name: 'Functional Core & Mobility',
    description: '3-day bodyweight and kettlebell mobility routine for longevity.',
    duration_weeks: 6,
    difficulty: 'beginner',
    category: 'Mobility',
    is_template: true,
    created_at: '2025-03-05T10:00:00Z',
    updated_at: '2026-07-01T10:00:00Z',
  },
];

export const useDemoStore = create<DemoStoreState>()(
  persist(
    (set, get) => ({
      currentUser: INITIAL_COACHES[0], // Default logged in as Coach 1
      coaches: INITIAL_COACHES,
      clients: INITIAL_CLIENTS,
      programs: INITIAL_PROGRAMS,
      invoices: [],
      payments: [],
      tickets: [],
      plans: INITIAL_PLANS,

      loginAs: (role, email) => {
        const { coaches } = get();
        let target = coaches.find((c) => (email ? c.email === email : c.role === role));
        if (!target) {
          target = coaches.find((c) => c.role === role);
        }
        if (target) {
          set({ currentUser: target });
          return target;
        }
        return null;
      },

      logout: () => set({ currentUser: null }),

      signupCoach: (data) => {
        const newCoach: Profile = {
          id: `coach-${Date.now()}`,
          email: data.email,
          full_name: data.full_name,
          avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.full_name}`,
          bio: 'Fitness professional building their online business.',
          specialty: data.specialty,
          phone: '',
          website: '',
          social_links: {},
          role: 'coach',
          status: 'pending', // REQUIRED BY FLOW
          business_name: data.business_name || `${data.full_name} Coaching`,
          timezone: 'America/New_York',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        set((state) => ({
          coaches: [newCoach, ...state.coaches],
          currentUser: newCoach,
        }));

        return newCoach;
      },

      approveCoach: (coachId) => {
        set((state) => ({
          coaches: state.coaches.map((c) =>
            c.id === coachId ? { ...c, status: 'active', updated_at: new Date().toISOString() } : c
          ),
          currentUser:
            state.currentUser?.id === coachId
              ? { ...state.currentUser, status: 'active', updated_at: new Date().toISOString() }
              : state.currentUser,
        }));
      },

      suspendCoach: (coachId) => {
        set((state) => ({
          coaches: state.coaches.map((c) =>
            c.id === coachId ? { ...c, status: 'suspended', updated_at: new Date().toISOString() } : c
          ),
          currentUser:
            state.currentUser?.id === coachId
              ? { ...state.currentUser, status: 'suspended', updated_at: new Date().toISOString() }
              : state.currentUser,
        }));
      },

      activateCoach: (coachId) => {
        set((state) => ({
          coaches: state.coaches.map((c) =>
            c.id === coachId ? { ...c, status: 'active', updated_at: new Date().toISOString() } : c
          ),
          currentUser:
            state.currentUser?.id === coachId
              ? { ...state.currentUser, status: 'active', updated_at: new Date().toISOString() }
              : state.currentUser,
        }));
      },

      addClient: (clientData) => {
        const newClient: Client = {
          ...clientData,
          id: `client-${Date.now()}`,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        set((state) => ({ clients: [newClient, ...state.clients] }));
      },

      addProgram: (programData) => {
        const newProgram: Program = {
          ...programData,
          id: `prog-${Date.now()}`,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        set((state) => ({ programs: [newProgram, ...state.programs] }));
      },

      addInvoice: (invoiceData) => {
        const newInv: Invoice = {
          ...invoiceData,
          id: `inv-${Date.now()}`,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        set((state) => ({ invoices: [newInv, ...state.invoices] }));
      },

      createTicket: (ticketData) => {
        const newTicket: SupportTicket = {
          ...ticketData,
          id: `ticket-${Date.now()}`,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        set((state) => ({ tickets: [newTicket, ...state.tickets] }));
      },
    }),
    {
      name: 'coachx-demo-storage',
    }
  )
);
