import React from 'react';
import { Link, useLocation } from 'wouter';
import { Gamepad2, LayoutDashboard, Key, Users, Settings, LogOut, DollarSign, Database, ListOrdered } from 'lucide-react';
import { useAuth } from '@/lib/auth';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { logout } = useAuth();

  const navLinks = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/panels', label: 'Panels', icon: Database },
    { href: '/admin/deposits', label: 'Deposits', icon: DollarSign },
    { href: '/admin/orders', label: 'Orders', icon: ListOrdered },
    { href: '/admin/users', label: 'Users', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-secondary/20 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-secondary/20">
          <Gamepad2 className="w-6 h-6 text-secondary mr-2" />
          <span className="font-black text-xl tracking-wider text-secondary">ADMIN PANEL</span>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2">
          {navLinks.map((link) => {
            const isActive = location === link.href || location.startsWith(`${link.href}/`);
            const Icon = link.icon;
            return (
              <Link key={link.href} href={link.href}>
                <div className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all cursor-pointer ${isActive ? 'bg-secondary/15 text-secondary border border-secondary/30' : 'text-muted-foreground hover:bg-white/5 hover:text-white'}`}>
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{link.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-secondary/20">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-muted-foreground hover:text-white hover:bg-white/5">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 border-b border-secondary/20 bg-card/50 md:hidden">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-secondary" />
            <span className="font-black text-xl text-secondary">ADMIN</span>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-6 bg-black/40">
          {children}
        </div>
      </main>
    </div>
  );
}
