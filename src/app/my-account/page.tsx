import React, { Suspense } from 'react';
import MyAccountPage from '@/features/myAccount/MyAccountPage';

export default function MyAccount() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto p-8 text-sm text-slate-500">Loading...</div>}>
      <MyAccountPage />
    </Suspense>
  );
}
