import React from 'react';
import { PublicProduct } from '../api/productApi';

interface ProductCardProps {
  product: PublicProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col hover:shadow-md transition">
      <div className="h-40 bg-[#F0FDF4] flex items-center justify-center overflow-hidden">
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-3xl font-bold text-[#15803D]/40">
            {product.name.charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
              {product.category || 'VEGETABLES'}
            </span>
            <span
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                product.is_available ? 'bg-[#F0FDF4] text-[#15803D]' : 'bg-rose-50 text-rose-700'
              }`}
            >
              {product.is_available ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          <h3 className="font-bold text-[#0F172A] text-base">{product.name}</h3>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="text-lg font-bold text-[#15803D]">
            ₹{product.price}{' '}
            <span className="text-xs font-normal text-slate-500">/ {product.unit || 'kg'}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
