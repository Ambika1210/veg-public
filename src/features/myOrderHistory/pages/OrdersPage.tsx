'use client';

import React, { useEffect, useState } from 'react';
import { getMyOrdersApi, OrderHistory } from '../api/orderHistoryApi';

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadOrders = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getMyOrdersApi();
        setOrders(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Unable to load orders');
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A]">My Order History</h1>
        <p className="text-sm text-slate-500 mt-1">Track your past and current orders.</p>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-sm text-slate-500 py-6">Loading your orders...</div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
          You have not placed any orders yet.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs text-slate-500">
                    Order ID: <span className="font-mono text-slate-700">{order.id.slice(0, 8)}</span>
                  </p>
                  {order.store_name && (
                    <p className="text-sm font-bold text-[#0F172A]">{order.store_name}</p>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                    {order.payment_method}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#F0FDF4] text-[#15803D]">
                    {order.order_status}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="text-slate-700">
                      {item.product_name} × {item.quantity}
                    </span>
                    <span className="font-semibold text-[#0F172A]">
                      ₹{(Number(item.price) * Number(item.quantity)).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
                <span>
                  Deliver to: {order.address_line}
                  {order.city ? `, ${order.city}` : ''}
                  {order.pincode ? ` - ${order.pincode}` : ''}
                </span>
                <span className="text-base font-bold text-[#15803D]">
                  Total: ₹{Number(order.total_amount).toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
