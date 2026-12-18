import { useState, useEffect, useCallback } from 'react';
import { getPublicProductsApi, PublicProduct } from '../api/productApi';

export const usePublicProducts = () => {
  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getPublicProductsApi({ limit: 50, search, category });
      if (data?.success) {
        setProducts(data.data || []);
      } else {
        setError(data?.message || 'Failed to load products');
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to connect to Veggies API server';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products,
    loading,
    error,
    search,
    setSearch,
    category,
    setCategory,
  };
};
