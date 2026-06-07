import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useGetDashboardSummary, useCreateDeposit, useGetMe } from '@workspace/api-client-react';
import { Wallet, QrCode, Bitcoin, CheckCircle2, ChevronRight, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'wouter';

export default function Deposit() {
  const { data: summary } = useGetDashboardSummary();
  const { data: user } = useGetMe();
  const [method, setMethod] = useState<'upi' | 'binance'>('upi');
  const [amount, setAmount] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const { toast } = useToast();
  const createDeposit = useCreateDeposit();

  const presetAmounts = [50, 100, 200, 500, 1000, 2000];

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) {
      toast({ title: "Invalid amount", variant: "destructive" });
      return;
    }
    if (method === 'binance' && !referenceId) {
      toast({ title: "Order ID required for Binance", variant: "destructive" });
      return;
    }

    createDeposit.mutate({ 
      data: { amount: Number(amount), method, referenceId: referenceId || null } 
    }, {
      onSuccess: () => {
        toast({
          title: "Deposit Request Submitted",
          description: "Your deposit is pending admin approval.",
        });
        setAmount('');
        setReferenceId('');
      },
      onError: (err: any) => {
        toast({
          title: "Deposit Failed",
          description: err?.data?.error || "An error occurred.",
          variant: "destructive"
        });
      }
    });
  };

  const copyPayId = () => {
    navigator.clipboard.writeText('FFPANELS_BINANCE_PAYID');
    toast({ title: "Pay ID copied to clipboard!" });
  };

  return (
    <AppLayout>
      <div className="space-y-6 pb-20">
        
        {/* Balance Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card rounded-xl p-4 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-primary mb-1">
              <Wallet className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">Wallet Balance</span>
            </div>
            <span className="text-2xl font-black text-white">₹{summary?.balance || 0}</span>
          </div>
          <div className="glass-card rounded-xl p-4 flex flex-col justify-center border-secondary/30">
            <div className="flex items-center gap-2 text-secondary mb-1">
              <Wallet className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">Today Earnings</span>
            </div>
            <span className="text-2xl font-black text-white">₹{summary?.todayEarnings || 0}</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => setMethod('upi')}
            className={`p-4 rounded-xl flex flex-col items-center justify-center gap-2 border transition-all ${method === 'upi' ? 'bg-primary/10 border-primary shadow-[0_0_15px_rgba(0,240,255,0.2)]' : 'bg-black/40 border-white/10 hover:border-white/20'}`}
          >
            <QrCode className={`w-8 h-8 ${method === 'upi' ? 'text-primary' : 'text-muted-foreground'}`} />
            <span className={`font-bold text-sm ${method === 'upi' ? 'text-primary' : 'text-muted-foreground'}`}>UPI Payment</span>
            {method === 'upi' && <div className="absolute top-2 right-2"><CheckCircle2 className="w-4 h-4 text-primary" /></div>}
          </button>
          
          <button 
            onClick={() => setMethod('binance')}
            className={`p-4 rounded-xl flex flex-col items-center justify-center gap-2 border transition-all ${method === 'binance' ? 'bg-[#F3BA2F]/10 border-[#F3BA2F] shadow-[0_0_15px_rgba(243,186,47,0.2)]' : 'bg-black/40 border-white/10 hover:border-white/20'}`}
          >
            <Bitcoin className={`w-8 h-8 ${method === 'binance' ? 'text-[#F3BA2F]' : 'text-muted-foreground'}`} />
            <span className={`font-bold text-sm ${method === 'binance' ? 'text-[#F3BA2F]' : 'text-muted-foreground'}`}>Binance Pay</span>
            {method === 'binance' && <div className="absolute top-2 right-2"><CheckCircle2 className="w-4 h-4 text-[#F3BA2F]" /></div>}
          </button>
        </div>

        {/* Deposit Form */}
        <motion.div 
          key={method}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card rounded-2xl p-5"
        >
          <form onSubmit={handleDeposit} className="space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              Add Funds via {method === 'upi' ? 'UPI' : 'Binance'}
            </h2>

            {method === 'upi' ? (
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-300 uppercase">Enter Amount (₹)</label>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    placeholder="e.g. 500" 
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-4 text-white text-xl font-bold placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  {presetAmounts.map(preset => (
                    <button 
                      key={preset}
                      type="button"
                      onClick={() => setAmount(preset.toString())}
                      className="bg-white/5 border border-white/10 py-2 rounded-lg font-bold text-sm text-gray-300 hover:bg-white/10 transition-colors"
                    >
                      ₹{preset}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="bg-[#F3BA2F]/10 border border-[#F3BA2F]/30 rounded-xl p-4 flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Send USDT to Pay ID</p>
                    <p className="text-lg font-black text-white">FFPANELS_BINANCE_PAYID</p>
                  </div>
                  <button type="button" onClick={copyPayId} className="p-2 bg-[#F3BA2F]/20 text-[#F3BA2F] rounded-lg">
                    <Copy className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-300 uppercase">Amount Sent (USDT)</label>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    placeholder="e.g. 10" 
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white font-bold placeholder:text-muted-foreground focus:outline-none focus:border-[#F3BA2F] transition-colors"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-300 uppercase">Binance Order ID</label>
                  <input 
                    type="text" 
                    required
                    value={referenceId}
                    onChange={e => setReferenceId(e.target.value)}
                    placeholder="Enter Order/Transaction ID" 
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white font-bold placeholder:text-muted-foreground focus:outline-none focus:border-[#F3BA2F] transition-colors"
                  />
                </div>
              </div>
            )}

            <button 
              type="submit" 
              disabled={createDeposit.isPending}
              className={`w-full font-black text-lg py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg disabled:opacity-70 ${
                method === 'upi' 
                  ? 'bg-[#ff007a] text-white hover:bg-[#ff007a]/90 shadow-[0_0_15px_rgba(255,0,122,0.4)]' 
                  : 'bg-[#F3BA2F] text-black hover:bg-[#F3BA2F]/90 shadow-[0_0_15px_rgba(243,186,47,0.4)]'
              }`}
            >
              {createDeposit.isPending ? "PROCESSING..." : method === 'upi' ? "PAY WITH UPI" : "SUBMIT DEPOSIT"}
              <ChevronRight className="w-5 h-5" />
            </button>
          </form>
        </motion.div>

        <div className="text-center">
          <Link href="/history">
            <span className="text-sm font-bold text-primary hover:underline cursor-pointer">View Deposit History</span>
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
