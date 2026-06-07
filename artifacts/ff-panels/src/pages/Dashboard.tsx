import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useGetDashboardSummary, useGetLeaderboard } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { Wallet, ShoppingCart, TrendingUp, Store, Key, AlertTriangle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { data: summary, isLoading: isSummaryLoading } = useGetDashboardSummary();
  const { data: leaderboard, isLoading: isLeaderboardLoading } = useGetLeaderboard();

  return (
    <AppLayout>
      <div className="space-y-6 pb-20">
        
        {/* Welcome Section */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-5"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-muted-foreground text-sm font-medium">Welcome back,</p>
              <h1 className="text-2xl font-bold text-white mt-1">Hello User!</h1>
            </div>
            <Link href="/deposit">
              <button className="bg-primary text-primary-foreground font-bold px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(0,240,255,0.4)]">
                Add Money
              </button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-black/40 border border-primary/20 rounded-xl p-4 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-primary mb-1">
                <Wallet className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase">Current Balance</span>
              </div>
              <span className="text-2xl font-black text-white">₹{summary?.balance || 0}</span>
            </div>
            <div className="bg-black/40 border border-primary/20 rounded-xl p-4 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-primary mb-1">
                <ShoppingCart className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase">Today's Orders</span>
              </div>
              <span className="text-2xl font-black text-white">{summary?.todayOrders || 0}</span>
            </div>
          </div>
        </motion.div>

        {/* Warning Notice */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-secondary/10 border border-secondary/30 rounded-xl p-4 flex items-start gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
          <p className="text-sm text-secondary/90 leading-relaxed">
            Minimum balance recommended: <span className="font-bold text-white">₹100</span>. Please ensure you have sufficient balance before generating keys to avoid account restriction.
          </p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          <Link href="/store">
            <div className="glass-card rounded-xl p-4 flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-primary/5 transition-colors group h-28">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Store className="w-6 h-6 text-primary" />
              </div>
              <span className="font-bold text-sm">Buy Keys</span>
            </div>
          </Link>
          <Link href="/my-keys">
            <div className="glass-card rounded-xl p-4 flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-secondary/5 transition-colors group h-28">
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Key className="w-6 h-6 text-secondary" />
              </div>
              <span className="font-bold text-sm">My Keys</span>
            </div>
          </Link>
        </motion.div>

        {/* Top Sellers */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-[#ffb800]" />
            <h2 className="text-lg font-bold text-white">Top Sellers</h2>
          </div>
          
          <div className="space-y-3">
            {isLeaderboardLoading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse flex items-center justify-between p-3 bg-black/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10"></div>
                    <div className="w-24 h-4 bg-white/10 rounded"></div>
                  </div>
                  <div className="w-16 h-4 bg-white/10 rounded"></div>
                </div>
              ))
            ) : (
              leaderboard?.map((entry, index) => {
                let rankColor = "bg-white/10 text-white border-white/20";
                if (index === 0) rankColor = "bg-[#ffb800]/20 text-[#ffb800] border-[#ffb800]/50";
                else if (index === 1) rankColor = "bg-[#e0e0e0]/20 text-[#e0e0e0] border-[#e0e0e0]/50";
                else if (index === 2) rankColor = "bg-[#cd7f32]/20 text-[#cd7f32] border-[#cd7f32]/50";

                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-black/30 border border-white/5 rounded-lg hover:border-primary/20 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm border ${rankColor}`}>
                        #{index + 1}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-sm">@{entry.username}</span>
                        {entry.role === 'reseller' && (
                          <span className="text-[10px] uppercase font-bold text-secondary bg-secondary/10 px-1.5 py-0.5 rounded w-fit mt-0.5">Reseller</span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-muted-foreground font-medium uppercase">Orders</span>
                      <span className="font-bold text-primary">{entry.totalOrders}</span>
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
