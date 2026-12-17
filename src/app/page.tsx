'use client';

import React, { useState, useEffect, useCallback } from 'react';
import apiCall from '../api/callApi';

interface Product {
  id: string;
  vendor_id: string;
  store_name?: string;
  name: string;
  category: string;
  image?: string | null;
  price: string | number;
  stock_quantity: string | number;
  unit: string;
  is_available: boolean;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7173/v1';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      params.append('limit', '50');
      if (search.trim()) params.append('search', search.trim());
      if (category) params.append('category', category);

      const res = await apiCall({
        endpoint: `products/get-all-public-products?${params.toString()}`,
        method: 'GET',
      });
      const data = res.data;

      if (data?.success) {
        setProducts(data.data || []);
      } else {
        setError(data?.message || 'Failed to load products');
      }
    } catch {
      setError('Unable to connect to Veggies API server');
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#15803D] flex items-center justify-center text-white font-bold text-lg">
              V
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight block leading-none">Veggies</span>
              <span className="text-[11px] text-[#15803D] font-semibold uppercase tracking-wider">
                Fresh Marketplace
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-1 max-w-md">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search fresh vegetables, fruits..."
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D]"
            />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0F172A]">All Store Products</h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Fresh produce listed directly by verified stores.
            </p>
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 focus:border-[#15803D] cursor-pointer self-start sm:self-auto"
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

        {error && (
          <div className="bg-rose-50 text-rose-700 border border-rose-200 px-4 py-3 rounded-xl text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 animate-pulse space-y-3">
                <div className="h-36 bg-slate-200 rounded-lg" />
                <div className="h-4 w-2/3 bg-slate-200 rounded" />
                <div className="h-4 w-1/3 bg-slate-200 rounded" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
            No products available right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col hover:shadow-md transition"
              >
                <div className="h-40 bg-[#F0FDF4] flex items-center justify-center overflow-hidden">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl font-bold text-[#15803D]/40">
                      {p.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                        {p.category || 'VEGETABLES'}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                          p.is_available ? 'bg-[#F0FDF4] text-[#15803D]' : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {p.is_available ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                    <h3 className="font-bold text-[#0F172A] text-base">{p.name}</h3>
                    {p.store_name && (
                      <p className="text-xs text-slate-500 mt-0.5">Store: {p.store_name}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-lg font-bold text-[#15803D]">
                      ₹{p.price}{' '}
                      <span className="text-xs font-normal text-slate-500">/ {p.unit || 'kg'}</span>
                    </span>
                    <span className="text-xs text-slate-500">
                      Stock: {p.stock_quantity} {p.unit || 'kg'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
