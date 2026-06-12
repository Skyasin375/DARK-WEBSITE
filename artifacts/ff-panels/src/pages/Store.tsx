import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useGetPanels, useBuyKey } from '@workspace/api-client-react';
import { Zap, ChevronRight, CheckCircle2, AlertCircle, ShoppingBag, Clock, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose } from '@/components/ui/drawer';
import type { Panel, Plan } from '@workspace/api-client-react';

const durationLabel = (days: number) => {
  if (days === 1) return '1 Day';
  if (days === 7) return '1 Week';
  if (days === 30) return '1 Month';
  if (days === 90) return '3 Months';
  return `${days} Days`;
};

export default function Store() {
  const { data: panels, isLoading } = useGetPanels();
  const [selectedPanel, setSelectedPanel] = useState<Panel | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { toast } = useToast();
  const buyKey = useBuyKey();

  const handlePanelClick = (panel: Panel) => {
    setSelectedPanel(panel);
    setIsDrawerOpen(true);
  };

  const handleBuyPlan = (plan: Plan) => {
    buyKey.mutate({ data: { planId: plan.id! } }, {
      onSuccess: () => {
        setIsDrawerOpen(false);
        toast({ title: '🎉 Key Generated!', description: 'Check My Keys to view your activation key.' });
      },
      onError: (err: any) => {
        toast({
          title: 'Purchase Failed',
          description: err?.data?.error || 'Insufficient balance or out of stock.',
          variant: 'destructive',
        });
      },
    });
  };

  return (
    <AppLayout>
      <div className="space-y-5 pb-24 max-w-lg mx-auto">

        {/* Header */}
        <div className="flex items-center gap-2 mb-1">
          <ShoppingBag className="w-5 h-5 text-primary" />
          <h1 className="text-lg font-black text-white uppercase tracking-wide">Store</h1>
          {panels && <span className="ml-auto text-xs font-bold text-muted-foreground">{panels.length} panels</span>}
        </div>

        {/* Panel List */}
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-52 bg-card/30 border border-white/[0.06] rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : panels?.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="font-bold">No panels available yet</p>
          </div>
        ) : (
          panels?.map((panel, i) => (
            <motion.div
              key={panel.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-card/40 border border-white/[0.08] rounded-2xl overflow-hidden hover:border-primary/25 hover:shadow-[0_0_30px_rgba(0,240,255,0.06)] transition-all"
            >
              {/* Notice */}
              {panel.notice && (
                <div className="bg-secondary/10 border-b border-secondary/20 px-4 py-2.5 flex items-center gap-2">
                  <AlertCircle className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <p className="text-xs font-semibold text-secondary">{panel.notice}</p>
                </div>
              )}

              <div className="p-5">
                {/* Title row */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-black text-white">{panel.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{panel.description}</p>
                  </div>
                  <div className="flex gap-1.5 flex-wrap justify-end ml-3">
                    {panel.tags?.slice(0, 2).map(tag => (
                      <span key={tag} className="text-[9px] font-black uppercase tracking-wider bg-secondary/10 border border-secondary/20 px-2 py-0.5 rounded-md text-secondary">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-1.5 mb-4">
                  {panel.features?.slice(0, 6).map((feature, fi) => (
                    <div key={fi} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                      <span className="text-xs text-gray-400 truncate">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing preview */}
                {panel.plans && panel.plans.length > 0 && (
                  <div className="flex gap-2 mb-4">
                    {panel.plans.slice(0, 3).map(plan => (
                      <div key={plan.id} className="flex-1 bg-black/30 border border-white/[0.07] rounded-xl px-2 py-2 text-center">
                        <p className="text-[9px] font-bold text-muted-foreground uppercase mb-0.5">{durationLabel(plan.durationDays)}</p>
                        <p className="text-sm font-black text-primary">₹{plan.price}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Action */}
                <button
                  onClick={() => handlePanelClick(panel)}
                  className="w-full bg-primary text-black py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-[0_0_16px_rgba(0,240,255,0.2)] hover:shadow-[0_0_24px_rgba(0,240,255,0.35)]"
                >
                  <Zap className="w-4 h-4" /> Buy Key <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))
        )}

        {/* Purchase Drawer */}
        <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
          <DrawerContent className="bg-card border-t border-primary/20 rounded-t-3xl">
            <div className="mx-auto w-full max-w-sm">
              <DrawerHeader className="pb-2">
                <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-4" />
                <DrawerTitle className="text-xl font-black text-center text-white">{selectedPanel?.name}</DrawerTitle>
                <DrawerDescription className="text-center text-sm">Choose your access duration</DrawerDescription>
              </DrawerHeader>

              <div className="px-4 pb-2 space-y-2.5">
                {/* Security note */}
                <div className="flex items-center gap-2 bg-primary/5 border border-primary/15 rounded-xl px-3 py-2.5 mb-4">
                  <Shield className="w-4 h-4 text-primary shrink-0" />
                  <p className="text-xs text-gray-400">Key is delivered instantly after purchase. Deducted from your wallet.</p>
                </div>

                {selectedPanel?.plans?.map(plan => (
                  <div key={plan.id} className="flex items-center justify-between bg-black/40 border border-white/[0.08] hover:border-primary/30 rounded-2xl p-4 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center">
                        <Clock className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-black text-white">{durationLabel(plan.durationDays)}</p>
                        <p className="text-xs text-muted-foreground">{plan.durationDays} day access</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-black text-xl text-primary">₹{plan.price}</span>
                      <button
                        onClick={() => handleBuyPlan(plan)}
                        disabled={buyKey.isPending}
                        className="bg-primary text-black px-4 py-2 rounded-xl font-black text-sm hover:bg-primary/90 transition-all shadow-[0_0_12px_rgba(0,240,255,0.3)] disabled:opacity-50"
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <DrawerFooter className="pt-3">
                <DrawerClose asChild>
                  <button className="w-full py-3 font-bold text-sm text-muted-foreground rounded-xl border border-white/10 hover:bg-white/5 transition-colors">
                    Cancel
                  </button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </AppLayout>
  );
}
