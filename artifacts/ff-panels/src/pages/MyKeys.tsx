import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useGetMyOrders, useGetOrderStats } from '@workspace/api-client-react';
import { Search, Key, Box, Plus, Clock, Copy, Check, Gamepad } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { useToast } from '@/hooks/use-toast';

export default function MyKeys() {
  const { data: orders, isLoading: isOrdersLoading } = useGetMyOrders();
  const { data: stats, isLoading: isStatsLoading } = useGetOrderStats();
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const { toast } = useToast();

  const filteredOrders = orders?.filter(order => 
    order.panelName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    order.keyValue.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleCopy = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
    toast({ title: "Copied to clipboard!" });
  };

  return (
    <AppLayout>
      <div className="space-y-6 pb-20">
        
        {/* Search and Action */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <input 
              type="text" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search keys..." 
              className="w-full bg-black/40 border border-primary/30 rounded-lg py-3 pl-10 pr-4 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <Link href="/store">
            <button className="bg-primary text-primary-foreground p-3 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.4)]">
              <Plus className="w-6 h-6" />
            </button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="glass-card rounded-xl p-3 flex flex-col items-center justify-center text-center">
            <div className="text-xl font-black text-white">{stats?.totalOrders || 0}</div>
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1">Total Keys</div>
          </div>
          <div className="glass-card rounded-xl p-3 flex flex-col items-center justify-center text-center border-[#00ff66]/30">
            <div className="text-xl font-black text-[#00ff66] neon-text">{stats?.deliveredOrders || 0}</div>
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1">Delivered</div>
          </div>
          <div className="glass-card rounded-xl p-3 flex flex-col items-center justify-center text-center border-secondary/30">
            <div className="text-xl font-black text-secondary">{stats?.pendingOrders || 0}</div>
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1">Pending</div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Key className="w-5 h-5 text-primary" /> My Order History
          </h2>

          {isOrdersLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-32 glass-card rounded-xl animate-pulse bg-white/5"></div>
              ))}
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="glass-card rounded-xl p-10 flex flex-col items-center justify-center text-center border-dashed">
              <Box className="w-12 h-12 text-muted-foreground mb-3" />
              <h3 className="text-lg font-bold text-white">No keys found</h3>
              <p className="text-sm text-muted-foreground mb-4">You haven't purchased any keys yet.</p>
              <Link href="/store">
                <button className="bg-white/10 text-white border border-white/20 px-6 py-2 rounded-lg font-bold hover:bg-white/20 transition-colors">
                  Go to Store
                </button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence>
                {filteredOrders.map((order, index) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={order.id} 
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="p-4 bg-black/40 border-b border-white/5 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
                          <Gamepad className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white leading-tight">{order.panelName}</h4>
                          <span className="text-xs font-medium text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className={`px-2.5 py-1 rounded text-xs font-bold uppercase ${order.status === 'delivered' ? 'bg-[#00ff66]/10 text-[#00ff66] border border-[#00ff66]/20' : 'bg-secondary/10 text-secondary border border-secondary/20'}`}>
                        {order.status}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-end mb-3">
                        <div>
                          <div className="text-xs font-bold text-muted-foreground uppercase mb-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Duration
                          </div>
                          <div className="font-bold text-white">{order.durationDays} Days</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-bold text-muted-foreground uppercase mb-1">Amount</div>
                          <div className="font-black text-primary">₹{order.amount}</div>
                        </div>
                      </div>
                      
                      {order.keyValue && (
                        <div className="mt-4">
                          <div className="text-xs font-bold text-muted-foreground uppercase mb-1">License Key</div>
                          <div className="flex items-center gap-2">
                            <code className="flex-1 bg-black/50 border border-white/10 p-3 rounded-lg text-sm text-primary font-mono overflow-x-auto break-all">
                              {order.keyValue}
                            </code>
                            <button 
                              onClick={() => handleCopy(order.keyValue)}
                              className="p-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors shrink-0"
                            >
                              {copiedKey === order.keyValue ? <Check className="w-5 h-5 text-[#00ff66]" /> : <Copy className="w-5 h-5 text-gray-300" />}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
