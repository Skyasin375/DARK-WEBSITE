import React from 'react';
import { Link } from 'wouter';
import { Gamepad2, Shield, Zap, Clock, CreditCard, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGetPanels } from '@workspace/api-client-react';

export default function LandingPage() {
  const { data: panels } = useGetPanels();

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <header className="h-20 flex items-center justify-between px-6 border-b border-white/5 bg-background/80 backdrop-blur-md z-40 relative">
        <div className="flex items-center gap-2">
          <Gamepad2 className="w-8 h-8 text-primary" />
          <span className="font-black text-2xl tracking-wider text-primary neon-text">FF PANELS</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login">
            <button className="text-white font-bold hover:text-primary transition-colors">Sign In</button>
          </Link>
          <Link href="/register">
            <button className="bg-primary text-primary-foreground font-bold px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(0,240,255,0.4)]">
              Register
            </button>
          </Link>
        </div>
      </header>

      <main className="flex-1 z-10">
        {/* Hero Section */}
        <section className="px-6 py-20 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-primary/10 border border-primary/30 px-4 py-1.5 rounded-full text-primary font-bold text-sm mb-6"
          >
            India's #1 Gaming Panel Store
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight uppercase"
          >
            Dominate with <br/><span className="text-primary neon-text">FF Panels</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mb-10"
          >
            Get instant access to premium Free Fire game panels. 100% safe, undetected, and regularly updated for the ultimate gaming experience.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-4 w-full md:w-auto"
          >
            <Link href="/register" className="flex-1 md:flex-none">
              <button className="w-full bg-primary text-primary-foreground font-bold px-8 py-4 rounded-xl text-lg hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(0,240,255,0.5)]">
                Get Started
              </button>
            </Link>
            <Link href="/store" className="flex-1 md:flex-none">
              <button className="w-full bg-white/5 text-white border border-white/10 font-bold px-8 py-4 rounded-xl text-lg hover:bg-white/10 transition-colors">
                View Store
              </button>
            </Link>
          </motion.div>
        </section>

        {/* Stats */}
        <section className="px-6 py-10 bg-black/40 border-y border-white/5">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-black text-white mb-1">10K+</div>
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Keys Sold</div>
            </div>
            <div>
              <div className="text-3xl font-black text-primary neon-text mb-1">5K+</div>
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Happy Users</div>
            </div>
            <div>
              <div className="text-3xl font-black text-white mb-1">24/7</div>
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Support</div>
            </div>
            <div>
              <div className="text-3xl font-black text-secondary neon-text mb-1">99.9%</div>
              <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Uptime</div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="px-6 py-20 max-w-6xl mx-auto">
          <h2 className="text-3xl font-black text-white text-center mb-12 uppercase">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 border border-primary/30">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Instant Delivery</h3>
              <p className="text-muted-foreground">Keys are delivered instantly after successful payment. No waiting time.</p>
            </div>
            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4 border border-secondary/30">
                <Shield className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">100% Safe Panels</h3>
              <p className="text-muted-foreground">Our panels are regularly updated and tested to ensure maximum safety.</p>
            </div>
            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-[#00ff66]/20 flex items-center justify-center mx-auto mb-4 border border-[#00ff66]/30">
                <CreditCard className="w-8 h-8 text-[#00ff66]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Easy Payments</h3>
              <p className="text-muted-foreground">We accept all major UPI apps and Binance Pay for seamless transactions.</p>
            </div>
          </div>
        </section>

        {/* Store Preview */}
        <section className="px-6 py-20 bg-black/40 border-y border-white/5">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-black text-white uppercase">Available Panels</h2>
                <p className="text-muted-foreground mt-2">Check out our latest offerings</p>
              </div>
              <Link href="/store">
                <button className="text-primary font-bold hover:underline">View All</button>
              </Link>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {panels?.slice(0, 3).map((panel) => (
                <div key={panel.id} className="glass-card rounded-2xl p-5 border border-primary/20 hover:border-primary/50 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-black text-white">{panel.name}</h3>
                    <div className="flex gap-1.5">
                      {panel.tags?.slice(0,1).map(tag => (
                        <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-white/10 px-2 py-1 rounded-md text-gray-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2 mb-6">
                    {panel.features?.slice(0, 3).map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/register">
                    <button className="w-full bg-primary/20 text-primary border border-primary/50 py-3 rounded-lg font-bold hover:bg-primary/30 transition-colors">
                      Purchase
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/10" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl font-black text-white uppercase mb-6">Ready to dominate?</h2>
            <p className="text-xl text-gray-300 mb-10">Join thousands of players and start winning today.</p>
            <Link href="/register">
              <button className="bg-primary text-primary-foreground font-black text-xl px-10 py-5 rounded-xl hover:bg-primary/90 transition-colors shadow-[0_0_30px_rgba(0,240,255,0.6)] neon-border">
                CREATE ACCOUNT
              </button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-white/5 bg-black/60 text-center text-sm font-medium text-muted-foreground z-10">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Gamepad2 className="w-6 h-6 text-primary" />
          <span className="font-black text-lg tracking-wider text-white">FF PANELS</span>
        </div>
        <p className="mb-4">© {new Date().getFullYear()} FF PANELS. All rights reserved.</p>
        <div className="flex justify-center gap-4">
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="https://t.me/ffpanels_support" target="_blank" rel="noopener noreferrer" className="text-[#00ff66] hover:underline">24/7 Support</a>
        </div>
      </footer>
    </div>
  );
}
