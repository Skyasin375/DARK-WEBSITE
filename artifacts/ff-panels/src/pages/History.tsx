import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useGetMyDeposits } from '@workspace/api-client-react';
import { Search, History as HistoryIcon, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function History() {
  const { data: deposits, isLoading } = useGetMyDeposits();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDeposits = deposits?.filter(d => 
    d.referenceId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.description.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <AppLayout>
      <div className="space-y-6 pb-20">
        
        {/* Search */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <input 
            type="text" 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search transactions..." 
            className="w-full bg-black/40 border border-primary/30 rounded-lg py-3 pl-10 pr-4 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Transactions List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <HistoryIcon className="w-5 h-5 text-primary" /> Transaction History
          </h2>

          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-24 glass-card rounded-xl animate-pulse bg-white/5"></div>
              ))}
            </div>
          ) : filteredDeposits.length === 0 ? (
            <div className="glass-card rounded-xl p-10 flex flex-col items-center justify-center text-center border-dashed">
              <HistoryIcon className="w-12 h-12 text-muted-foreground mb-3" />
              <h3 className="text-lg font-bold text-white">No transactions found</h3>
              <p className="text-sm text-muted-foreground">You haven't made any deposits yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence>
                {filteredDeposits.map((deposit, index) => {
                  let statusIcon = <Clock className="w-4 h-4 text-secondary" />;
                  let statusColor = "bg-secondary/10 text-secondary border border-secondary/20";
                  
                  if (deposit.status === 'approved') {
                    statusIcon = <CheckCircle2 className="w-4 h-4 text-[#00ff66]" />;
                    statusColor = "bg-[#00ff66]/10 text-[#00ff66] border border-[#00ff66]/20";
                  } else if (deposit.status === 'rejected') {
                    statusIcon = <XCircle className="w-4 h-4 text-destructive" />;
                    statusColor = "bg-destructive/10 text-destructive border border-destructive/20";
                  }

                  return (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      key={deposit.id} 
                      className="glass-card rounded-xl p-4 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10`}>
                          {deposit.type === 'deposit' ? '₹' : '₮'}
                        </div>
                        <div>
                          <h4 className="font-bold text-white uppercase">{deposit.description}</h4>
                          <span className="text-xs font-medium text-muted-foreground block">{new Date(deposit.createdAt).toLocaleString()}</span>
                          {deposit.referenceId && (
                            <span className="text-xs font-mono text-gray-400 mt-1 block">Ref: {deposit.referenceId}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="font-black text-lg text-white">
                          +{deposit.amount}
                        </span>
                        <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase flex items-center gap-1 ${statusColor}`}>
                          {statusIcon} {deposit.status}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
