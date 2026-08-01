'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  CreditCard,
  DollarSign,
  TrendingUp,
  Package,
  LifeBuoy,
  BarChart3,
  Settings,
  Shield,
  Zap,
  LogOut,
  Bell,
  Search,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  AlertCircle
} from 'lucide-react';
import { useDemoStore } from '@/lib/store/demoStore';
import { ADMIN_SIDEBAR_LINKS, ADMIN_SIDEBAR_BOTTOM_LINKS, APP_NAME } from '@/lib/utils/constants';
import { Avatar, Badge } from '@/components/ui';

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard,
  Users,
  UserCheck,
  CreditCard,
  DollarSign,
  TrendingUp,
  Package,
  LifeBuoy,
  BarChart3,
  Settings,
  Shield,
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout, coaches, loginAs } = useDemoStore();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const pendingCount = coaches.filter((c) => c.status === 'pending').length;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleSwitchToCoach = () => {
    loginAs('coach');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-slate-900 border-b border-rose-950/40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-indigo-600 flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg font-[family-name:var(--font-outfit)]">
            {APP_NAME} <span className="text-xs text-rose-400 font-normal">Super Admin</span>
          </span>
        </div>
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 text-slate-400 hover:text-white"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 w-64 h-screen bg-slate-900/90 backdrop-blur-xl border-r border-rose-950/30 flex flex-col justify-between p-4 transition-transform duration-300 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Brand header */}
          <div className="hidden md:flex items-center justify-between px-2 pt-2">
            <Link href="/admin" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-rose-500/20">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg font-[family-name:var(--font-outfit)] block leading-none">
                  {APP_NAME}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-rose-400">
                  Super Admin
                </span>
              </div>
            </Link>
          </div>

          {/* Quick status bar */}
          {pendingCount > 0 && (
            <Link
              href="/admin/pending"
              className="flex items-center justify-between p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 transition-all text-xs font-semibold"
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 animate-pulse" />
                <span>Pending Approvals</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white font-bold text-[11px]">
                {pendingCount}
              </span>
            </Link>
          )}

          {/* Main Navigation */}
          <nav className="space-y-1">
            <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              System Management
            </p>
            {ADMIN_SIDEBAR_LINKS.map((link) => {
              const Icon = ICON_MAP[link.icon] || LayoutDashboard;
              const isActive = pathname === link.href;
              const isPendingLink = link.href === '/admin/pending';

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`sidebar-link justify-between ${
                    isActive ? 'active bg-rose-600/20 text-rose-300 shadow-inner' : 'hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-rose-400' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                  </div>
                  {isPendingLink && pendingCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                      {pendingCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="space-y-3 pt-4 border-t border-slate-800/80">
          <button
            onClick={handleSwitchToCoach}
            className="w-full flex items-center justify-between p-2.5 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-300 hover:bg-violet-600/20 transition-colors text-xs font-semibold"
          >
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-violet-400" />
              Switch to Coach View
            </span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>

          {/* User profile dropdown trigger */}
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center gap-3">
              <Avatar
                name={currentUser?.full_name || 'Admin User'}
                src={currentUser?.avatar_url}
                size="sm"
              />
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">
                  {currentUser?.full_name || 'Admin User'}
                </p>
                <p className="text-[10px] text-rose-400 truncate">Super Admin</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-800/60 bg-slate-900/40 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="relative w-64 md:w-80">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search coaches, subscriptions, tickets..."
                className="input-base pl-9 text-xs bg-slate-950/60 border-slate-800/80"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors">
              <Bell className="w-4 h-4" />
              {pendingCount > 0 && <span className="notification-dot" />}
            </button>

            <div className="h-6 w-px bg-slate-800" />

            <Badge variant="rose">SYSTEM ONLINE</Badge>
          </div>
        </header>

        {/* Main Body */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
