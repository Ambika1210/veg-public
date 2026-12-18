'use client';

import React from 'react';

interface SignUpFormProps {
  name: string;
  setName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  loading: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export default function SignUpForm({
  name,
  setName,
  email,
  setEmail,
  phone,
  setPhone,
  loading,
  onSubmit,
}: SignUpFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-3.5">
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Rahul Kumar"
          className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="rahul@gmail.com"
          className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="9876543210"
          className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl cursor-pointer disabled:opacity-60"
      >
        {loading ? 'Registering...' : 'Create Account'}
      </button>
    </form>
  );
}
