'use client';

import React, { useState } from 'react';
import { CustomerAddress } from '../api/addressApi';
import { useCustomerAddresses } from '../hooks/useCustomerAddresses';

const EMPTY_FORM = {
  address_line: '',
  phone_number: '',
  city: 'Delhi',
  pincode: '',
  is_default: false,
};

export default function AddressesPage() {
  const { addresses, loading, submitting, error, addAddress, editAddress, removeAddress } =
    useCustomerAddresses();

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEditClick = (addr: CustomerAddress) => {
    setForm({
      address_line: addr.address_line || '',
      phone_number: addr.phone_number || '',
      city: addr.city || 'Delhi',
      pincode: addr.pincode || '',
      is_default: Boolean(addr.is_default),
    });
    setEditingId(addr.id);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.address_line.trim()) return;

    const payload = {
      address_line: form.address_line.trim(),
      phone_number: form.phone_number.trim() || undefined,
      city: form.city.trim() || 'Delhi',
      pincode: form.pincode.trim() || undefined,
      is_default: form.is_default,
    };

    if (editingId) {
      await editAddress(editingId, payload);
    } else {
      await addAddress(payload);
    }
    resetForm();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">My Addresses</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your saved delivery addresses here.</p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              setShowForm(true);
            }
          }}
          className="px-4 py-2 rounded-lg bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] transition cursor-pointer"
        >
          {showForm ? 'Cancel' : '+ Add New Address'}
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-xs"
        >
          <h2 className="text-base font-bold text-[#0F172A]">
            {editingId ? 'Edit Address' : 'Add New Address'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Address Line *
              </label>
              <input
                type="text"
                required
                value={form.address_line}
                onChange={(e) => setForm({ ...form, address_line: e.target.value })}
                placeholder="House no, street, landmark"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#15803D]/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={form.phone_number}
                onChange={(e) => setForm({ ...form, phone_number: e.target.value })}
                placeholder="9876543210"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#15803D]/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Delhi"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#15803D]/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Pincode</label>
              <input
                type="text"
                value={form.pincode}
                onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                placeholder="110001"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#15803D]/30"
              />
            </div>

            <div className="flex items-center gap-2 pt-5">
              <input
                id="is_default"
                type="checkbox"
                checked={form.is_default}
                onChange={(e) => setForm({ ...form, is_default: e.target.checked })}
                className="h-4 w-4 accent-[#15803D] cursor-pointer"
              />
              <label htmlFor="is_default" className="text-sm text-slate-700 cursor-pointer">
                Set as default delivery address
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-lg bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] disabled:opacity-50 cursor-pointer"
            >
              {submitting ? 'Saving...' : editingId ? 'Update Address' : 'Save Address'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="text-sm text-slate-500 py-6">Loading addresses...</div>
      ) : addresses.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
          No saved addresses yet. Click &quot;+ Add New Address&quot; to add one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`bg-white rounded-xl border p-4 flex flex-col justify-between gap-3 shadow-xs ${
                addr.is_default ? 'border-[#15803D]' : 'border-slate-200'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#0F172A]">{addr.city}</span>
                  {addr.is_default && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#F0FDF4] text-[#15803D]">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-700">{addr.address_line}</p>
                {addr.pincode && <p className="text-xs text-slate-500">Pincode: {addr.pincode}</p>}
                {addr.phone_number && (
                  <p className="text-xs text-slate-500">Phone: {addr.phone_number}</p>
                )}
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-slate-100 text-xs font-semibold">
                {!addr.is_default && (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => editAddress(addr.id, { is_default: true })}
                    className="text-[#15803D] hover:underline cursor-pointer disabled:opacity-50"
                  >
                    Set Default
                  </button>
                )}
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleEditClick(addr)}
                  className="text-slate-700 hover:underline cursor-pointer disabled:opacity-50"
                >
                  Edit
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => removeAddress(addr.id)}
                  className="text-rose-600 hover:underline cursor-pointer disabled:opacity-50 ml-auto"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
