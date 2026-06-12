import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useGetDashboardSummary, useGetLeaderboard, useGetMe } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { Wallet, ShoppingCart, TrendingUp, Store, Key, CreditCard, History, Trophy, ChevronRight, Zap, Users } from 'lucide-react';

const rankMeta = [
  { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/25', label: '🥇' },
  { bg: 'bg-gray-400/10', text: 'text-gray-300', border: 'border-gray-400/25', label: '🥈' },
  { bg: 'bg-orange-700/10', text: 'text-orange-400', border: 'border-orange-600/25', label: '🥉' },
];

export default function Dashboard() {
  const { data: summary } = useGetDashboardSummary();
  const { data: leaderboard, isLoading: leaderboardLoading } = useGetLeaderboard();
  const { data: user } = useGetMe();

  return (
    <AppLayout>
      <div className="space-y-4 pb-24 max-w-lg mx-auto">

        {/* Balance hero card */}
        <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/8 via-card/80 to-secondary/5 p-4 overflow-hidden relative">
          <div className="absolute -top-10 -right-10 w-36 h-36 bg-primary/15 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-5 w-28 h-28 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Welcome back</p>
              <h1 className="text-base font-black text-white mt-0.5">@{user?.username || 'Player'}</h1>
            </div>
            <Link href="/deposit">
              <button className="flex items-center gap-1.5 bg-primary text-black font-bold text-xs px-3 py-2 rounded-xl hover:bg-primary/90 transition-all shadow-[0_0_12px_rgba(0,240,255,0.3)]">
                <Zap className="w-3 h-3" /> Add Money
              </button>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-black/25 border border-primary/15 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-primary mb-1">
                <Wallet className="w-3 h-3" />
                <span className="text-[9px] font-bold uppercase tracking-wider">Balance</span>
              </div>
              <span className="text-xl font-black text-white">₹{summary?.balance ?? 0}</span>
            </div>
            <div className="bg-black/25 border border-white/[0.07] rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                <ShoppingCart className="w-3 h-3" />
                <span className="text-[9px] font-bold uppercase tracking-wider">Today Orders</span>
              </div>
              <span className="text-xl font-black text-white">{summary?.todayOrders ?? 0}</span>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { href: '/store', icon: Store, label: 'Store', color: 'text-primary', bg: 'bg-primary/8 border-primary/15 hover:bg-primary/14' },
            { href: '/my-keys', icon: Key, label: 'My Keys', color: 'text-secondary', bg: 'bg-secondary/8 border-secondary/15 hover:bg-secondary/14' },
            { href: '/deposit', icon: CreditCard, label: 'Deposit', color: 'text-[#00ff88]', bg: 'bg-[#00ff88]/8 border-[#00ff88]/15 hover:bg-[#00ff88]/14' },
            { href: '/history', icon: History, label: 'History', color: 'text-[#ffb800]', bg: 'bg-[#ffb800]/8 border-[#ffb800]/15 hover:bg-[#ffb800]/14' },
          ].map(item => (
            <Link key={item.href} href={item.href}>
              <div className={`border rounded-xl p-2.5 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${item.bg}`}>
                <item.icon className={`w-4.5 h-4.5 ${item.color}`} style={{ width: '18px', height: '18px' }} />
                <span className={`text-[9px] font-bold ${item.color}`}>{item.label}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Total Orders', value: summary?.totalOrders ?? 0, color: 'text-primary' },
            { label: "Today's Earn", value: `₹${summary?.todayEarnings ?? 0}`, color: 'text-[#00ff88]' },
            { label: 'Balance', value: `₹${summary?.balance ?? 0}`, color: 'text-secondary' },
          ].map(stat => (
            <div key={stat.label} className="bg-card/40 border border-white/[0.07] rounded-xl p-3 text-center">
              <div className={`text-base font-black ${stat.color}`}>{stat.value}</div>
              <div className="text-[9px] text-muted-foreground font-bold uppercase tracking-wide mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Buy keys CTA */}
        <Link href="/store">
          <div className="bg-card/40 border border-white/[0.07] rounded-xl p-3.5 flex items-center justify-between hover:border-primary/25 hover:bg-card/60 transition-all group cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="font-black text-white text-sm">Buy Panel Keys</p>
                <p className="text-[10px] text-muted-foreground">ESP, Aimbot & more available</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </Link>

        {/* Leaderboard */}
        <div className="bg-card/40 border border-white/[0.07] rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.05]">
            <div className="flex items-center gap-2">
              <Trophy className="w-3.5 h-3.5 text-yellow-400" />
              <h2 className="text-xs font-black text-white uppercase tracking-wide">Top Resellers</h2>
            </div>
            <TrendingUp className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <div className="divide-y divide-white/[0.04]">
            {leaderboardLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3 animate-pulse">
                  <div className="w-7 h-7 rounded-lg bg-white/10" />
                  <div className="flex-1 h-2.5 bg-white/10 rounded" />
                  <div className="w-10 h-2.5 bg-white/10 rounded" />
                </div>
              ))
            ) : leaderboard?.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <Users className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
                <p className="text-xs text-muted-foreground">No data yet</p>
              </div>
            ) : (
              leaderboard?.map((entry, i) => {
                const rank = rankMeta[i];
                return (
                  <div key={i} className={`flex items-center gap-3 px-4 py-2.5 ${i === 0 ? 'bg-yellow-500/5' : 'hover:bg-white/[0.02]'} transition-colors`}>
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black border shrink-0 ${rank ? `${rank.bg} ${rank.text} ${rank.border}` : 'bg-white/5 text-muted-foreground border-white/10'}`}>
                      {rank ? rank.label : `${i + 1}`}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-xs text-white truncate">@{entry.username}</p>
                      {entry.role === 'reseller' && (
                        <span className="text-[8px] font-black text-secondary uppercase tracking-wider">Reseller</span>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-black text-xs text-primary">{entry.totalOrders}</p>
                      <p className="text-[9px] text-muted-foreground">orders</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
