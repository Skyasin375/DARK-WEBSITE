import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useAdminGetOrders, useAdminGetUsers, useAdminGetPanels } from '@workspace/api-client-react';
import { ListOrdered, Plus, X, Send, Key, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';

const BASE = import.meta.env.BASE_URL?.replace(/\/$/, '') ?? '';

function ManualKeyModal({ onClose }: { onClose: () => void }) {
  const { data: users } = useAdminGetUsers();
  const { data: panels } = useAdminGetPanels();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [userId, setUserId] = useState('');
  const [panelId, setPanelId] = useState('');
  const [keyValue, setKeyValue] = useState('');
  const [durationDays, setDurationDays] = useState('30');
  const [userSearch, setUserSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const filteredUsers = users?.filter(u =>
    u.username.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  ).slice(0, 6);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !panelId || !keyValue) {
      toast({ title: 'Missing fields', description: 'Fill all required fields.', variant: 'destructive' });
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem('ff_token');
      const res = await fetch(`${BASE}/api/admin/orders/manual`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ userId: Number(userId), panelId: Number(panelId), keyValue, durationDays: Number(durationDays) }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed');
      }
      queryClient.invalidateQueries({ queryKey: ['adminGetOrders'] });
      toast({ title: '✅ Key Assigned!', description: `Key manually assigned to user #${userId}` });
      onClose();
    } catch (err: any) {
      toast({ title: 'Error', description: err.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full bg-black/40 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/30 transition-all";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-card border border-secondary/25 rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.07]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-secondary/10 border border-secondary/25 rounded-xl flex items-center justify-center">
              <Key className="w-4 h-4 text-secondary" />
            </div>
            <h2 className="font-black text-white text-base">Assign Key Manually</h2>
          </div>
          <button onClick={onClose} className="p-1.5 text-muted-foreground hover:text-white rounded-lg hover:bg-white/5 transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* User search */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Search & Select User *</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Type username or email..."
                value={userSearch}
                onChange={e => setUserSearch(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/30 transition-all"
              />
            </div>
            {userSearch && filteredUsers && filteredUsers.length > 0 && (
              <div className="bg-black/60 border border-white/10 rounded-xl overflow-hidden max-h-36 overflow-y-auto">
                {filteredUsers.map(u => (
                  <button
                    type="button"
                    key={u.id}
                    onClick={() => { setUserId(String(u.id)); setUserSearch(`@${u.username} (${u.email})`); }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-left hover:bg-secondary/10 transition-colors border-b border-white/[0.05] last:border-0 ${userId === String(u.id) ? 'bg-secondary/10' : ''}`}
                  >
                    <div className="w-6 h-6 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary text-xs font-black">
                      {u.username[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">@{u.username}</p>
                      <p className="text-[10px] text-muted-foreground">{u.email}</p>
                    </div>
                    <span className="ml-auto text-[9px] font-bold text-secondary">#{u.id}</span>
                  </button>
                ))}
              </div>
            )}
            {userId && (
              <p className="text-[10px] text-secondary font-bold">✓ User ID #{userId} selected</p>
            )}
          </div>

          {/* Panel select */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Select Panel *</label>
            <select
              value={panelId}
              onChange={e => setPanelId(e.target.value)}
              required
              className={inputCls}
              style={{ appearance: 'none' }}
            >
              <option value="">-- Choose panel --</option>
              {panels?.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          {/* Key value */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Key Value *</label>
            <input
              type="text"
              placeholder="e.g. FFPANEL-XXXX-YYYY-ZZZZ"
              value={keyValue}
              onChange={e => setKeyValue(e.target.value)}
              required
              className={inputCls}
            />
          </div>

          {/* Duration */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Duration (Days)</label>
            <input
              type="number"
              min="1"
              value={durationDays}
              onChange={e => setDurationDays(e.target.value)}
              className={inputCls}
            />
          </div>

          <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-xl px-3 py-2.5 text-[10px] text-yellow-400 font-medium">
            ⚠️ This assigns the key to the user for ₹0 (free/manual override). Use only for special cases.
          </div>

          <div className="flex gap-2.5">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-white/10 text-sm font-bold text-muted-foreground hover:bg-white/5 transition-all">
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !userId || !panelId || !keyValue}
              className="flex-1 py-3 rounded-xl bg-secondary text-white font-black text-sm flex items-center justify-center gap-2 hover:bg-secondary/90 transition-all shadow-[0_0_16px_rgba(188,19,254,0.3)] disabled:opacity-50"
            >
              {loading ? 'Assigning...' : <><Send className="w-4 h-4" /> Assign Key</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminOrders() {
  const { data: orders, isLoading } = useAdminGetOrders();
  const [showModal, setShowModal] = useState(false);

  return (
    <AdminLayout>
      {showModal && <ManualKeyModal onClose={() => setShowModal(false)} />}

      <div className="space-y-5 max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
            <ListOrdered className="w-5 h-5 text-secondary" /> All Orders
          </h1>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-secondary text-white font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-secondary/90 transition-all shadow-[0_0_12px_rgba(188,19,254,0.25)]"
          >
            <Plus className="w-3.5 h-3.5" /> Manual Key Assign
          </button>
        </div>

        <div className="bg-card/40 border border-white/[0.07] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-white/[0.05] bg-black/20 flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Order History</span>
            <span className="text-xs font-bold text-muted-foreground">{orders?.length ?? 0} total</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[700px]">
              <thead className="border-b border-white/[0.05]">
                <tr className="text-muted-foreground">
                  <th className="p-3 font-bold uppercase tracking-wider">ID</th>
                  <th className="p-3 font-bold uppercase tracking-wider">User</th>
                  <th className="p-3 font-bold uppercase tracking-wider">Panel</th>
                  <th className="p-3 font-bold uppercase tracking-wider">Key</th>
                  <th className="p-3 font-bold uppercase tracking-wider">Amount</th>
                  <th className="p-3 font-bold uppercase tracking-wider">Status</th>
                  <th className="p-3 font-bold uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="border-b border-white/[0.04] animate-pulse">
                      {Array.from({ length: 7 }).map((__, j) => (
                        <td key={j} className="p-3"><div className="h-3 bg-white/10 rounded" /></td>
                      ))}
                    </tr>
                  ))
                ) : orders?.map(order => (
                  <tr key={order.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors">
                    <td className="p-3 font-medium text-muted-foreground">#{order.id}</td>
                    <td className="p-3 font-bold text-primary">#{order.userId}</td>
                    <td className="p-3 font-bold text-white">{order.panelName} <span className="text-muted-foreground font-normal">({order.durationDays}d)</span></td>
                    <td className="p-3 font-mono text-[10px] text-gray-300 max-w-[140px] truncate">{order.keyValue}</td>
                    <td className="p-3 font-black text-[#00ff66]">₹{order.amount}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        order.status === 'delivered' || order.status === 'completed'
                          ? 'bg-[#00ff66]/10 text-[#00ff66] border border-[#00ff66]/20'
                          : 'bg-secondary/10 text-secondary border border-secondary/20'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-3 text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
                {!isLoading && orders?.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-10 text-center text-muted-foreground text-sm">No orders found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
