'use client';

import React from 'react';
import { usePublicProducts } from '../hooks/usePublicProducts';
import ProductGrid from '../components/ProductGrid';

export default function MainProductPage() {
  const { products, loading, error, search, setSearch, category, setCategory } = usePublicProducts();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">All Store Products</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Fresh produce listed directly by verified stores.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search vegetables, fruits..."
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D] cursor-pointer"
          >
            <option value="">All Categories</option>
            <option value="VEGETABLES">VEGETABLES</option>
            <option value="FRUITS">FRUITS</option>
            <option value="LEAFY">LEAFY</option>
            <option value="EXOTIC">EXOTIC</option>
            <option value="DAIRY">DAIRY</option>
            <option value="OTHER">OTHER</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 text-rose-700 border border-rose-200 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      <ProductGrid products={products} loading={loading} />
    </section>
  );
}
