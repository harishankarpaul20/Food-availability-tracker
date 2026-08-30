import React, { useState } from 'react';
import { useOrder } from '../../context/OrderContext';
import { useSettings } from '../../context/SettingsContext';
import { Order, OrderStatus } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { OrderDetailModal } from '../../components/orders/OrderDetailModal';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { triggerPrintOrderReceipt } from '../../utils/printReceipt';
import {
  Search,
  Printer,
  Eye,
  DoorOpen,
  Filter,
  CheckCircle,
} from 'lucide-react';

export const AdminOrdersPage: React.FC = () => {
  const { orders, updateOrderStatus } = useOrder();
  const { settings } = useSettings();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'ALL' && o.orderStatus !== statusFilter) return false;
    if (
      search.trim() &&
      !o.id.toLowerCase().includes(search.toLowerCase()) &&
      !o.guestName.toLowerCase().includes(search.toLowerCase()) &&
      !o.roomNumber.includes(search)
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Hotel Room Dining Ledger
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Master database of all {orders.length} room service orders and transactions.
          </p>
        </div>
      </div>

      {/* FILTER CONTROLS */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID, Guest name, Room number..."
            className="w-full pl-10 pr-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full md:w-56 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold"
        >
          <option value="ALL">All Statuses ({orders.length})</option>
          <option value="SUBMITTED">SUBMITTED (New)</option>
          <option value="ACCEPTED">ACCEPTED</option>
          <option value="PREPARING">PREPARING (Cooking)</option>
          <option value="READY">READY (For Runner)</option>
          <option value="OUT_FOR_DELIVERY">OUT FOR DELIVERY</option>
          <option value="DELIVERED">DELIVERED</option>
          <option value="CANCELLED">CANCELLED</option>
          <option value="REJECTED">REJECTED</option>
        </select>
      </div>

      {/* ORDERS TABLE */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm overflow-hidden space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Order ID & Date</th>
                <th className="py-3 px-4">Guest & Room</th>
                <th className="py-3 px-4">Items Summary</th>
                <th className="py-3 px-4">Grand Total</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4">
                    <p className="font-mono font-bold text-brand-600 dark:text-brand-400">
                      {order.id}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {formatDateTime(order.createdAt)}
                    </p>
                  </td>

                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900 dark:text-white">
                      {order.guestName}
                    </p>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <DoorOpen className="w-3 h-3 text-brand-600" />
                      Room {order.roomNumber} (Fl {order.floor})
                    </span>
                  </td>

                  <td className="py-3 px-4 max-w-xs truncate text-slate-700 dark:text-slate-300 font-medium">
                    {order.items.map((it) => `${it.foodName} (${it.quantity}x)`).join(', ')}
                  </td>

                  <td className="py-3 px-4 font-black text-slate-900 dark:text-white">
                    {formatCurrency(order.total, settings.currencySymbol)}
                  </td>

                  <td className="py-3 px-4">
                    <StatusBadge status={order.orderStatus} size="sm" />
                  </td>

                  <td className="py-3 px-4">
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      {order.paymentMethod.replace(/_/g, ' ')}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => triggerPrintOrderReceipt(order, settings)}
                        className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg"
                        title="Print 80mm Thermal Receipt"
                      >
                        <Printer className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-1.5 text-brand-600 hover:bg-brand-50 rounded-lg"
                        title="View Complete Order"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <OrderDetailModal
        order={selectedOrder}
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </div>
  );
};
