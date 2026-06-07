import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Shield, User, Lock } from 'lucide-react';
import { useLogin } from '@workspace/api-client-react';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  
  const loginMutation = useLogin();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ data: { username, password } }, {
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
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-[100px]" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-card border border-secondary/30 rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(188,19,254,0.2)]">
            <Shield className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-3xl font-black text-white uppercase tracking-widest text-shadow-[0_0_10px_rgba(188,19,254,0.5)]">ADMIN PANEL</h1>
          <p className="text-muted-foreground font-medium mt-2">Restricted Access</p>
        </div>

        <div className="bg-card/40 backdrop-blur-xl border border-secondary/30 shadow-lg rounded-2xl p-6 md:p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-300 uppercase">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
                <input 
                  type="text" 
                  required
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  placeholder="Admin username"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-300 uppercase">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  placeholder="Admin password"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loginMutation.isPending}
              className="w-full bg-secondary text-secondary-foreground font-black text-lg py-4 rounded-xl mt-4 hover:bg-secondary/90 transition-all shadow-[0_0_15px_rgba(188,19,254,0.4)] disabled:opacity-70"
            >
              {loginMutation.isPending ? "AUTHENTICATING..." : "LOGIN AS ADMIN"}
            </button>
          </form>
        </div>
        
        <div className="mt-10 text-center">
          <Link href="/login" className="text-xs font-bold text-muted-foreground hover:text-white transition-colors uppercase tracking-wider">
            Back to User Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
