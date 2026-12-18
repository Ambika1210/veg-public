'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <span>© 2026 Veggies Marketplace. All rights reserved.</span>
        <span>Fresh produce directly from local stores.</span>
      </div>
    </footer>
  );
}
