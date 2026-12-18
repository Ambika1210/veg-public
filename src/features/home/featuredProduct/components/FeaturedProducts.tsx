'use client';

import React from 'react';
import { DUMMY_FEATURED } from '../constant/featuredData';

export default function FeaturedProducts() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
      <div>
        <h2 className="text-lg font-bold text-[#0F172A]">Featured Products</h2>
        <p className="text-xs text-slate-500">Top picks from our partner stores.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {DUMMY_FEATURED.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-slate-200/80 p-4 flex flex-col justify-between space-y-2"
          >
            <div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#F0FDF4] text-[#15803D]">
                {item.tag}
              </span>
              <h3 className="font-bold text-sm text-[#0F172A] mt-2">{item.name}</h3>
            </div>
            <p className="text-sm font-bold text-[#15803D]">
              ₹{item.price} <span className="text-xs font-normal text-slate-500">/ {item.unit}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
