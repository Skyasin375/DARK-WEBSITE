import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useAdminGetDeposits, useAdminApproveDeposit, useAdminRejectDeposit, getAdminGetDepositsQueryKey } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { DollarSign, Check, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AdminDeposits() {
  const { data: deposits, isLoading } = useAdminGetDeposits();
  const approveDeposit = useAdminApproveDeposit();
  const rejectDeposit = useAdminRejectDeposit();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleApprove = (id: number) => {
    approveDeposit.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getAdminGetDepositsQueryKey() });
        toast({ title: "Deposit Approved", description: "Balance added to user." });
      }
    });
  };

  const handleReject = (id: number) => {
    if (confirm("Are you sure you want to reject this deposit?")) {
      rejectDeposit.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getAdminGetDepositsQueryKey() });
          toast({ title: "Deposit Rejected" });
        }
      });
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-black text-white uppercase tracking-wider flex items-center gap-2 mb-6">
          <DollarSign className="w-6 h-6 text-secondary" /> Deposit Approvals
        </h1>

        <div className="bg-card/40 border border-white/10 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-black/40 border-b border-white/5">
                <tr>
                  <th className="p-4 font-bold text-gray-400">ID</th>
                  <th className="p-4 font-bold text-gray-400">User</th>
                  <th className="p-4 font-bold text-gray-400">Amount</th>
                  <th className="p-4 font-bold text-gray-400">Method</th>
                  <th className="p-4 font-bold text-gray-400">Ref ID</th>
                  <th className="p-4 font-bold text-gray-400">Status</th>
                  <th className="p-4 font-bold text-gray-400">Date</th>
                  <th className="p-4 font-bold text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr><td colSpan={8} className="p-8 text-center text-muted-foreground">Loading...</td></tr>
                ) : deposits?.map((deposit) => (
                  <tr key={deposit.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                    <td className="p-4 font-medium text-gray-500">#{deposit.id}</td>
                    <td className="p-4 font-bold">@{deposit.username}</td>
                    <td className="p-4 font-black text-[#00ff66]">₹{deposit.amount}</td>
                    <td className="p-4 uppercase font-bold text-xs">{deposit.method}</td>
                    <td className="p-4 font-mono text-gray-400">{deposit.referenceId || '-'}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                        deposit.status === 'pending' ? 'bg-[#ffb800]/10 text-[#ffb800]' :
                        deposit.status === 'approved' ? 'bg-[#00ff66]/10 text-[#00ff66]' :
                        'bg-destructive/10 text-destructive'
                      }`}>
                        {deposit.status}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-muted-foreground">{new Date(deposit.createdAt).toLocaleString()}</td>
                    <td className="p-4">
                      {deposit.status === 'pending' && (
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleApprove(deposit.id)}
                            disabled={approveDeposit.isPending}
                            className="p-1.5 bg-[#00ff66]/20 text-[#00ff66] hover:bg-[#00ff66]/30 rounded transition-colors"
                            title="Approve"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleReject(deposit.id)}
                            disabled={rejectDeposit.isPending}
                            className="p-1.5 bg-destructive/20 text-destructive hover:bg-destructive/30 rounded transition-colors"
                            title="Reject"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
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
