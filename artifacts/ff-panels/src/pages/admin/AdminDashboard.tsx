import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useAdminGetDashboard } from '@workspace/api-client-react';
import { Users, ShoppingCart, DollarSign, Database, Key, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  const { data: dashboard, isLoading } = useAdminGetDashboard();

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-full">
          <div className="w-8 h-8 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </AdminLayout>
    );
  }

  const stats = [
    { label: "Total Revenue", value: `₹${dashboard?.totalRevenue || 0}`, icon: DollarSign, color: "text-[#00ff66]", border: "border-[#00ff66]/30" },
    { label: "Today's Revenue", value: `₹${dashboard?.todayRevenue || 0}`, icon: DollarSign, color: "text-[#00ff66]", border: "border-[#00ff66]/30" },
    { label: "Total Users", value: dashboard?.totalUsers || 0, icon: Users, color: "text-primary", border: "border-primary/30" },
    { label: "Total Orders", value: dashboard?.totalOrders || 0, icon: ShoppingCart, color: "text-secondary", border: "border-secondary/30" },
    { label: "Today's Orders", value: dashboard?.todayOrders || 0, icon: ShoppingCart, color: "text-secondary", border: "border-secondary/30" },
    { label: "Pending Deposits", value: dashboard?.pendingDeposits || 0, icon: AlertTriangle, color: "text-[#ffb800]", border: "border-[#ffb800]/30" },
    { label: "Total Panels", value: dashboard?.totalPanels || 0, icon: Database, color: "text-white", border: "border-white/30" },
    { label: "Used/Total Keys", value: `${dashboard?.usedKeys || 0} / ${dashboard?.totalKeys || 0}`, icon: Key, color: "text-white", border: "border-white/30" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-black text-white uppercase tracking-wider mb-6">Dashboard Overview</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={i} 
                className={`bg-card/40 backdrop-blur-md border ${stat.border} rounded-xl p-5`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg bg-black/50 ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                </div>
                <div className={`text-3xl font-black ${stat.color}`}>{stat.value}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Chart placeholder */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card/40 backdrop-blur-md border border-secondary/20 rounded-xl p-6 h-80 flex flex-col items-center justify-center"
        >
          <div className="text-muted-foreground mb-4">Revenue Chart (Last 7 Days)</div>
          <div className="w-full max-w-2xl h-48 flex items-end justify-between gap-2 px-4 border-b border-l border-white/10 pb-2">
            {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
              <div key={i} className="w-full bg-secondary/50 hover:bg-secondary/80 transition-colors rounded-t-sm" style={{ height: `${h}%` }}></div>
            ))}
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
