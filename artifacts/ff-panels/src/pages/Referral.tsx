import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useGetMe } from '@workspace/api-client-react';
import { Users, Copy, Check, Gift, Link as LinkIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

export default function Referral() {
  const { data: user } = useGetMe();
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    if (user?.referralCode) {
      navigator.clipboard.writeText(user.referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({ title: "Referral code copied!" });
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6 pb-20">
        
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 text-center"
        >
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/30 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
            <Gift className="w-10 h-10 text-primary" />
          </div>
          
          <h2 className="text-2xl font-black text-white uppercase mb-2">Invite & Earn</h2>
          <p className="text-muted-foreground mb-6">
            Share your referral code with friends. When they register and make their first deposit, you both earn rewards!
          </p>

          <div className="bg-black/50 border border-white/10 rounded-xl p-4 max-w-sm mx-auto">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Your Referral Code</div>
            
            {user?.referralCode ? (
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-primary/10 text-primary font-black text-xl py-3 rounded-lg border border-primary/30 tracking-widest">
                  {user.referralCode}
                </code>
                <button 
                  onClick={handleCopy}
                  className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-lg border border-white/20 transition-colors"
                >
                  {copied ? <Check className="w-6 h-6 text-[#00ff66]" /> : <Copy className="w-6 h-6" />}
                </button>
              </div>
            ) : (
              <div className="text-muted-foreground italic p-3">No referral code assigned</div>
            )}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <LinkIcon className="w-5 h-5 text-primary" /> How it works
          </h3>
          
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center font-bold text-primary shrink-0">1</div>
              <div>
                <h4 className="font-bold text-white">Share your code</h4>
                <p className="text-sm text-muted-foreground mt-1">Send your unique referral code to your friends.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center font-bold text-primary shrink-0">2</div>
              <div>
                <h4 className="font-bold text-white">They register</h4>
                <p className="text-sm text-muted-foreground mt-1">Friends use your code during account creation.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center font-bold text-primary shrink-0">3</div>
              <div>
                <h4 className="font-bold text-white">You get rewarded</h4>
                <p className="text-sm text-muted-foreground mt-1">Earn bonus balance when they make their first deposit.</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </AppLayout>
  );
}
