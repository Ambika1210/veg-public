'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import CustomerAuthModal from '@/features/customerRegistration/components/CustomerAuthModal';
import ProfileDropdown from './ProfileDropdown';

export default function Header() {
  const [authOpen, setAuthOpen] = useState(false);
  const [customer, setCustomer] = useState<{ name?: string; email: string } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('customer');
      if (raw) setCustomer(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('customer');
    setCustomer(null);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#15803D] flex items-center justify-center text-white font-bold text-lg">
              V
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight block leading-none text-[#0F172A]">
                Veggies
              </span>
              <span className="text-[11px] text-[#15803D] font-semibold uppercase tracking-wider">
                Fresh Marketplace
              </span>
            </div>
          </Link>

          <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
            <Link href="/" className="hover:text-[#15803D] transition">
              Home
            </Link>

            {customer ? (
              <ProfileDropdown customer={customer} onLogout={handleLogout} />
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl cursor-pointer transition"
              >
                Login
              </button>
            )}
          </nav>
        </div>
      </header>

      <CustomerAuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={(c) => setCustomer(c)}
      />
    </>
  );
}
