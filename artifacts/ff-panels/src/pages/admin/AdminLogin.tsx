import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Shield, Mail, Lock } from 'lucide-react';
import { useLogin } from '@workspace/api-client-react';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [_, setLocation] = useLocation();
  const { toast } = useToast();

  const loginMutation = useLogin();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Send email in the username field — backend checks both username AND email
    loginMutation.mutate({ data: { username: email, password } }, {
      onSuccess: (res) => {
        if (res.user.role === 'admin') {
          localStorage.setItem('ff_token', res.token);
          setLocation('/admin/dashboard');
        } else {
          toast({
            title: "Access Denied",
            description: "You do not have administrator privileges.",
            variant: "destructive"
          });
        }
      },
      onError: (err: any) => {
        toast({
          title: "Login Failed",
          description: err?.data?.error || "Invalid credentials",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-md relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-card border border-secondary/30 rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(188,19,254,0.2)]">
            <Shield className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-3xl font-black text-white uppercase tracking-widest" style={{ textShadow: '0 0 20px rgba(188,19,254,0.5)' }}>
            ADMIN PANEL
          </h1>
          <p className="text-muted-foreground text-sm mt-2">Restricted Access Only</p>
        </div>

        <div className="bg-card/50 backdrop-blur-xl border border-secondary/20 rounded-2xl p-6 md:p-8 shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Admin Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white text-sm placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/40 transition-all"
                  placeholder="admin@email.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-muted-foreground" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white text-sm placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/40 transition-all"
                  placeholder="Enter admin password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full bg-secondary text-white font-black text-sm py-3.5 rounded-xl mt-2 hover:bg-secondary/90 transition-all shadow-[0_0_20px_rgba(188,19,254,0.3)] disabled:opacity-60 uppercase tracking-wider"
            >
              {loginMutation.isPending ? "Authenticating..." : "Login as Admin"}
            </button>
          </form>
        </div>

        <div className="mt-8 text-center">
          <Link href="/login" className="text-xs text-muted-foreground hover:text-white transition-colors uppercase tracking-wider">
            ← Back to User Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
