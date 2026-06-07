import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useAdminGetOrders } from '@workspace/api-client-react';
import { ListOrdered } from 'lucide-react';

export default function AdminOrders() {
  const { data: orders, isLoading } = useAdminGetOrders();

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-black text-white uppercase tracking-wider flex items-center gap-2 mb-6">
          <ListOrdered className="w-6 h-6 text-secondary" /> All Orders
        </h1>

        <div className="bg-card/40 border border-white/10 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-black/40 border-b border-white/5">
                <tr>
                  <th className="p-4 font-bold text-gray-400">Order ID</th>
                  <th className="p-4 font-bold text-gray-400">User ID</th>
                  <th className="p-4 font-bold text-gray-400">Panel</th>
                  <th className="p-4 font-bold text-gray-400">Key Value</th>
                  <th className="p-4 font-bold text-gray-400">Amount</th>
                  <th className="p-4 font-bold text-gray-400">Status</th>
                  <th className="p-4 font-bold text-gray-400">Date</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr><td colSpan={7} className="p-8 text-center text-muted-foreground">Loading...</td></tr>
                ) : orders?.map((order) => (
                  <tr key={order.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                    <td className="p-4 font-medium text-gray-500">#{order.id}</td>
                    <td className="p-4 font-bold text-primary">User #{order.userId}</td>
                    <td className="p-4 font-bold">{order.panelName} ({order.durationDays}D)</td>
                    <td className="p-4 font-mono text-xs text-gray-300">{order.keyValue}</td>
                    <td className="p-4 font-black text-[#00ff66]">₹{order.amount}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                        order.status === 'delivered' ? 'bg-[#00ff66]/10 text-[#00ff66]' : 'bg-secondary/10 text-secondary'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
                {orders?.length === 0 && (
                  <tr><td colSpan={7} className="p-8 text-center text-muted-foreground italic">No orders found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
