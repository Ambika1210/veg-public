'use client';

import React from 'react';

interface SignInFormProps {
  email: string;
  setEmail: (v: string) => void;
  otp: string;
  setOtp: (v: string) => void;
  otpSent: boolean;
  loading: boolean;
  onSendOtp: (e: React.FormEvent) => void;
  onVerifyOtp: (e: React.FormEvent) => void;
}

export default function SignInForm({
  email,
  setEmail,
  otp,
  setOtp,
  otpSent,
  loading,
  onSendOtp,
  onVerifyOtp,
}: SignInFormProps) {
  if (!otpSent) {
    return (
      <form onSubmit={onSendOtp} className="space-y-3.5">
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
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl cursor-pointer disabled:opacity-60"
        >
          {loading ? 'Sending OTP...' : 'Send OTP'}
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={onVerifyOtp} className="space-y-3.5">
      <p className="text-xs text-slate-500">OTP sent to {email}</p>
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Enter 6-digit OTP *</label>
        <input
          type="text"
          required
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="123456"
          className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl cursor-pointer disabled:opacity-60"
      >
        {loading ? 'Verifying...' : 'Verify & Login'}
      </button>
    </form>
  );
}
