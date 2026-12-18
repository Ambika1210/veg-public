import apiCall, { handleApiError } from '../../../../api/callApi';

export interface PublicProduct {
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

export const getPublicProductsApi = async ({
  limit = 50,
  search = '',
  category = '',
}: {
  limit?: number;
  search?: string;
  category?: string;
}) => {
  try {
    const params = new URLSearchParams();
    params.append('limit', String(limit));
    if (search.trim()) params.append('search', search.trim());
    if (category) params.append('category', category);

    const res = await apiCall({
      endpoint: `products/get-all-public-products?${params.toString()}`,
      method: 'GET',
    });
    return res.data;
  } catch (error) {
    handleApiError(error, 'Unable to connect to Veggies API server');
  }
};
