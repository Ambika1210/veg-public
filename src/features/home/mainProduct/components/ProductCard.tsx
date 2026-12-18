'use client';

import React, { useState } from 'react';
import { PublicProduct } from '../api/productApi';
import BuyNowDrawer from '../../../createOrder/components/BuyNowDrawer';
import { useCustomerAuth } from '@/context/CustomerAuthContext';

interface ProductCardProps {
  product: PublicProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isAuthenticated, openAuthModal } = useCustomerAuth();

  const handleBuyNowClick = () => {
    if (!isAuthenticated) {
      openAuthModal(() => setDrawerOpen(true));
      return;
    }
    setDrawerOpen(true);
  };

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };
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

          <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={handleDecrease}
              disabled={!product.is_available || quantity <= 1}
              className="px-2.5 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
            >
              -
            </button>
            <span className="px-2.5 py-1 text-sm font-semibold text-[#0F172A] min-w-[2rem] text-center">
              {quantity}
            </span>
            <button
              type="button"
              onClick={handleIncrease}
              disabled={!product.is_available}
              className="px-2.5 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleBuyNowClick}
          disabled={!product.is_available}
          className="w-full py-2 rounded-lg bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] disabled:opacity-50 transition cursor-pointer"
        >
          Buy Now
        </button>
      </div>

      <BuyNowDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        product={product}
        initialQuantity={quantity}
      />
    </div>
  );
}
