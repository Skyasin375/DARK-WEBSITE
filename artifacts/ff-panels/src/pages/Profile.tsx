import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useGetMe, useChangePassword } from '@workspace/api-client-react';
import { User, Mail, Shield, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

export default function Profile() {
  const { data: user } = useGetMe();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { toast } = useToast();
  const changePassword = useChangePassword();

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast({ title: "Passwords do not match", variant: "destructive" });
      return;
    }
    
    changePassword.mutate({ data: { newPassword, confirmPassword } }, {
      onSuccess: () => {
        toast({ title: "Password changed successfully" });
        setNewPassword('');
        setConfirmPassword('');
      },
      onError: (err: any) => {
        toast({ title: "Failed to change password", description: err?.data?.error, variant: "destructive" });
      }
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6 pb-20">
        
        {/* Account Info */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/5">
            <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center text-primary font-bold text-2xl">
              {user?.username?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">@{user?.username}</h2>
              <div className={`text-xs font-bold uppercase mt-1 px-2 py-0.5 rounded w-fit ${user?.role === 'reseller' ? 'bg-secondary/20 text-secondary border border-secondary/30' : 'bg-primary/20 text-primary border border-primary/30'}`}>
                {user?.role || 'USER'}
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 bg-black/40 p-3 rounded-lg border border-white/5">
              <User className="w-5 h-5 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground font-bold uppercase">Username</div>
                <div className="text-white font-medium">{user?.username}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-black/40 p-3 rounded-lg border border-white/5">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground font-bold uppercase">Email Address</div>
                <div className="text-white font-medium">{user?.email}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-black/40 p-3 rounded-lg border border-white/5">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground font-bold uppercase">Account Status</div>
                <div className="text-[#00ff66] font-bold">Active & Secure</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Change Password */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-primary" /> Change Password
          </h3>
          
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-300 uppercase">New Password</label>
              <input 
                type="password" 
                required
                minLength={6}
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder="Enter new password"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-300 uppercase">Confirm Password</label>
              <input 
                type="password" 
                required
                minLength={6}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder="Confirm new password"
              />
            </div>

            <button 
              type="submit" 
              disabled={changePassword.isPending}
              className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors shadow-[0_0_10px_rgba(0,240,255,0.3)] disabled:opacity-70 mt-2"
            >
              {changePassword.isPending ? "UPDATING..." : "UPDATE PASSWORD"}
            </button>
          </form>
        </motion.div>

      </div>
    </AppLayout>
  );
}
