'use client';

import React from 'react';
import { useCustomerAuth } from '../hooks/useCustomerAuth';
import SignUpForm from './SignUpForm';
import SignInForm from './SignInForm';

interface CustomerAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (customer: { name?: string; email: string }) => void;
}

export default function CustomerAuthModal({ isOpen, onClose, onSuccess }: CustomerAuthModalProps) {
  const {
    mode,
    setMode,
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    otp,
    setOtp,
    otpSent,
    setOtpSent,
    loading,
    error,
    setError,
    handleRegister,
    handleSendOtp,
    handleVerifyOtp,
  } = useCustomerAuth({ onSuccess, onClose });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0F172A]">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 text-sm font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4">
          {error && (
            <div className="bg-rose-50 text-rose-700 border border-rose-200 px-3.5 py-2.5 rounded-xl text-xs">
              {error}
            </div>
          )}

          {mode === 'register' ? (
            <SignUpForm
              name={name}
              setName={setName}
              email={email}
              setEmail={setEmail}
              phone={phone}
              setPhone={setPhone}
              loading={loading}
              onSubmit={handleRegister}
            />
          ) : (
            <SignInForm
              email={email}
              setEmail={setEmail}
              otp={otp}
              setOtp={setOtp}
              otpSent={otpSent}
              loading={loading}
              onSendOtp={handleSendOtp}
              onVerifyOtp={handleVerifyOtp}
            />
          )}

          <div className="text-center pt-1 text-xs text-slate-500">
            {mode === 'login' ? (
              <>
                New customer?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError('');
                  }}
                  className="text-[#15803D] font-semibold hover:underline cursor-pointer"
                >
                  Click here to register
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                    setOtpSent(false);
                  }}
                  className="text-[#15803D] font-semibold hover:underline cursor-pointer"
                >
                  Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
