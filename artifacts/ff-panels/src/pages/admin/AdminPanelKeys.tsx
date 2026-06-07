import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useAdminGetKeys, useAdminAddKeys, getAdminGetKeysQueryKey } from '@workspace/api-client-react';
import { useParams, Link } from 'wouter';
import { useQueryClient } from '@tanstack/react-query';
import { ChevronLeft, Key, Plus, CheckCircle2, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AdminPanelKeys() {
  const { id } = useParams();
  const panelId = Number(id);
  const { data: keys, isLoading } = useAdminGetKeys(panelId);
  const addKeys = useAdminAddKeys();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [keysInput, setKeysInput] = useState('');
  const [durationDays, setDurationDays] = useState(30);

  const handleAddKeys = (e: React.FormEvent) => {
    e.preventDefault();
    const keysArray = keysInput.split('\n').map(k => k.trim()).filter(k => k.length > 0);
    
    if (keysArray.length === 0) return;

    addKeys.mutate({
      id: panelId,
      data: { keys: keysArray, durationDays }
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getAdminGetKeysQueryKey(panelId) });
        setKeysInput('');
        toast({ title: `Successfully added ${keysArray.length} keys` });
      }
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link href="/admin/panels">
            <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
          </Link>
          <h1 className="text-2xl font-black text-white uppercase tracking-wider flex items-center gap-2">
            <Key className="w-6 h-6 text-secondary" /> Manage Keys
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-card/40 border border-secondary/20 rounded-xl p-5 sticky top-6">
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-secondary" /> Add Bulk Keys
              </h2>
              <form onSubmit={handleAddKeys} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-300">Duration Limit (Days)</label>
                  <input type="number" required value={durationDays} onChange={e => setDurationDays(Number(e.target.value))} className="w-full bg-black/50 border border-white/10 rounded-lg py-2 px-3 focus:border-secondary focus:outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-300">Keys (One per line)</label>
                  <textarea 
                    required 
                    value={keysInput} 
                    onChange={e => setKeysInput(e.target.value)} 
                    className="w-full bg-black/50 border border-white/10 rounded-lg py-2 px-3 focus:border-secondary focus:outline-none font-mono text-sm" 
                    rows={10}
                    placeholder="KEY-12345&#10;KEY-67890"
                  ></textarea>
                </div>
                <button type="submit" disabled={addKeys.isPending} className="w-full bg-secondary text-white font-bold py-2.5 rounded-lg hover:bg-secondary/90 transition-colors">
                  {addKeys.isPending ? 'Adding...' : 'Add Keys'}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-card/40 border border-white/10 rounded-xl overflow-hidden">
              <div className="p-4 border-b border-white/5 flex justify-between items-center bg-black/40">
                <h3 className="font-bold">Key Inventory</h3>
                <div className="text-sm font-bold text-muted-foreground">Total: {keys?.length || 0}</div>
              </div>
              <div className="p-0">
                <table className="w-full text-left text-sm">
                  <thead className="bg-black/40 border-b border-white/5">
                    <tr>
                      <th className="p-4 font-bold text-gray-400">Key Value</th>
                      <th className="p-4 font-bold text-gray-400">Duration</th>
                      <th className="p-4 font-bold text-gray-400">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {keys?.map((key) => (
                      <tr key={key.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                        <td className="p-4 font-mono text-primary">{key.keyValue}</td>
                        <td className="p-4 font-medium">{key.durationDays} Days</td>
                        <td className="p-4">
                          {key.isUsed ? (
                            <span className="flex items-center gap-1.5 text-xs font-bold text-destructive bg-destructive/10 px-2 py-1 rounded w-fit uppercase">
                              <XCircle className="w-3.5 h-3.5" /> Used
                            </span>
                          ) : (
                            <span className="flex items-center gap-1.5 text-xs font-bold text-[#00ff66] bg-[#00ff66]/10 px-2 py-1 rounded w-fit uppercase">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Unused
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                    {keys?.length === 0 && (
                      <tr>
                        <td colSpan={3} className="p-8 text-center text-muted-foreground italic">No keys available. Add some keys first.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
