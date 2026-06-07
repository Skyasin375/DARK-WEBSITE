import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useGetPanels, useBuyKey } from '@workspace/api-client-react';
import { Search, Tag, Zap, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose } from '@/components/ui/drawer';
import type { Panel, Plan } from '@workspace/api-client-react';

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
        toast({
          title: "Key Generated Successfully",
          description: "Your key has been generated and balance deducted.",
        });
      },
      onError: (err: any) => {
        toast({
          title: "Purchase Failed",
          description: err?.data?.error || "Insufficient balance or unknown error.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6 pb-20">
        
        {/* Coupon Code Section */}
        <div className="flex items-center gap-2">
          <input 
            type="text" 
            placeholder="Enter Coupon Code" 
            className="flex-1 bg-black/40 border border-primary/30 rounded-lg px-4 py-3 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
          <button className="bg-primary/20 text-primary border border-primary/50 font-bold px-6 py-3 rounded-lg hover:bg-primary/30 transition-colors">
            APPLY
          </button>
        </div>

        {/* Panel List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" /> Active Panels
          </h2>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="h-48 glass-card rounded-2xl animate-pulse bg-white/5"></div>
              ))}
            </div>
          ) : (
            panels?.map((panel) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={panel.id} 
                className="glass-card rounded-2xl overflow-hidden relative group"
              >
                {/* Notice Banner */}
                {panel.notice && (
                  <div className="bg-secondary/20 border-b border-secondary/30 px-4 py-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-secondary shrink-0" />
                    <p className="text-xs font-medium text-secondary">{panel.notice}</p>
                  </div>
                )}
                
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-black text-white">{panel.name}</h3>
                    <div className="flex gap-1.5">
                      {panel.tags?.map(tag => (
                        <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-white/10 px-2 py-1 rounded-md text-gray-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{panel.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-5">
                    {panel.features?.slice(0, 4).map((feature, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                        <span className="text-xs font-medium text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-3 mt-4 pt-4 border-t border-white/5">
                    <a href="#" className="flex-1 text-center py-2.5 rounded-lg border border-white/10 text-sm font-bold text-gray-300 hover:bg-white/5 transition-colors">
                      Update Info
                    </a>
                    <button 
                      onClick={() => handlePanelClick(panel)}
                      className="flex-1 bg-primary text-primary-foreground py-2.5 rounded-lg font-bold text-sm hover:bg-primary/90 transition-colors shadow-[0_0_10px_rgba(0,240,255,0.3)] flex items-center justify-center gap-2"
                    >
                      Buy Key <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Purchase Drawer */}
        <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
          <DrawerContent className="bg-card border-t border-primary/20">
            <div className="mx-auto w-full max-w-sm">
              <DrawerHeader>
                <DrawerTitle className="text-2xl font-black text-center text-primary">{selectedPanel?.name}</DrawerTitle>
                <DrawerDescription className="text-center">Select a plan duration</DrawerDescription>
              </DrawerHeader>
              <div className="p-4 pb-0 space-y-3">
                {selectedPanel?.plans?.map((plan) => (
                  <div key={plan.id} className="flex items-center justify-between p-4 bg-black/40 border border-primary/20 rounded-xl hover:border-primary/50 transition-colors">
                    <div>
                      <h4 className="font-bold text-white text-lg">{plan.durationDays} Days</h4>
                      <p className="text-sm text-muted-foreground">Duration</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-black text-xl text-primary">₹{plan.price}</span>
                      <button 
                        onClick={() => handleBuyPlan(plan)}
                        disabled={buyKey.isPending}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold hover:bg-primary/90 disabled:opacity-50"
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <DrawerFooter>
                <DrawerClose asChild>
                  <button className="py-3 font-bold text-muted-foreground w-full rounded-lg border border-white/10 hover:bg-white/5">Cancel</button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>

      </div>
    </AppLayout>
  );
}
