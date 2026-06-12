import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Wallet, Gamepad2, LayoutDashboard, Store, Key, History, CreditCard, Users, User, LogOut, MessageSquare, ChevronRight } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useGetMe } from '@workspace/api-client-react';

const navLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/deposit', label: 'Deposit', icon: CreditCard },
  { href: '/store', label: 'Store', icon: Store },
  { href: '/my-keys', label: 'My Keys', icon: Key },
  { href: '/history', label: 'History', icon: History },
  { href: '/referral', label: 'Referral', icon: Users },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [location] = useLocation();
  const { logout } = useAuth();
  const { data: user } = useGetMe();

  return (
    <div className="min-h-screen bg-background flex flex-col relative">
      {/* Ambient glows */}
      <div className="fixed top-0 left-1/3 w-[500px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-[400px] h-[350px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Top navbar */}
      <header className="h-14 flex items-center justify-between px-4 border-b border-white/[0.06] bg-background/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-1.5 text-muted-foreground hover:text-white hover:bg-white/5 rounded-xl transition-all"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link href="/dashboard">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-7 h-7 bg-primary/10 border border-primary/25 rounded-lg flex items-center justify-center">
                <Gamepad2 className="w-4 h-4 text-primary" />
              </div>
              <span className="font-black text-base tracking-wide text-white">FF <span className="text-primary" style={{ textShadow: '0 0 12px rgba(0,240,255,0.5)' }}>PANELS</span></span>
            </div>
          </Link>
        </div>

        <Link href="/deposit">
          <div className="flex items-center gap-2 bg-primary/8 border border-primary/20 px-3 py-1.5 rounded-full cursor-pointer hover:bg-primary/15 transition-all">
            <Wallet className="w-3.5 h-3.5 text-primary" />
            <span className="font-black text-sm text-primary">₹{user?.balance ?? 0}</span>
          </div>
        </Link>
      </header>

      {/* Sidebar overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 bottom-0 w-72 z-50 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full bg-background border-r border-white/[0.07] shadow-[4px_0_40px_rgba(0,0,0,0.6)]">
          {/* Sidebar header */}
          <div className="h-14 flex items-center justify-between px-4 border-b border-white/[0.06]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-primary/10 border border-primary/25 rounded-lg flex items-center justify-center">
                <Gamepad2 className="w-4 h-4 text-primary" />
              </div>
              <span className="font-black text-base tracking-wide text-white">FF PANELS</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="p-1.5 text-muted-foreground hover:text-white rounded-lg hover:bg-white/5 transition-all">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User chip */}
          <div className="mx-3 mt-3 mb-1 bg-white/[0.03] border border-white/[0.07] rounded-xl p-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 border border-primary/30 flex items-center justify-center text-white font-black text-base shrink-0">
              {user?.username?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-black text-white text-sm truncate">@{user?.username || 'User'}</p>
              <p className="text-[10px] font-bold text-primary uppercase tracking-wider">{user?.role || 'user'}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[10px] text-muted-foreground">Balance</p>
              <p className="font-black text-sm text-primary">₹{user?.balance ?? 0}</p>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
            <p className="px-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Navigation</p>
            {navLinks.map(link => {
              const isActive = location === link.href;
              const Icon = link.icon;
              return (
                <Link key={link.href} href={link.href} onClick={() => setIsSidebarOpen(false)}>
                  <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${isActive ? 'bg-primary/10 border border-primary/25 text-primary' : 'text-muted-foreground hover:bg-white/[0.05] hover:text-white border border-transparent'}`}>
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="font-semibold text-sm flex-1">{link.label}</span>
                    {isActive && <ChevronRight className="w-3.5 h-3.5 shrink-0" />}
                  </div>
                </Link>
              );
            })}

            <div className="pt-3">
              <p className="px-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Account</p>

              <Link href="/profile" onClick={() => setIsSidebarOpen(false)}>
                <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${location === '/profile' ? 'bg-primary/10 border border-primary/25 text-primary' : 'text-muted-foreground hover:bg-white/[0.05] hover:text-white border border-transparent'}`}>
                  <User className="w-4 h-4 shrink-0" />
                  <span className="font-semibold text-sm">Profile</span>
                </div>
              </Link>

              <a href="https://t.me/ffpanels_support" target="_blank" rel="noopener noreferrer" onClick={() => setIsSidebarOpen(false)}>
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-transparent text-[#00ff88] hover:bg-[#00ff88]/[0.06] hover:border-[#00ff88]/20 transition-all cursor-pointer mt-1">
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span className="font-semibold text-sm">24/7 Support</span>
                </div>
              </a>

              <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2.5 mt-1 rounded-xl text-destructive hover:bg-destructive/[0.08] border border-transparent hover:border-destructive/20 transition-all">
                <LogOut className="w-4 h-4 shrink-0" />
                <span className="font-semibold text-sm">Logout</span>
              </button>
            </div>
          </nav>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 px-4 py-4 overflow-y-auto">
        {children}
      </main>

      {/* Bottom nav (mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-background/90 backdrop-blur-xl border-t border-white/[0.06] flex">
        {[
          { href: '/dashboard', icon: LayoutDashboard, label: 'Home' },
          { href: '/store', icon: Store, label: 'Store' },
          { href: '/deposit', icon: CreditCard, label: 'Deposit' },
          { href: '/my-keys', icon: Key, label: 'Keys' },
          { href: '/profile', icon: User, label: 'Profile' },
        ].map(item => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href} className="flex-1">
              <div className={`flex flex-col items-center justify-center py-2.5 transition-all ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                <item.icon className={`w-5 h-5 mb-0.5 transition-all ${isActive ? 'scale-110' : ''}`} />
                <span className="text-[9px] font-bold uppercase tracking-wider">{item.label}</span>
                {isActive && <div className="w-1 h-1 rounded-full bg-primary mt-0.5 shadow-[0_0_4px_rgba(0,240,255,0.8)]" />}
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
