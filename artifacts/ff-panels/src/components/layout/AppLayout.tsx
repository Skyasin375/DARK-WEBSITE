import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Wallet, Gamepad2, LayoutDashboard, Store, Key, History, CreditCard, Users, User, LogOut, MessageSquare } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useGetMe } from '@workspace/api-client-react';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [location] = useLocation();
  const { logout } = useAuth();
  const { data: user } = useGetMe();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/deposit', label: 'Deposit', icon: CreditCard },
    { href: '/store', label: 'Store', icon: Store },
    { href: '/my-keys', label: 'My Keys', icon: Key },
    { href: '/history', label: 'History', icon: History },
    { href: '/referral', label: 'Referral', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Navbar */}
      <header className="h-16 flex items-center justify-between px-4 border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button onClick={toggleSidebar} className="p-2 -ml-2 text-primary hover:bg-primary/10 rounded-md transition-colors">
            <Menu className="w-6 h-6" />
          </button>
          <Link href="/dashboard" className="flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-primary" />
            <span className="font-black text-xl tracking-wider text-primary neon-text">FF PANELS</span>
          </Link>
        </div>
        
        <div className="flex items-center gap-2 bg-card border border-primary/30 px-3 py-1.5 rounded-full">
          <Wallet className="w-4 h-4 text-primary" />
          <span className="font-bold text-primary">₹{user?.balance || 0}</span>
        </div>
      </header>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed top-0 left-0 bottom-0 w-72 bg-card border-r border-border/50 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="h-16 flex items-center justify-between px-4 border-b border-border/40">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-6 h-6 text-primary" />
              <span className="font-black text-xl tracking-wider text-primary neon-text">MENU</span>
            </div>
            <button onClick={closeSidebar} className="p-2 text-muted-foreground hover:text-white rounded-md">
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
            {navLinks.map((link) => {
              const isActive = location === link.href;
              const Icon = link.icon;
              return (
                <Link key={link.href} href={link.href} onClick={closeSidebar} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive ? 'bg-primary/10 text-primary border border-primary/30 neon-border' : 'text-muted-foreground hover:bg-white/5 hover:text-white'}`}>
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{link.label}</span>
                </Link>
              );
            })}

            <div className="mt-6 mb-2 px-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Settings
            </div>
            
            <Link href="/profile" onClick={closeSidebar}>
              <div className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${location === '/profile' ? 'bg-primary/10 text-primary border border-primary/30 neon-border' : 'text-muted-foreground hover:bg-white/5 hover:text-white'}`}>
                <User className="w-5 h-5" />
                <span className="font-medium">Profile</span>
              </div>
            </Link>

            <a href="https://t.me/ffpanels_support" target="_blank" rel="noopener noreferrer">
              <div className="flex items-center gap-3 px-4 py-3 mt-2 rounded-lg transition-all text-[#00ff66] bg-[#00ff66]/10 hover:bg-[#00ff66]/20 border border-[#00ff66]/30">
                <MessageSquare className="w-5 h-5" />
                <span className="font-medium">24/7 Support</span>
              </div>
            </a>

            <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 mt-2 rounded-lg transition-all text-destructive hover:bg-destructive/10 border border-transparent hover:border-destructive/30">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </nav>

          {/* User Info Bottom */}
          <div className="p-4 border-t border-border/40 bg-black/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center text-primary font-bold text-lg">
                {user?.username?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white leading-tight">@{user?.username}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full w-fit mt-1 ${user?.role === 'reseller' ? 'bg-secondary/20 text-secondary border border-secondary/30' : 'bg-primary/20 text-primary border border-primary/30'}`}>
                  {user?.role?.toUpperCase() || 'USER'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
