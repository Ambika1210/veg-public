'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import CartPage from '@/features/customerCart/pages/CartPage';
import AddressesPage from '@/features/customerAddresses/pages/AddressesPage';
import OrdersPage from '@/features/customerOrders/pages/OrdersPage';

const TABS = [
  { key: 'cart', label: 'My Cart' },
  { key: 'addresses', label: 'My Addresses' },
  { key: 'orders', label: 'My Orders' },
];

export default function MyAccountPage() {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get('tab') || 'cart';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left Sidebar */}
        <aside className="w-full md:w-60 shrink-0">
          <div className="bg-white rounded-xl border border-slate-200/80 p-3 space-y-1">
            {TABS.map((t) => {
              const isActive = activeTab === t.key;
              return (
                <Link
                  key={t.key}
                  href={`/my-account?tab=${t.key}`}
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#15803D] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
                  }`}
                >
                  {t.label}
                </Link>
              );
            })}
          </div>
        </aside>

        {/* Right Content */}
        <div className="flex-1 bg-white rounded-xl border border-slate-200/80 p-6 min-h-[360px]">
          {activeTab === 'addresses' ? (
            <AddressesPage />
          ) : activeTab === 'orders' ? (
            <OrdersPage />
          ) : (
            <CartPage />
          )}
        </div>
      </div>
    </div>
  );
}
