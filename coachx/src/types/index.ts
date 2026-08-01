// ============================================
// CoachX — Shared TypeScript Types
// ============================================

export type UserRole = 'coach' | 'super_admin';
export type AccountStatus = 'pending' | 'active' | 'suspended';
export type SubscriptionStatus = 'trialing' | 'active' | 'past_due' | 'canceled';
export type ClientStatus = 'active' | 'inactive' | 'lead';
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'canceled';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
export type EventType = 'session' | 'appointment' | 'reminder' | 'other';
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'elite';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  bio: string | null;
  specialty: string | null;
  phone: string | null;
  website: string | null;
  social_links: Record<string, string>;
  role: UserRole;
  status: AccountStatus;
  business_name: string | null;
  timezone: string;
  created_at: string;
  updated_at: string;
}

export interface Plan {
  id: string;
  name: string;
  description: string | null;
  price_monthly: number;
  price_yearly: number | null;
  features: string[];
  max_clients: number | null;
  is_active: boolean;
  is_popular: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Subscription {
  id: string;
  coach_id: string;
  plan_id: string;
  status: SubscriptionStatus;
  current_period_start: string | null;
  current_period_end: string | null;
  cancel_at: string | null;
  canceled_at: string | null;
  trial_end: string | null;
  stripe_subscription_id: string | null;
  created_at: string;
  updated_at: string;
  plan?: Plan;
  coach?: Profile;
}

export interface Client {
  id: string;
  coach_id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  avatar_url: string | null;
  status: ClientStatus;
  goals: string | null;
  notes: string | null;
  date_of_birth: string | null;
  height_cm: number | null;
  weight_kg: number | null;
  medical_notes: string | null;
  emergency_contact: string | null;
  start_date: string;
  created_at: string;
  updated_at: string;
}

export interface Program {
  id: string;
  coach_id: string;
  name: string;
  description: string | null;
  duration_weeks: number | null;
  difficulty: DifficultyLevel;
  category: string | null;
  is_template: boolean;
  created_at: string;
  updated_at: string;
  exercises?: ProgramExercise[];
}

export interface ProgramExercise {
  id: string;
  program_id: string;
  name: string;
  description: string | null;
  sets: number | null;
  reps: string | null;
  weight: string | null;
  rest_seconds: number | null;
  day_number: number | null;
  sort_order: number;
  video_url: string | null;
  notes: string | null;
  created_at: string;
}

export interface NutritionPlan {
  id: string;
  coach_id: string;
  name: string;
  description: string | null;
  daily_calories: number | null;
  protein_g: number | null;
  carbs_g: number | null;
  fat_g: number | null;
  notes: string | null;
  is_template: boolean;
  created_at: string;
  updated_at: string;
  meals?: NutritionMeal[];
}

export interface NutritionMeal {
  id: string;
  plan_id: string;
  name: string;
  time: string | null;
  foods: FoodItem[];
  calories: number | null;
  sort_order: number;
  created_at: string;
}

export interface FoodItem {
  name: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface CalendarEvent {
  id: string;
  coach_id: string;
  client_id: string | null;
  title: string;
  description: string | null;
  event_type: EventType;
  start_time: string;
  end_time: string;
  is_recurring: boolean;
  recurrence_rule: string | null;
  color: string;
  location: string | null;
  created_at: string;
  updated_at: string;
  client?: Client;
}

export interface Message {
  id: string;
  sender_id: string;
  recipient_id: string;
  content: string;
  is_read: boolean;
  read_at: string | null;
  created_at: string;
  sender?: Profile;
  recipient?: Profile;
}

export interface Invoice {
  id: string;
  coach_id: string;
  client_id: string;
  invoice_number: string;
  amount: number;
  tax: number;
  total: number;
  status: InvoiceStatus;
  due_date: string | null;
  paid_date: string | null;
  items: InvoiceItem[];
  notes: string | null;
  created_at: string;
  updated_at: string;
  client?: Client;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface Payment {
  id: string;
  coach_id: string;
  invoice_id: string | null;
  subscription_id: string | null;
  amount: number;
  currency: string;
  status: PaymentStatus;
  payment_method: string | null;
  stripe_payment_id: string | null;
  description: string | null;
  created_at: string;
}

export interface SupportTicket {
  id: string;
  coach_id: string;
  assigned_to: string | null;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  created_at: string;
  updated_at: string;
  coach?: Profile;
  messages?: TicketMessage[];
}

export interface TicketMessage {
  id: string;
  ticket_id: string;
  sender_id: string;
  content: string;
  created_at: string;
  sender?: Profile;
}

export interface BlogPost {
  id: string;
  author_id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  category: string | null;
  tags: string[];
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  author?: Profile;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

// Dashboard stat card
export interface StatCard {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: string;
}

// Chart data
export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}
