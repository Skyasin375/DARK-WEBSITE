import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { LayoutDashboard, Users, LogOut, DollarSign, Database, ListOrdered, Menu, X, ChevronRight, Shield } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useGetMe } from '@workspace/api-client-react';

const navLinks = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/panels', label: 'Panels', icon: Database },
  { href: '/admin/deposits', label: 'Deposits', icon: DollarSign },
  { href: '/admin/orders', label: 'Orders', icon: ListOrdered },
  { href: '/admin/users', label: 'Users', icon: Users },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const [location] = useLocation();
  const { logout } = useAuth();
  const { data: user } = useGetMe();

  return (
    <div className="flex flex-col h-full">
      <div className="h-14 flex items-center px-4 border-b border-secondary/20 gap-2.5 shrink-0">
        <div className="w-7 h-7 bg-secondary/10 border border-secondary/30 rounded-lg flex items-center justify-center">
          <Shield className="w-3.5 h-3.5 text-secondary" />
        </div>
        <span className="font-black text-sm tracking-wider" style={{ background: 'linear-gradient(135deg, #bc13fe, #00f0ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          ADMIN PANEL
        </span>
      </div>

      <div className="mx-3 mt-3 mb-1 bg-secondary/5 border border-secondary/15 rounded-xl p-3 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-secondary/30 to-primary/20 border border-secondary/20 flex items-center justify-center text-white font-black text-sm shrink-0">
          {(user?.username?.[0] ?? 'A').toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-black text-white text-xs truncate">@{user?.username ?? 'Admin'}</p>
          <span className="text-[9px] font-black text-secondary uppercase tracking-wider">Administrator</span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        <p className="px-3 text-[9px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Navigation</p>
        {navLinks.map(link => {
          const isActive = location === link.href || location.startsWith(`${link.href}/`);
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href} onClick={onNavigate}>
              <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-sm ${
                isActive
                  ? 'bg-secondary/10 border border-secondary/25 text-secondary font-bold'
                  : 'text-muted-foreground hover:bg-white/[0.05] hover:text-white border border-transparent font-medium'
              }`}>
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1">{link.label}</span>
                {isActive && <ChevronRight className="w-3 h-3 shrink-0" />}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-secondary/15 shrink-0">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-destructive hover:bg-destructive/8 border border-transparent hover:border-destructive/20 transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex relative">
      <div className="fixed top-0 right-0 w-[400px] h-[400px] bg-secondary/4 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 left-0 w-[300px] h-[300px] bg-primary/4 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Desktop sidebar */}
      <aside className="w-56 bg-card/50 backdrop-blur-xl border-r border-secondary/15 hidden md:flex flex-col h-screen sticky top-0 shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute top-0 left-0 bottom-0 w-60 bg-card border-r border-secondary/20 z-10 shadow-2xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-3 right-3 p-1.5 text-muted-foreground hover:text-white rounded-lg hover:bg-white/5 transition-all z-20"
            >
              <X className="w-4 h-4" />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Mobile topbar */}
        <header className="h-12 flex items-center justify-between px-4 border-b border-secondary/15 bg-card/40 backdrop-blur-xl md:hidden shrink-0 sticky top-0 z-30">
          <button onClick={() => setMobileOpen(true)} className="p-1.5 text-muted-foreground hover:text-white rounded-lg hover:bg-white/5 transition-all">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-secondary" />
            <span className="font-black text-sm text-secondary tracking-wider">ADMIN</span>
          </div>
          <div className="w-8" />
        </header>

        {/* Desktop topbar */}
        <header className="h-11 hidden md:flex items-center justify-end px-6 border-b border-white/[0.05] bg-black/20 shrink-0">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00ff66] animate-pulse" />
            System Online
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
