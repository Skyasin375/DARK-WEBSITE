import React from 'react';
import { Link } from 'wouter';
import { Gamepad2, Shield, Zap, Clock, CreditCard, CheckCircle2, ChevronRight, Star, Users, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGetPanels } from '@workspace/api-client-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
});

export default function LandingPage() {
  const { data: panels } = useGetPanels();

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-x-hidden">
      {/* ── Ambient background ── */}
      <div className="fixed top-0 left-1/3 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary/8 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed top-1/2 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* ── Header ── */}
      <header className="h-16 md:h-20 flex items-center justify-between px-5 md:px-10 border-b border-white/[0.06] bg-background/70 backdrop-blur-xl sticky top-0 z-50">
        <Link href="/">
          <div className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-9 h-9 bg-primary/10 border border-primary/30 rounded-xl flex items-center justify-center shadow-[0_0_12px_rgba(0,240,255,0.15)]">
              <Gamepad2 className="w-5 h-5 text-primary" />
            </div>
            <span className="font-black text-xl tracking-wider text-white">FF <span className="text-primary" style={{ textShadow: '0 0 20px rgba(0,240,255,0.5)' }}>PANELS</span></span>
          </div>
        </Link>
        <nav className="flex items-center gap-2 md:gap-3">
          <Link href="/login">
            <button className="text-sm text-gray-300 font-semibold hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition-all">
              Sign In
            </button>
          </Link>
          <Link href="/register">
            <button className="bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-primary/90 transition-all shadow-[0_0_16px_rgba(0,240,255,0.35)] hover:shadow-[0_0_24px_rgba(0,240,255,0.5)]">
              Get Started
            </button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative px-5 pt-20 pb-24 md:pt-32 md:pb-36 flex flex-col items-center text-center overflow-hidden">
          {/* Mesh grid overlay */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#00f0ff 1px, transparent 1px), linear-gradient(to right, #00f0ff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

          <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 bg-primary/8 border border-primary/20 px-4 py-1.5 rounded-full text-primary text-xs font-bold uppercase tracking-widest mb-8">
            <Star className="w-3.5 h-3.5 fill-primary" />
            India's #1 Free Fire Panel Store
          </motion.div>

          <motion.h1 {...fadeUp(0.08)} className="text-[2.8rem] md:text-[5.5rem] font-black leading-[1.05] uppercase tracking-tight mb-6 max-w-4xl">
            <span className="text-white">Dominate </span>
            <span className="text-white">with </span>
            <br />
            <span style={{ background: 'linear-gradient(135deg, #00f0ff 0%, #bc13fe 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 0 30px rgba(0,240,255,0.3))' }}>
              FF PANELS
            </span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="text-base md:text-lg text-gray-400 max-w-xl mb-10 leading-relaxed">
            Premium Free Fire game panels. Instant key delivery, 100% undetected, and always up to date.
          </motion.p>

          <motion.div {...fadeUp(0.22)} className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link href="/register">
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-black font-black px-8 py-4 rounded-2xl text-base hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:shadow-[0_0_50px_rgba(0,240,255,0.6)]">
                Create Free Account <ChevronRight className="w-5 h-5" />
              </button>
            </Link>
            <Link href="/store">
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/[0.04] text-white border border-white/10 font-bold px-8 py-4 rounded-2xl text-base hover:bg-white/[0.08] hover:border-white/20 transition-all">
                Browse Store
              </button>
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center justify-center gap-4 mt-12">
            {['Instant Delivery', '100% Safe', '24/7 Support', 'Trusted by 5K+'].map(badge => (
              <div key={badge} className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                {badge}
              </div>
            ))}
          </motion.div>
        </section>

        {/* ── Stats ── */}
        <section className="border-y border-white/[0.06] bg-white/[0.02] backdrop-blur-sm">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-y md:divide-y-0 divide-white/[0.06]">
            {[
              { value: '10K+', label: 'Keys Sold', color: 'text-white' },
              { value: '5K+', label: 'Happy Users', color: 'text-primary' },
              { value: '24/7', label: 'Live Support', color: 'text-white' },
              { value: '99.9%', label: 'Uptime', color: 'text-secondary' },
            ].map(stat => (
              <div key={stat.label} className="px-8 py-8 text-center">
                <div className={`text-3xl md:text-4xl font-black mb-1.5 ${stat.color}`} style={stat.color === 'text-primary' ? { textShadow: '0 0 20px rgba(0,240,255,0.4)' } : stat.color === 'text-secondary' ? { textShadow: '0 0 20px rgba(188,19,254,0.4)' } : {}}>
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Features ── */}
        <section className="px-5 py-24 md:py-32 max-w-6xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-16">
            <p className="text-primary text-xs font-bold uppercase tracking-widest mb-3">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase">Built for Gamers</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: Zap,
                iconColor: 'text-primary',
                iconBg: 'bg-primary/10 border-primary/20',
                glow: '0_0_40px_rgba(0,240,255,0.08)',
                title: 'Instant Delivery',
                desc: 'Keys are delivered the moment your payment is approved. Zero waiting time.',
              },
              {
                icon: Shield,
                iconColor: 'text-secondary',
                iconBg: 'bg-secondary/10 border-secondary/20',
                glow: '0_0_40px_rgba(188,19,254,0.08)',
                title: '100% Undetected',
                desc: 'Panels are rigorously tested and updated regularly for maximum safety.',
              },
              {
                icon: CreditCard,
                iconColor: 'text-[#00ff88]',
                iconBg: 'bg-[#00ff88]/10 border-[#00ff88]/20',
                glow: '0_0_40px_rgba(0,255,136,0.08)',
                title: 'Easy UPI Payments',
                desc: 'Pay instantly using GPay, PhonePe, or any UPI app. No hidden fees.',
              },
            ].map((f, i) => (
              <motion.div {...fadeUp(i * 0.08)} key={f.title} className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-7 hover:border-white/15 transition-all group" style={{ boxShadow: f.glow }}>
                <div className={`w-14 h-14 rounded-2xl ${f.iconBg} border flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}>
                  <f.icon className={`w-7 h-7 ${f.iconColor}`} />
                </div>
                <h3 className="text-lg font-black text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Panels Preview ── */}
        {panels && panels.length > 0 && (
          <section className="px-5 py-24 border-y border-white/[0.06] bg-white/[0.015]">
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-end mb-12">
                <div>
                  <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Our Products</p>
                  <h2 className="text-3xl md:text-4xl font-black text-white uppercase">Available Panels</h2>
                </div>
                <Link href="/store">
                  <button className="flex items-center gap-1.5 text-sm font-bold text-primary hover:text-primary/80 transition-colors">
                    View All <ChevronRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {panels.slice(0, 3).map((panel, i) => (
                  <motion.div {...fadeUp(i * 0.07)} key={panel.id} className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 hover:border-primary/30 hover:shadow-[0_0_30px_rgba(0,240,255,0.07)] transition-all group cursor-pointer">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-black text-white group-hover:text-primary transition-colors">{panel.name}</h3>
                      {panel.tags?.[0] && (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-secondary/15 border border-secondary/25 px-2 py-0.5 rounded-md text-secondary">
                          {panel.tags[0]}
                        </span>
                      )}
                    </div>
                    <div className="space-y-2 mb-6">
                      {panel.features?.slice(0, 3).map((feature, fi) => (
                        <div key={fi} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="text-xs text-gray-400">{feature}</span>
                        </div>
                      ))}
                    </div>
                    {panel.plans && panel.plans.length > 0 && (
                      <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                        <span className="text-xs text-muted-foreground font-medium">Starting from</span>
                        <span className="text-xl font-black text-primary">₹{Math.min(...panel.plans.map(p => p.price))}</span>
                      </div>
                    )}
                    <Link href="/register">
                      <button className="w-full mt-4 py-2.5 rounded-xl bg-primary/10 border border-primary/25 text-primary text-sm font-bold hover:bg-primary/20 transition-all">
                        Get This Panel
                      </button>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── How it works ── */}
        <section className="px-5 py-24 md:py-32 max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary text-xs font-bold uppercase tracking-widest mb-3">Simple Process</p>
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase">How It Works</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', icon: Users, title: 'Create Account', desc: 'Register in 30 seconds. No email verification required.' },
              { step: '02', icon: CreditCard, title: 'Add Balance', desc: 'Deposit via UPI — instant and secure.' },
              { step: '03', icon: Zap, title: 'Buy a Panel', desc: 'Choose your panel and duration. One click purchase.' },
              { step: '04', icon: Award, title: 'Get Your Key', desc: 'Key delivered instantly to your account.' },
            ].map((step, i) => (
              <div key={step.step} className="relative">
                {i < 3 && <div className="hidden md:block absolute top-7 left-[calc(50%+28px)] right-[-50%] h-px bg-gradient-to-r from-primary/30 to-transparent" />}
                <div className="flex flex-col items-center text-center">
                  <div className="relative w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,240,255,0.1)]">
                    <step.icon className="w-6 h-6 text-primary" />
                    <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center text-black text-[9px] font-black">{step.step.slice(1)}</div>
                  </div>
                  <h4 className="font-black text-white text-sm mb-1.5">{step.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="px-5 py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-secondary/8" />
          <div className="absolute inset-0 border-y border-primary/10" />
          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase mb-5 leading-tight">Ready to <span style={{ background: 'linear-gradient(135deg, #00f0ff, #bc13fe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Dominate?</span></h2>
            <p className="text-gray-400 mb-10 leading-relaxed">Join 5,000+ players already winning with FF Panels.</p>
            <Link href="/register">
              <button className="bg-primary text-black font-black text-base px-10 py-4 rounded-2xl hover:bg-primary/90 transition-all shadow-[0_0_40px_rgba(0,240,255,0.5)] hover:shadow-[0_0_60px_rgba(0,240,255,0.7)]">
                Create Free Account →
              </button>
            </Link>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="px-5 md:px-10 py-10 border-t border-white/[0.06] bg-black/40">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary/10 border border-primary/25 rounded-xl flex items-center justify-center">
              <Gamepad2 className="w-4 h-4 text-primary" />
            </div>
            <span className="font-black text-white tracking-wider">FF PANELS</span>
          </div>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} FF PANELS. All rights reserved.</p>
          <div className="flex gap-5 text-xs text-muted-foreground">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="https://t.me/ffpanels_support" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 font-bold transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
