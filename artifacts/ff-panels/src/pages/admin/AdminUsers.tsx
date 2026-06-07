import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useAdminGetUsers, useAdminUpdateUser, useAdminAdjustBalance, getAdminGetUsersQueryKey } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { Users as UsersIcon, Shield, Ban, Wallet } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function AdminUsers() {
  const { data: users, isLoading } = useAdminGetUsers();
  const updateUser = useAdminUpdateUser();
  const adjustBalance = useAdminAdjustBalance();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [balanceUserId, setBalanceUserId] = useState<number | null>(null);
  const [balanceAmount, setBalanceAmount] = useState(0);
  const [balanceReason, setBalanceReason] = useState('Manual adjustment');

  const handleUpdateRole = (id: number, newRole: string) => {
    updateUser.mutate({ id, data: { role: newRole } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getAdminGetUsersQueryKey() });
        toast({ title: `User role updated to ${newRole}` });
      }
    });
  };

  const handleBanToggle = (id: number, isBanned: boolean) => {
    updateUser.mutate({ id, data: { isBanned } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getAdminGetUsersQueryKey() });
        toast({ title: `User ${isBanned ? 'banned' : 'unbanned'}` });
      }
    });
  };

  const handleAdjustBalance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!balanceUserId) return;
    
    adjustBalance.mutate({ 
      id: balanceUserId, 
      data: { amount: Number(balanceAmount), reason: balanceReason } 
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getAdminGetUsersQueryKey() });
        setBalanceUserId(null);
        setBalanceAmount(0);
        toast({ title: "Balance adjusted successfully" });
      }
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-black text-white uppercase tracking-wider flex items-center gap-2 mb-6">
          <UsersIcon className="w-6 h-6 text-secondary" /> User Management
        </h1>

        <div className="bg-card/40 border border-white/10 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-black/40 border-b border-white/5">
                <tr>
                  <th className="p-4 font-bold text-gray-400">ID</th>
                  <th className="p-4 font-bold text-gray-400">Username</th>
                  <th className="p-4 font-bold text-gray-400">Email</th>
                  <th className="p-4 font-bold text-gray-400">Role</th>
                  <th className="p-4 font-bold text-gray-400">Balance</th>
                  <th className="p-4 font-bold text-gray-400">Orders</th>
                  <th className="p-4 font-bold text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr><td colSpan={7} className="p-8 text-center text-muted-foreground">Loading...</td></tr>
                ) : users?.map((user) => (
                  <tr key={user.id} className={`border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors ${user.isBanned ? 'opacity-50' : ''}`}>
                    <td className="p-4 font-medium text-gray-500">#{user.id}</td>
                    <td className="p-4 font-bold">
                      <div className="flex items-center gap-2">
                        @{user.username}
                        {user.isBanned && <Ban className="w-3 h-3 text-destructive" />}
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">{user.email}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                        user.role === 'admin' ? 'bg-secondary/10 text-secondary' :
                        user.role === 'reseller' ? 'bg-primary/10 text-primary' :
                        'bg-white/10 text-gray-300'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4 font-black text-[#00ff66]">₹{user.balance}</td>
                    <td className="p-4 font-bold text-primary">{user.totalOrders}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Dialog open={balanceUserId === user.id} onOpenChange={(open) => setBalanceUserId(open ? user.id : null)}>
                          <DialogTrigger asChild>
                            <button className="p-1.5 bg-primary/20 text-primary hover:bg-primary/30 rounded" title="Adjust Balance">
                              <Wallet className="w-4 h-4" />
                            </button>
                          </DialogTrigger>
                          <DialogContent className="bg-card border-secondary/30 text-white">
                            <DialogHeader><DialogTitle>Adjust Balance: @{user.username}</DialogTitle></DialogHeader>
                            <form onSubmit={handleAdjustBalance} className="space-y-4">
                              <div className="space-y-1.5">
                                <label className="text-sm font-bold text-gray-300">Amount (use negative to deduct)</label>
                                <input type="number" required value={balanceAmount} onChange={e => setBalanceAmount(Number(e.target.value))} className="w-full bg-black/50 border border-white/10 rounded-lg py-2 px-3 focus:border-secondary" />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-sm font-bold text-gray-300">Reason</label>
                                <input required value={balanceReason} onChange={e => setBalanceReason(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg py-2 px-3 focus:border-secondary" />
                              </div>
                              <button type="submit" className="w-full bg-secondary text-white font-bold py-2 rounded-lg">Apply Adjustment</button>
                            </form>
                          </DialogContent>
                        </Dialog>

                        {user.role !== 'admin' && (
                          <>
                            {user.role === 'user' ? (
                              <button onClick={() => handleUpdateRole(user.id, 'reseller')} className="p-1.5 bg-secondary/20 text-secondary hover:bg-secondary/30 rounded" title="Make Reseller">
                                <Shield className="w-4 h-4" />
                              </button>
                            ) : (
                              <button onClick={() => handleUpdateRole(user.id, 'user')} className="p-1.5 bg-white/10 text-gray-300 hover:bg-white/20 rounded" title="Remove Reseller">
                                <Shield className="w-4 h-4" />
                              </button>
                            )}
                            
                            <button 
                              onClick={() => handleBanToggle(user.id, !user.isBanned)} 
                              className={`p-1.5 rounded transition-colors ${user.isBanned ? 'bg-[#00ff66]/20 text-[#00ff66] hover:bg-[#00ff66]/30' : 'bg-destructive/20 text-destructive hover:bg-destructive/30'}`}
                              title={user.isBanned ? "Unban" : "Ban"}
                            >
                              <Ban className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
