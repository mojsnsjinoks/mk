'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDemoStore } from '@/lib/store/demoStore';
import { COACH_SIDEBAR_LINKS, COACH_SIDEBAR_BOTTOM_LINKS } from '@/lib/utils/constants';
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  Apple,
  Calendar,
  MessageSquare,
  FileText,
  CreditCard,
  BarChart3,
  Sparkles,
  Settings,
  User,
  Search,
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  X,
  ShieldAlert,
  Clock,
  CheckCircle,
  Zap,
  ArrowRight,
  UserCheck,
  Building,
  Mail,
  ExternalLink,
  Check
} from 'lucide-react';
import { Avatar, Badge } from '@/components/ui';

// Icon mapper for dynamic icon strings from constants
const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard,
  Users,
  Dumbbell,
  Apple,
  Calendar,
  MessageSquare,
  FileText,
  CreditCard,
  BarChart3,
  Sparkles,
  Settings,
  User,
};

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
  type: 'client' | 'payment' | 'system' | 'ai';
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'New Client Signed Up',
    message: 'David Miller completed intake form & subscribed.',
    time: '10m ago',
    unread: true,
    type: 'client',
  },
  {
    id: 'n2',
    title: 'Invoice Paid',
    message: 'Elena Rostova paid Invoice #INV-2026-004 ($250.00)',
    time: '1h ago',
    unread: true,
    type: 'payment',
  },
  {
    id: 'n3',
    title: 'AI Workout Generated',
    message: '12-Week Hypertrophy program generated for Marcus.',
    time: '3h ago',
    unread: false,
    type: 'ai',
  },
  {
    id: 'n4',
    title: 'Session Reminder',
    message: 'Upcoming session with David Miller today at 4:00 PM.',
    time: '5h ago',
    unread: false,
    type: 'system',
  },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, coaches, loginAs, logout, activateCoach } = useDemoStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
          <p className="text-slate-400 text-sm font-medium">Loading CoachX Dashboard...</p>
        </div>
      </div>
    );
  }

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const clearNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Search shortcuts & quick actions
  const searchResults = searchQuery.trim()
    ? [
        { label: 'David Miller', type: 'Client', href: '/dashboard/clients' },
        { label: 'Elena Rostova', type: 'Client', href: '/dashboard/clients' },
        { label: '12-Week Hypertrophy Mastery', type: 'Program', href: '/dashboard/programs' },
        { label: 'High Protein Cutting Plan', type: 'Nutrition', href: '/dashboard/nutrition' },
        { label: 'Invoice #INV-2026-004', type: 'Invoice', href: '/dashboard/invoices' },
      ].filter((item) => item.label.toLowerCase().includes(searchQuery.toLowerCase()) || item.type.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleSelectCoach = (coachId: string) => {
    const coach = coaches.find((c) => c.id === coachId);
    if (coach) {
      loginAs('coach', coach.email);
    }
    setUserDropdownOpen(false);
  };

  // Check user status guard
  const isPending = currentUser?.status === 'pending';
  const isSuspended = currentUser?.status === 'suspended';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans antialiased selection:bg-violet-500 selection:text-white">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-600/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px]" />
      </div>

      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:sticky top-0 bottom-0 left-0 z-50 w-64 bg-slate-900/90 backdrop-blur-xl border-r border-slate-800/80 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full overflow-y-auto px-4 py-5 custom-scrollbar">
          {/* LOGO */}
          <div className="flex items-center justify-between px-2 mb-8">
            <Link href="/dashboard" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/25 group-hover:shadow-violet-500/40 transition-all duration-300">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight text-white flex items-center gap-1.5">
                  Coach<span className="text-violet-400">X</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">
                    Pro
                  </span>
                </span>
                <span className="text-[11px] text-slate-400 font-medium">Coach Dashboard</span>
              </div>
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* MAIN NAV ITEMS (10 items) */}
          <div className="space-y-1 mb-6">
            <div className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Core Management
            </div>
            {COACH_SIDEBAR_LINKS.map((item) => {
              const Icon = iconMap[item.icon] || LayoutDashboard;
              const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`sidebar-link group ${isActive ? 'active' : ''}`}
                >
                  <Icon
                    className={`w-4 h-4 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? 'text-violet-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  <span className="flex-1 font-medium">{item.label}</span>
                  {item.label === 'AI Coach' && (
                    <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 text-white animate-pulse">
                      AI
                    </span>
                  )}
                  {item.label === 'Messages' && (
                    <span className="w-2 h-2 rounded-full bg-violet-400 glow-sm" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* BOTTOM NAV ITEMS (2 items) */}
          <div className="mt-auto pt-4 border-t border-slate-800/80 space-y-1">
            <div className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Account & Preference
            </div>
            {COACH_SIDEBAR_BOTTOM_LINKS.map((item) => {
              const Icon = iconMap[item.icon] || Settings;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`sidebar-link group ${isActive ? 'active' : ''}`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-violet-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}

            {/* Quick Switch Coach Banner */}
            <div className="pt-3">
              <div className="p-3 rounded-xl bg-slate-850 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Logged in as:</span>
                  <Badge variant={currentUser?.status === 'active' ? 'emerald' : 'amber'}>
                    {currentUser?.status || 'Active'}
                  </Badge>
                </div>
                <div className="flex items-center gap-2.5">
                  <Avatar src={currentUser?.avatar_url} name={currentUser?.full_name || 'Coach'} size="sm" />
                  <div className="overflow-hidden">
                    <p className="text-xs font-semibold text-white truncate">{currentUser?.full_name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{currentUser?.business_name || 'Apex Fit'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN WRAPPER */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        {/* HEADER */}
        <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/80 h-16 px-4 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* SEARCH BAR */}
            <div className="relative hidden md:block w-72 lg:w-96">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search clients, programs, invoices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSearchModal(true)}
                className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800 rounded border border-slate-700">
                  ⌘K
                </kbd>
              </div>

              {/* SEARCH DROPDOWN PREVIEW */}
              {showSearchModal && searchQuery.trim().length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase px-3 py-1.5">
                    Results ({searchResults.length})
                  </div>
                  {searchResults.length === 0 ? (
                    <p className="px-3 py-2 text-xs text-slate-500">No matching items found</p>
                  ) : (
                    searchResults.map((res, i) => (
                      <Link
                        key={i}
                        href={res.href}
                        onClick={() => {
                          setShowSearchModal(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-800 transition-colors text-xs"
                      >
                        <span className="font-medium text-slate-200">{res.label}</span>
                        <Badge variant="violet">{res.type}</Badge>
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-3">
            {/* SEARCH TRIGGER MOBILE */}
            <button
              onClick={() => setShowSearchModal(!showSearchModal)}
              className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* AI QUICK PROMPT TRIGGER */}
            <Link
              href="/dashboard/ai-coach"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold hover:bg-violet-500/20 transition-all hover:border-violet-500/40"
            >
              <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-spin-slow" />
              <span>AI Assistant</span>
            </Link>

            {/* NOTIFICATION DROPDOWN */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setUserDropdownOpen(false);
                }}
                className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-rose-500 border-2 border-slate-900 animate-pulse" />
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-white">Notifications</h4>
                      {unreadCount > 0 && (
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-violet-500 text-white">
                          {unreadCount} new
                        </span>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="text-xs text-violet-400 hover:text-violet-300 font-medium"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/50">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-slate-500 text-xs">No notifications</div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`p-3.5 flex items-start gap-3 hover:bg-slate-800/40 transition-colors ${
                            n.unread ? 'bg-violet-950/10' : ''
                          }`}
                        >
                          <div className="p-2 rounded-xl bg-slate-800 text-violet-400 shrink-0 mt-0.5">
                            {n.type === 'client' && <Users className="w-4 h-4" />}
                            {n.type === 'payment' && <CreditCard className="w-4 h-4 text-emerald-400" />}
                            {n.type === 'ai' && <Sparkles className="w-4 h-4 text-violet-400" />}
                            {n.type === 'system' && <Calendar className="w-4 h-4 text-amber-400" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h5 className="text-xs font-semibold text-white truncate">{n.title}</h5>
                              <span className="text-[10px] text-slate-500 shrink-0">{n.time}</span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{n.message}</p>
                          </div>
                          <button
                            onClick={() => clearNotification(n.id)}
                            className="text-slate-600 hover:text-slate-400 p-1"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* ACTIVE USER AVATAR DROPDOWN */}
            <div className="relative">
              <button
                onClick={() => {
                  setUserDropdownOpen(!userDropdownOpen);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-800 transition-colors"
              >
                <Avatar src={currentUser?.avatar_url} name={currentUser?.full_name || 'Coach'} size="sm" />
                <span className="hidden sm:block text-xs font-semibold text-slate-200 max-w-[120px] truncate">
                  {currentUser?.full_name}
                </span>
                <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-50 p-2 animate-in fade-in slide-in-from-top-2">
                  <div className="p-3 border-b border-slate-800 bg-slate-950/40 rounded-xl mb-2">
                    <p className="text-xs font-bold text-white">{currentUser?.full_name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{currentUser?.email}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <Badge variant={currentUser?.status === 'active' ? 'emerald' : 'amber'}>
                        {currentUser?.status?.toUpperCase()}
                      </Badge>
                      <span className="text-[10px] text-violet-400 font-semibold">{currentUser?.business_name}</span>
                    </div>
                  </div>

                  {/* Switch Demo Account */}
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Switch Demo Account
                  </div>
                  <div className="space-y-1 my-1">
                    {coaches.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => handleSelectCoach(c.id)}
                        className={`w-full flex items-center justify-between p-2 rounded-lg text-xs transition-colors ${
                          c.id === currentUser?.id ? 'bg-violet-500/20 text-white font-medium' : 'hover:bg-slate-800 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 overflow-hidden">
                          <Avatar src={c.avatar_url} name={c.full_name} size="sm" />
                          <div className="text-left truncate">
                            <p className="truncate font-medium">{c.full_name}</p>
                            <p className="text-[10px] text-slate-400 truncate">{c.status}</p>
                          </div>
                        </div>
                        {c.id === currentUser?.id && <Check className="w-4 h-4 text-violet-400" />}
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-slate-800 pt-2 mt-2 space-y-1">
                    <Link
                      href="/dashboard/profile"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      View Public Profile
                    </Link>
                    <Link
                      href="/dashboard/settings"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      <Settings className="w-4 h-4 text-slate-400" />
                      Business Settings
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                        router.push('/');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* ACCOUNT STATUS GUARD BANNER / OVERLAY */}
        {isPending && (
          <div className="bg-gradient-to-r from-amber-900/40 via-amber-800/30 to-amber-900/40 border-b border-amber-500/30 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
                <Clock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-amber-200">Account Application Pending Approval</h4>
                <p className="text-xs text-amber-300/80">
                  Your coach profile is currently under review by our team. Some client management features may be restricted.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => currentUser && activateCoach(currentUser.id)}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 transition-all shadow-md shadow-amber-500/20"
              >
                Demo: Instantly Activate
              </button>
            </div>
          </div>
        )}

        {isSuspended && (
          <div className="bg-gradient-to-r from-rose-950/60 via-rose-900/40 to-rose-950/60 border-b border-rose-500/30 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-rose-200">Account Suspended</h4>
                <p className="text-xs text-rose-300/80">
                  Your coach account has been temporarily suspended. Please contact support or resolve billing issues.
                </p>
              </div>
            </div>
            <button
              onClick={() => currentUser && activateCoach(currentUser.id)}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all"
            >
              Demo: Reactivate Account
            </button>
          </div>
        )}

        {/* MAIN PAGE CONTENT */}
        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
