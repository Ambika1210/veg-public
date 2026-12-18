import apiCall, { handleApiError } from '../../../api/callApi';

export interface OrderHistoryItem {
  id: string;
  product_id: string;
  product_name: string;
  quantity: number | string;
  price: number | string;
}

export interface OrderHistory {
  id: string;
  vendor_id: string;
  store_name?: string;
  address_id: string;
  address_line?: string;
  city?: string;
  pincode?: string;
  total_amount: number | string;
  payment_method: string;
  payment_status: string;
  order_status: string;
  delivery_status: string;
  created_at: string;
  items: OrderHistoryItem[];
}

export const getMyOrdersApi = async (): Promise<OrderHistory[]> => {
  try {
    const res = await apiCall({
      endpoint: 'mobile/orders/get-my-orders',
      method: 'GET',
    });
    return res.data?.data ?? [];
  } catch (error) {
    handleApiError(error, 'Failed to fetch order history');
    return [];
  }
};
