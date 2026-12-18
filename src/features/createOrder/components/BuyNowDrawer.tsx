'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { PublicProduct } from '../../home/mainProduct/api/productApi';
import {
  createOrderApi,
  CustomerAddress,
  getCustomerAddressesApi,
} from '../api/orderApi';

interface BuyNowDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  product: PublicProduct;
  initialQuantity: number;
}

export default function BuyNowDrawer({
  isOpen,
  onClose,
  product,
  initialQuantity,
}: BuyNowDrawerProps) {
  const [quantity, setQuantity] = useState(initialQuantity);
  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'ONLINE'>('COD');
  const [loadingAddresses, setLoadingAddresses] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) return;
    setQuantity(initialQuantity);
    setFeedback(null);

    const loadAddresses = async () => {
      setLoadingAddresses(true);
      try {
        const list = await getCustomerAddressesApi();
        setAddresses(list);
        const def = list.find((a) => a.is_default) || list[0];
        if (def) setSelectedAddressId(def.id);
      } catch (err: unknown) {
        setFeedback({
          type: 'error',
          text: err instanceof Error ? err.message : 'Please login first to place an order.',
        });
      } finally {
        setLoadingAddresses(false);
      }
    };

    loadAddresses();
  }, [isOpen, initialQuantity]);

  if (!isOpen) return null;

  const unitPrice = Number(product.price) || 0;
  const totalAmount = unitPrice * quantity;

  const handleConfirmOrder = async () => {
    if (!selectedAddressId) {
      setFeedback({ type: 'error', text: 'Please select a delivery address.' });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      await createOrderApi({
        vendor_id: product.vendor_id,
        address_id: selectedAddressId,
        product_id: product.id,
        quantity,
        payment_method: paymentMethod,
      });
      setFeedback({
        type: 'success',
        text: `Order placed successfully! (${quantity} ${product.unit || 'kg'})`,
      });
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to place order.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="w-full max-w-md bg-white h-full shadow-xl flex flex-col justify-between">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#0F172A]">Checkout</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-500 hover:text-slate-800 text-xl font-bold px-2 cursor-pointer"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {/* Product Summary */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-[#0F172A] text-base">{product.name}</h3>
                <p className="text-xs text-slate-500">
                  ₹{unitPrice} / {product.unit || 'kg'}
                </p>
              </div>
              <div className="flex items-center border border-slate-200 bg-white rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1 || submitting}
                  className="px-2.5 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                >
                  -
                </button>
                <span className="px-2.5 py-1 text-sm font-semibold text-[#0F172A] min-w-[2rem] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  disabled={submitting}
                  className="px-2.5 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <span className="text-sm font-medium text-slate-600">Total Amount</span>
              <span className="text-lg font-bold text-[#15803D]">₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0F172A]">Delivery Address</h4>
              <Link
                href="/my-account?tab=addresses"
                onClick={onClose}
                className="text-xs font-semibold text-[#15803D] hover:underline"
              >
                + Manage Addresses
              </Link>
            </div>

            {loadingAddresses ? (
              <p className="text-xs text-slate-500">Loading addresses...</p>
            ) : addresses.length === 0 ? (
              <div className="p-3 rounded-lg border border-dashed border-slate-300 text-xs text-slate-600">
                No saved address found. Please add an address in{' '}
                <Link
                  href="/my-account?tab=addresses"
                  onClick={onClose}
                  className="text-[#15803D] font-semibold underline"
                >
                  My Addresses
                </Link>
                .
              </div>
            ) : (
              <div className="space-y-2">
                {addresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer transition ${
                      selectedAddressId === addr.id
                        ? 'border-[#15803D] bg-[#F0FDF4]/60'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery_address"
                      value={addr.id}
                      checked={selectedAddressId === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                      className="mt-1 accent-[#15803D]"
                    />
                    <div className="text-xs space-y-0.5">
                      <div className="font-semibold text-[#0F172A] flex items-center gap-2">
                        <span>{addr.city}</span>
                        {addr.is_default && (
                          <span className="px-1.5 py-0.5 rounded bg-[#F0FDF4] text-[#15803D] text-[10px]">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-slate-600">{addr.address_line}</p>
                      {addr.pincode && <p className="text-slate-500">Pincode: {addr.pincode}</p>}
                      {addr.phone_number && (
                        <p className="text-slate-500">Phone: {addr.phone_number}</p>
                      )}
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-[#0F172A]">Payment Method</h4>
            <div className="grid grid-cols-2 gap-2">
              {(['COD', 'ONLINE'] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`py-2.5 px-3 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                    paymentMethod === method
                      ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {method === 'COD' ? 'Cash on Delivery (COD)' : 'Online Payment'}
                </button>
              ))}
            </div>
          </div>

          {feedback && (
            <div
              className={`p-3 rounded-lg text-xs font-medium ${
                feedback.type === 'success'
                  ? 'bg-[#F0FDF4] text-[#15803D] border border-[#15803D]/30'
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}
            >
              {feedback.text}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-slate-200 bg-white">
          <button
            type="button"
            onClick={handleConfirmOrder}
            disabled={submitting || loadingAddresses || !selectedAddressId}
            className="w-full py-2.5 rounded-lg bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] disabled:opacity-50 transition cursor-pointer"
          >
            {submitting ? 'Placing Order...' : `Confirm Order • ₹${totalAmount.toFixed(2)}`}
          </button>
        </div>
      </div>
    </div>
  );
}
