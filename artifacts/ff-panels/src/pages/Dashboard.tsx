import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useGetDashboardSummary, useGetLeaderboard, useGetMe } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { Wallet, ShoppingCart, TrendingUp, Store, Key, CreditCard, History, Trophy, ChevronRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1], delay },
});

const rankMeta = [
  { bg: 'bg-yellow-500/15', text: 'text-yellow-400', border: 'border-yellow-500/30', label: '🥇' },
  { bg: 'bg-gray-400/15', text: 'text-gray-300', border: 'border-gray-400/30', label: '🥈' },
  { bg: 'bg-orange-700/15', text: 'text-orange-400', border: 'border-orange-600/30', label: '🥉' },
];

export default function Dashboard() {
  const { data: summary } = useGetDashboardSummary();
  const { data: leaderboard, isLoading: leaderboardLoading } = useGetLeaderboard();
  const { data: user } = useGetMe();

  return (
    <AppLayout>
      <div className="space-y-5 pb-24 max-w-lg mx-auto">

        {/* Hero balance card */}
        <motion.div {...fadeUp(0)} className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-secondary/5 p-5">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Welcome back</p>
                <h1 className="text-lg font-black text-white mt-0.5">@{user?.username || 'Player'}</h1>
              </div>
              <Link href="/deposit">
                <button className="flex items-center gap-1.5 bg-primary text-black font-bold text-xs px-4 py-2 rounded-xl hover:bg-primary/90 transition-all shadow-[0_0_16px_rgba(0,240,255,0.3)]">
                  <Zap className="w-3.5 h-3.5" /> Add Money
                </button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-black/30 border border-primary/15 rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 text-primary mb-1.5">
                  <Wallet className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Balance</span>
                </div>
                <span className="text-2xl font-black text-white">₹{summary?.balance ?? 0}</span>
              </div>
              <div className="bg-black/30 border border-white/10 rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 text-muted-foreground mb-1.5">
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Today Orders</span>
                </div>
                <span className="text-2xl font-black text-white">{summary?.todayOrders ?? 0}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick actions */}
        <motion.div {...fadeUp(0.06)} className="grid grid-cols-4 gap-2.5">
          {[
            { href: '/store', icon: Store, label: 'Store', color: 'text-primary', bg: 'bg-primary/8 border-primary/15 hover:bg-primary/15' },
            { href: '/my-keys', icon: Key, label: 'My Keys', color: 'text-secondary', bg: 'bg-secondary/8 border-secondary/15 hover:bg-secondary/15' },
            { href: '/deposit', icon: CreditCard, label: 'Deposit', color: 'text-[#00ff88]', bg: 'bg-[#00ff88]/8 border-[#00ff88]/15 hover:bg-[#00ff88]/15' },
            { href: '/history', icon: History, label: 'History', color: 'text-[#ffb800]', bg: 'bg-[#ffb800]/8 border-[#ffb800]/15 hover:bg-[#ffb800]/15' },
          ].map(item => (
            <Link key={item.href} href={item.href}>
              <div className={`border rounded-xl p-3 flex flex-col items-center gap-2 cursor-pointer transition-all ${item.bg}`}>
                <item.icon className={`w-5 h-5 ${item.color}`} />
                <span className={`text-[10px] font-bold ${item.color}`}>{item.label}</span>
              </div>
            </Link>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div {...fadeUp(0.1)} className="grid grid-cols-3 gap-2.5">
          {[
            { label: 'Total Orders', value: summary?.totalOrders ?? 0, color: 'text-primary' },
            { label: 'Today Earn', value: `₹${summary?.todayEarnings ?? 0}`, color: 'text-[#00ff88]' },
            { label: 'Balance', value: `₹${summary?.balance ?? 0}`, color: 'text-secondary' },
          ].map(stat => (
            <div key={stat.label} className="bg-card/50 border border-white/[0.08] rounded-xl p-3 text-center">
              <div className={`text-lg font-black ${stat.color}`}>{stat.value}</div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wide mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* CTA to store */}
        <motion.div {...fadeUp(0.14)}>
          <Link href="/store">
            <div className="bg-card/40 border border-white/[0.08] rounded-2xl p-4 flex items-center justify-between hover:border-primary/30 hover:bg-card/60 transition-all group cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-black text-white text-sm">Buy Panel Keys</p>
                  <p className="text-xs text-muted-foreground">ESP, Aimbot & more available</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
          </Link>
        </motion.div>

        {/* Leaderboard */}
        <motion.div {...fadeUp(0.18)} className="bg-card/40 border border-white/[0.08] rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/[0.06]">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-400" />
              <h2 className="text-sm font-black text-white uppercase tracking-wide">Top Resellers</h2>
            </div>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </div>

          <div className="divide-y divide-white/[0.05]">
            {leaderboardLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3 animate-pulse">
                  <div className="w-8 h-8 rounded-full bg-white/10" />
                  <div className="flex-1 h-3 bg-white/10 rounded" />
                  <div className="w-12 h-3 bg-white/10 rounded" />
                </div>
              ))
            ) : leaderboard?.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-muted-foreground">No data yet</div>
            ) : (
              leaderboard?.map((entry, i) => {
                const rank = rankMeta[i];
                return (
                  <div key={i} className={`flex items-center gap-3 px-4 py-3 transition-colors ${i === 0 ? 'bg-yellow-500/5' : 'hover:bg-white/[0.03]'}`}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black border ${rank ? `${rank.bg} ${rank.text} ${rank.border}` : 'bg-white/5 text-muted-foreground border-white/10'}`}>
                      {rank ? rank.label : `${i + 1}`}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-white truncate">@{entry.username}</p>
                      {entry.role === 'reseller' && (
                        <span className="text-[9px] font-black text-secondary uppercase tracking-wider">Reseller</span>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-black text-sm text-primary">{entry.totalOrders}</p>
                      <p className="text-[10px] text-muted-foreground">orders</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
