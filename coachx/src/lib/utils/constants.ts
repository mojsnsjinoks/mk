export const APP_NAME = 'CoachX';
export const APP_TAGLINE = 'Elevate Your Coaching Game';
export const APP_DESCRIPTION = 'The all-in-one platform for personal trainers and online fitness coaches to manage clients, programs, nutrition, and grow their business.';
export const APP_URL = 'https://coachx.app';

export const NAV_LINKS = [
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const;

export const FOOTER_LINKS = {
  product: [
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'AI Coach', href: '/features#ai-coach' },
    { label: 'Integrations', href: '/features#integrations' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/about#careers' },
    { label: 'Contact', href: '/contact' },
  ],
  resources: [
    { label: 'Help Center', href: '/faq' },
    { label: 'API Docs', href: '/docs' },
    { label: 'Community', href: '/community' },
    { label: 'Status', href: '/status' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/privacy#cookies' },
  ],
} as const;

export const COACH_SIDEBAR_LINKS = [
  { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Clients', href: '/dashboard/clients', icon: 'Users' },
  { label: 'Programs', href: '/dashboard/programs', icon: 'Dumbbell' },
  { label: 'Nutrition', href: '/dashboard/nutrition', icon: 'Apple' },
  { label: 'Calendar', href: '/dashboard/calendar', icon: 'Calendar' },
  { label: 'Messages', href: '/dashboard/messages', icon: 'MessageSquare' },
  { label: 'Invoices', href: '/dashboard/invoices', icon: 'FileText' },
  { label: 'Payments', href: '/dashboard/payments', icon: 'CreditCard' },
  { label: 'Analytics', href: '/dashboard/analytics', icon: 'BarChart3' },
  { label: 'AI Coach', href: '/dashboard/ai-coach', icon: 'Sparkles' },
] as const;

export const COACH_SIDEBAR_BOTTOM_LINKS = [
  { label: 'Settings', href: '/dashboard/settings', icon: 'Settings' },
  { label: 'Profile', href: '/dashboard/profile', icon: 'User' },
] as const;

export const ADMIN_SIDEBAR_LINKS = [
  { label: 'Overview', href: '/admin', icon: 'LayoutDashboard' },
  { label: 'Coaches', href: '/admin/coaches', icon: 'Users' },
  { label: 'Pending Approvals', href: '/admin/pending', icon: 'UserCheck' },
  { label: 'Subscriptions', href: '/admin/subscriptions', icon: 'CreditCard' },
  { label: 'Payments', href: '/admin/payments', icon: 'DollarSign' },
  { label: 'Revenue', href: '/admin/revenue', icon: 'TrendingUp' },
  { label: 'Plans', href: '/admin/plans', icon: 'Package' },
  { label: 'Support Tickets', href: '/admin/tickets', icon: 'LifeBuoy' },
  { label: 'Analytics', href: '/admin/analytics', icon: 'BarChart3' },
] as const;

export const ADMIN_SIDEBAR_BOTTOM_LINKS = [
  { label: 'Settings', href: '/admin/settings', icon: 'Settings' },
  { label: 'Admins', href: '/admin/admins', icon: 'Shield' },
] as const;

export const SPECIALTIES = [
  'Personal Training',
  'Online Coaching',
  'Nutrition Coaching',
  'Yoga & Mindfulness',
  'CrossFit',
  'Strength & Conditioning',
  'Bodybuilding',
  'Sports Performance',
  'Rehabilitation',
  'Group Fitness',
  'HIIT & Functional',
  'Pilates',
] as const;

export const PLAN_FEATURES = {
  starter: [
    'Up to 10 clients',
    'Basic programs',
    'Email support',
    'Basic analytics',
    '1 nutrition plan template',
  ],
  professional: [
    'Up to 50 clients',
    'Unlimited programs',
    'Priority support',
    'Advanced analytics',
    'AI Coach assistant',
    'Custom branding',
    'Invoice management',
    'Unlimited nutrition plans',
  ],
  enterprise: [
    'Unlimited clients',
    'Unlimited everything',
    '24/7 dedicated support',
    'Custom integrations',
    'AI Coach Pro',
    'White-label option',
    'API access',
    'Team management',
    'Revenue analytics',
  ],
} as const;
