'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

interface ProfileDropdownProps {
  customer: { name?: string; email: string };
  onLogout: () => void;
}

export default function ProfileDropdown({ customer, onLogout }: ProfileDropdownProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-slate-100 transition cursor-pointer"
      >
        <div className="w-8 h-8 rounded-lg bg-[#F0FDF4] text-[#15803D] border border-emerald-200 flex items-center justify-center">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <span className="hidden sm:inline text-xs font-semibold text-[#0F172A]">
          {customer.name || customer.email}
        </span>
      </button>

      {menuOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-40">
          <Link
            href="/my-account?tab=cart"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            My Cart
          </Link>
          <Link
            href="/my-account?tab=addresses"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            My Addresses
          </Link>
          <Link
            href="/my-account?tab=orders"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            My Orders
          </Link>
          <div className="my-1 border-t border-slate-100" />
          <button
            onClick={() => {
              setMenuOpen(false);
              onLogout();
            }}
            className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
