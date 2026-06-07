import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useGetDashboardSummary, useCreateDeposit } from '@workspace/api-client-react';
import { Wallet, Copy, CheckCircle2, ChevronRight, AlertCircle, Hash, Link as LinkIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'wouter';

const UPI_ID = 'rocky.shivam@fam';
const QR_URL = 'https://i.supaimg.com/0b6781df-ee0e-471f-a015-96d12eab0657/19f9e7e3-1e89-494a-9182-c0f2f687f049.jpg';

export default function Deposit() {
  const { data: summary } = useGetDashboardSummary();
  const [amount, setAmount] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [screenshotUrl, setScreenshotUrl] = useState('');
  const [upiCopied, setUpiCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  const createDeposit = useCreateDeposit();

  const presetAmounts = [50, 100, 200, 500, 1000, 2000];

  const copyUpi = () => {
    navigator.clipboard.writeText(UPI_ID);
    setUpiCopied(true);
    setTimeout(() => setUpiCopied(false), 2000);
    toast({ title: 'UPI ID copied!' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) < 10) {
      toast({ title: 'Minimum deposit is ₹10', variant: 'destructive' });
      return;
    }
    if (!transactionId.trim()) {
      toast({ title: 'Transaction / UTR ID is required', variant: 'destructive' });
      return;
    }
    createDeposit.mutate(
      {
        data: {
          amount: Number(amount),
          method: 'upi',
          referenceId: transactionId.trim(),
          screenshotUrl: screenshotUrl.trim() || null,
        } as any,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          setAmount('');
          setTransactionId('');
          setScreenshotUrl('');
        },
        onError: (err: any) => {
          toast({
            title: 'Submission Failed',
            description: err?.data?.error || 'An error occurred.',
            variant: 'destructive',
          });
        },
      }
    );
  };

  if (submitted) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4 px-4">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring' }}>
            <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
          </motion.div>
          <h2 className="text-2xl font-black text-white">Deposit Submitted!</h2>
          <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
            Your payment is under review. Admin will approve it shortly and your balance will be credited.
          </p>
          <div className="flex gap-3 mt-2">
            <button
              onClick={() => setSubmitted(false)}
              className="px-5 py-2.5 bg-primary/10 border border-primary/30 text-primary rounded-xl font-bold text-sm hover:bg-primary/20 transition-colors"
            >
              Submit Another
            </button>
            <Link href="/history">
              <span className="px-5 py-2.5 bg-white/5 border border-white/10 text-gray-300 rounded-xl font-bold text-sm hover:bg-white/10 transition-colors cursor-pointer inline-block">
                View History
              </span>
            </Link>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-5 pb-20 max-w-lg mx-auto">
        {/* Balance */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card/50 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 text-primary mb-1">
              <Wallet className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Wallet</span>
            </div>
            <span className="text-2xl font-black text-white">₹{summary?.balance ?? 0}</span>
          </div>
          <div className="bg-card/50 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 text-secondary mb-1">
              <Wallet className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Today</span>
            </div>
            <span className="text-2xl font-black text-white">₹{summary?.todayEarnings ?? 0}</span>
          </div>
        </div>

        {/* Step 1 — Pay via UPI */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-black font-black text-sm shrink-0">1</div>
            <h2 className="text-sm font-black text-white uppercase tracking-wide">Pay via UPI</h2>
          </div>

          {/* QR Code */}
          <div className="flex justify-center py-1">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl" />
              <img
                src={QR_URL}
                alt="UPI QR Code"
                className="relative w-52 h-52 object-cover rounded-2xl border-2 border-primary/40 shadow-[0_0_30px_rgba(0,240,255,0.2)]"
              />
            </div>
          </div>

          {/* UPI ID copy */}
          <div className="bg-black/40 border border-primary/20 rounded-xl p-3.5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-0.5">UPI ID</p>
              <p className="text-base font-black text-white">{UPI_ID}</p>
            </div>
            <button
              onClick={copyUpi}
              className={`p-2.5 rounded-lg border transition-all shrink-0 ${upiCopied ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-white/10 text-muted-foreground hover:text-white hover:border-white/20'}`}
            >
              {upiCopied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          <div className="bg-primary/5 border border-primary/15 rounded-xl p-3 flex gap-2.5">
            <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-gray-400 leading-relaxed">
              Open GPay / PhonePe / Paytm → scan QR or enter UPI ID → pay exact amount → save the transaction ID.
            </p>
          </div>
        </motion.div>

        {/* Step 2 — Submit details */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-5"
        >
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-white font-black text-sm shrink-0">2</div>
            <h2 className="text-sm font-black text-white uppercase tracking-wide">Submit Payment Details</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Amount */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Amount Paid (₹)</label>
              <input
                type="number"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                min="10"
                placeholder="Enter amount you paid"
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white text-base font-bold placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
              />
              <div className="grid grid-cols-3 gap-1.5">
                {presetAmounts.map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setAmount(p.toString())}
                    className={`py-1.5 rounded-lg text-xs font-bold border transition-all ${amount === p.toString() ? 'bg-primary/15 border-primary/50 text-primary' : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-200'}`}
                  >
                    ₹{p}
                  </button>
                ))}
              </div>
            </div>

            {/* Transaction ID */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Transaction / UTR ID <span className="text-red-400 normal-case font-medium">*required</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Hash className="h-4 w-4 text-muted-foreground" />
                </div>
                <input
                  type="text"
                  required
                  value={transactionId}
                  onChange={e => setTransactionId(e.target.value)}
                  placeholder="e.g. 408123456789"
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white text-sm font-mono placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                />
              </div>
            </div>

            {/* Screenshot URL */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Screenshot Link <span className="text-muted-foreground/60 normal-case font-normal">(optional but recommended)</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <LinkIcon className="h-4 w-4 text-muted-foreground" />
                </div>
                <input
                  type="url"
                  value={screenshotUrl}
                  onChange={e => setScreenshotUrl(e.target.value)}
                  placeholder="https://imgur.com/..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                />
              </div>
              <p className="text-xs text-muted-foreground/70">
                Upload to{' '}
                <a href="https://imgur.com/upload" target="_blank" rel="noreferrer" className="text-primary hover:underline">
                  imgur.com
                </a>{' '}
                and paste the image link here.
              </p>
            </div>

            <button
              type="submit"
              disabled={createDeposit.isPending}
              className="w-full bg-primary text-black font-black py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(0,240,255,0.25)] disabled:opacity-60 text-sm uppercase tracking-wider mt-1"
            >
              {createDeposit.isPending ? 'Submitting...' : 'Submit Payment'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </form>
        </motion.div>

        <div className="text-center">
          <Link href="/history">
            <span className="text-sm text-primary hover:underline cursor-pointer font-bold">View Deposit History →</span>
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
