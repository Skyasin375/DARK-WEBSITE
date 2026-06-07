import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useAdminGetDeposits, useAdminApproveDeposit, useAdminRejectDeposit, getAdminGetDepositsQueryKey } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { DollarSign, Check, X, ExternalLink, Image } from 'lucide-react';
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
                  <th className="p-4 font-bold text-gray-400 text-xs uppercase">ID</th>
                  <th className="p-4 font-bold text-gray-400 text-xs uppercase">User</th>
                  <th className="p-4 font-bold text-gray-400 text-xs uppercase">Amount</th>
                  <th className="p-4 font-bold text-gray-400 text-xs uppercase">UTR / Txn ID</th>
                  <th className="p-4 font-bold text-gray-400 text-xs uppercase">Screenshot</th>
                  <th className="p-4 font-bold text-gray-400 text-xs uppercase">Status</th>
                  <th className="p-4 font-bold text-gray-400 text-xs uppercase">Date</th>
                  <th className="p-4 font-bold text-gray-400 text-xs uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr><td colSpan={8} className="p-10 text-center text-muted-foreground">Loading deposits...</td></tr>
                ) : !deposits?.length ? (
                  <tr><td colSpan={8} className="p-10 text-center text-muted-foreground">No deposits yet</td></tr>
                ) : deposits.map((deposit) => {
                  const screenshotUrl = (deposit as any).screenshotUrl as string | null | undefined;
                  return (
                    <tr
                      key={deposit.id}
                      className={`border-b border-white/5 last:border-0 transition-colors ${deposit.status === 'pending' ? 'bg-yellow-500/5 hover:bg-yellow-500/8' : 'hover:bg-white/5'}`}
                    >
                      <td className="p-4 font-mono text-gray-500 text-xs">#{deposit.id}</td>
                      <td className="p-4 font-bold text-white">@{deposit.username}</td>
                      <td className="p-4 font-black text-[#00ff66] text-base">₹{deposit.amount}</td>
                      <td className="p-4">
                        <span className="font-mono text-xs text-gray-300 bg-white/5 px-2 py-1 rounded border border-white/10 break-all">
                          {deposit.referenceId || <span className="text-muted-foreground italic">—</span>}
                        </span>
                      </td>
                      <td className="p-4">
                        {screenshotUrl ? (
                          <a
                            href={screenshotUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-primary/10 border border-primary/30 text-primary rounded-lg text-xs font-bold hover:bg-primary/20 transition-colors"
                          >
                            <Image className="w-3.5 h-3.5" />
                            View
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <span className="text-muted-foreground text-xs italic">None</span>
                        )}
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          deposit.status === 'pending'
                            ? 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30'
                            : deposit.status === 'approved'
                            ? 'bg-[#00ff66]/10 text-[#00ff66] border border-[#00ff66]/30'
                            : 'bg-destructive/10 text-destructive border border-destructive/30'
                        }`}>
                          {deposit.status}
                        </span>
                      </td>
                      <td className="p-4 text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(deposit.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}
                      </td>
                      <td className="p-4">
                        {deposit.status === 'pending' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleApprove(deposit.id)}
                              disabled={approveDeposit.isPending}
                              title="Approve"
                              className="flex items-center gap-1 px-2.5 py-1.5 bg-[#00ff66]/15 text-[#00ff66] border border-[#00ff66]/30 hover:bg-[#00ff66]/25 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
                            >
                              <Check className="w-3.5 h-3.5" /> Approve
                            </button>
                            <button
                              onClick={() => handleReject(deposit.id)}
                              disabled={rejectDeposit.isPending}
                              title="Reject"
                              className="flex items-center gap-1 px-2.5 py-1.5 bg-destructive/15 text-destructive border border-destructive/30 hover:bg-destructive/25 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
                            >
                              <X className="w-3.5 h-3.5" /> Reject
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
