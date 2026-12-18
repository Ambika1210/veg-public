'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  AddressPayload,
  createAddressApi,
  CustomerAddress,
  deleteAddressApi,
  getAddressesApi,
  updateAddressApi,
} from '../api/addressApi';

export function useCustomerAddresses() {
  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAddresses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAddressesApi();
      setAddresses(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load addresses');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  const addAddress = async (payload: AddressPayload) => {
    setSubmitting(true);
    setError(null);
    try {
      await createAddressApi(payload);
      await fetchAddresses();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to add address';
      setError(msg);
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const editAddress = async (id: string, payload: Partial<AddressPayload>) => {
    setSubmitting(true);
    setError(null);
    try {
      await updateAddressApi(id, payload);
      await fetchAddresses();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update address';
      setError(msg);
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const removeAddress = async (id: string) => {
    setSubmitting(true);
    setError(null);
    try {
      await deleteAddressApi(id);
      setAddresses((prev) => prev.filter((item) => item.id !== id));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to delete address';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    addresses,
    loading,
    submitting,
    error,
    addAddress,
    editAddress,
    removeAddress,
    refetch: fetchAddresses,
  };
}
