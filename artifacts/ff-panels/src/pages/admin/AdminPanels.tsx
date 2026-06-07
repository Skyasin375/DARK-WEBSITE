import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useAdminGetPanels, useAdminCreatePanel, useAdminDeletePanel, useAdminCreatePlan, useAdminDeletePlan, getAdminGetPanelsQueryKey } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { Plus, Edit, Trash2, Key, Database, Layers } from 'lucide-react';
import { Link } from 'wouter';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function AdminPanels() {
  const { data: panels, isLoading } = useAdminGetPanels();
  const createPanel = useAdminCreatePanel();
  const deletePanel = useAdminDeletePanel();
  const createPlan = useAdminCreatePlan();
  const deletePlan = useAdminDeletePlan();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newPanel, setNewPanel] = useState({ name: '', description: '', features: '', tags: '', notice: '' });
  
  const [planPanelId, setPlanPanelId] = useState<number | null>(null);
  const [newPlan, setNewPlan] = useState({ durationDays: 30, price: 100 });

  const handleCreatePanel = (e: React.FormEvent) => {
    e.preventDefault();
    createPanel.mutate({
      data: {
        name: newPanel.name,
        description: newPanel.description,
        features: newPanel.features.split(',').map(f => f.trim()),
        tags: newPanel.tags.split(',').map(t => t.trim()),
        notice: newPanel.notice || null,
        isActive: true
      }
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getAdminGetPanelsQueryKey() });
        setIsCreateOpen(false);
        setNewPanel({ name: '', description: '', features: '', tags: '', notice: '' });
        toast({ title: "Panel created successfully" });
      }
    });
  };

  const handleDeletePanel = (id: number) => {
    if (confirm("Are you sure you want to delete this panel?")) {
      deletePanel.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getAdminGetPanelsQueryKey() });
          toast({ title: "Panel deleted" });
        }
      });
    }
  };

  const handleCreatePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planPanelId) return;
    createPlan.mutate({
      id: planPanelId,
      data: newPlan
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getAdminGetPanelsQueryKey() });
        setPlanPanelId(null);
        toast({ title: "Plan added successfully" });
      }
    });
  };

  const handleDeletePlan = (panelId: number, planId: number) => {
    deletePlan.mutate({ id: planId }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getAdminGetPanelsQueryKey() });
        toast({ title: "Plan deleted" });
      }
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-black text-white uppercase tracking-wider flex items-center gap-2">
            <Database className="w-6 h-6 text-secondary" /> Manage Panels
          </h1>
          
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <button className="bg-secondary text-secondary-foreground font-bold px-4 py-2 rounded-lg hover:bg-secondary/90 transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add Panel
              </button>
            </DialogTrigger>
            <DialogContent className="bg-card border-secondary/30 text-white sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-secondary">Create New Panel</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreatePanel} className="space-y-4 pt-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-300">Panel Name</label>
                  <input required value={newPanel.name} onChange={e => setNewPanel({...newPanel, name: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg py-2 px-3 focus:border-secondary focus:outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-300">Description</label>
                  <textarea required value={newPanel.description} onChange={e => setNewPanel({...newPanel, description: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg py-2 px-3 focus:border-secondary focus:outline-none" rows={3}></textarea>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-300">Features (comma separated)</label>
                  <input required value={newPanel.features} onChange={e => setNewPanel({...newPanel, features: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg py-2 px-3 focus:border-secondary focus:outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-300">Tags (comma separated)</label>
                  <input required value={newPanel.tags} onChange={e => setNewPanel({...newPanel, tags: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg py-2 px-3 focus:border-secondary focus:outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-300">Notice Banner (optional)</label>
                  <input value={newPanel.notice} onChange={e => setNewPanel({...newPanel, notice: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-lg py-2 px-3 focus:border-secondary focus:outline-none" />
                </div>
                <button type="submit" disabled={createPanel.isPending} className="w-full bg-secondary text-white font-bold py-2 rounded-lg mt-2">
                  Create Panel
                </button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {panels?.map((panel) => (
            <div key={panel.id} className="bg-card/40 border border-white/10 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-white/5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white">{panel.name}</h3>
                  <div className="flex gap-2">
                    <button onClick={() => handleDeletePanel(panel.id)} className="p-1.5 text-destructive hover:bg-destructive/10 rounded">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{panel.description}</p>
                
                <div className="flex gap-2">
                  <Link href={`/admin/panels/${panel.id}/keys`}>
                    <button className="bg-primary/20 text-primary px-3 py-1.5 rounded text-sm font-bold hover:bg-primary/30 transition-colors flex items-center gap-1.5">
                      <Key className="w-4 h-4" /> Manage Keys
                    </button>
                  </Link>
                  <Dialog open={planPanelId === panel.id} onOpenChange={(open) => setPlanPanelId(open ? panel.id : null)}>
                    <DialogTrigger asChild>
                      <button className="bg-secondary/20 text-secondary px-3 py-1.5 rounded text-sm font-bold hover:bg-secondary/30 transition-colors flex items-center gap-1.5">
                        <Layers className="w-4 h-4" /> Add Plan
                      </button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-secondary/30 text-white">
                      <DialogHeader><DialogTitle>Add Plan to {panel.name}</DialogTitle></DialogHeader>
                      <form onSubmit={handleCreatePlan} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-sm font-bold text-gray-300">Duration (Days)</label>
                            <input type="number" required value={newPlan.durationDays} onChange={e => setNewPlan({...newPlan, durationDays: Number(e.target.value)})} className="w-full bg-black/50 border border-white/10 rounded-lg py-2 px-3 focus:border-secondary focus:outline-none" />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-sm font-bold text-gray-300">Price (₹)</label>
                            <input type="number" required value={newPlan.price} onChange={e => setNewPlan({...newPlan, price: Number(e.target.value)})} className="w-full bg-black/50 border border-white/10 rounded-lg py-2 px-3 focus:border-secondary focus:outline-none" />
                          </div>
                        </div>
                        <button type="submit" disabled={createPlan.isPending} className="w-full bg-secondary text-white font-bold py-2 rounded-lg">Add Plan</button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
              
              <div className="bg-black/20 p-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-3">Pricing Plans</h4>
                <div className="space-y-2">
                  {panel.plans?.map(plan => (
                    <div key={plan.id} className="flex justify-between items-center bg-black/40 p-2 px-3 rounded border border-white/5">
                      <span className="text-sm font-bold">{plan.durationDays} Days</span>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-[#00ff66]">₹{plan.price}</span>
                        <button onClick={() => handleDeletePlan(panel.id, plan.id)} className="text-destructive hover:text-red-400"><Trash2 className="w-3 h-3" /></button>
                      </div>
                    </div>
                  ))}
                  {(!panel.plans || panel.plans.length === 0) && (
                    <div className="text-sm text-muted-foreground italic">No plans added yet.</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
