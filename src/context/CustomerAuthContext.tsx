'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import CustomerAuthModal from '@/features/customerRegistration/components/CustomerAuthModal';

export interface AuthCustomer {
  id?: string;
  name?: string;
  email: string;
}

interface CustomerAuthContextValue {
  customer: AuthCustomer | null;
  isAuthenticated: boolean;
  authReady: boolean;
  openAuthModal: (onSuccess?: () => void) => void;
  closeAuthModal: () => void;
  logout: () => void;
}

const CustomerAuthContext = createContext<CustomerAuthContextValue | null>(null);

export function CustomerAuthProvider({ children }: { children: React.ReactNode }) {
  const [customer, setCustomer] = useState<AuthCustomer | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const onSuccessRef = useRef<(() => void) | null>(null);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      const rawCustomer = localStorage.getItem('customer');
      if (token && rawCustomer) {
        setCustomer(JSON.parse(rawCustomer));
      } else {
        setCustomer(null);
      }
    } catch {
      setCustomer(null);
    } finally {
      setAuthReady(true);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('customer');
    setCustomer(null);
    if (pathname?.startsWith('/my-account')) {
      router.push('/');
    }
  }, [pathname, router]);

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
      setAuthOpen(true);
    };
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, [logout]);

  const openAuthModal = useCallback((onSuccess?: () => void) => {
    onSuccessRef.current = onSuccess || null;
    setAuthOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    onSuccessRef.current = null;
    setAuthOpen(false);
  }, []);

  const handleAuthSuccess = (loggedInCustomer: AuthCustomer) => {
    setCustomer(loggedInCustomer);
    setAuthOpen(false);
    if (onSuccessRef.current) {
      const cb = onSuccessRef.current;
      onSuccessRef.current = null;
      cb();
    }
  };

  return (
    <CustomerAuthContext.Provider
      value={{
        customer,
        isAuthenticated: Boolean(customer),
        authReady,
        openAuthModal,
        closeAuthModal,
        logout,
      }}
    >
      {children}
      <CustomerAuthModal
        isOpen={authOpen}
        onClose={closeAuthModal}
        onSuccess={handleAuthSuccess}
      />
    </CustomerAuthContext.Provider>
  );
}

export function useCustomerAuth() {
  const ctx = useContext(CustomerAuthContext);
  if (!ctx) {
    throw new Error('useCustomerAuth must be used within a CustomerAuthProvider');
  }
  return ctx;
}
