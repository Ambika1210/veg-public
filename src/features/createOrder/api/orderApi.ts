import apiCall, { handleApiError } from '../../../api/callApi';

export interface CustomerAddress {
  id: string;
  address_line: string;
  city: string;
  pincode?: string;
  phone_number?: string;
  is_default: boolean;
}

export interface CreateOrderPayload {
  vendor_id: string;
  address_id: string;
  product_id: string;
  quantity: number;
  payment_method?: 'COD' | 'ONLINE';
}

export const getCustomerAddressesApi = async (): Promise<CustomerAddress[]> => {
  try {
    const res = await apiCall({
      endpoint: 'mobile/addresses/get-all-addresses',
      method: 'GET',
    });
    return res.data?.data ?? [];
  } catch (error) {
    handleApiError(error, 'Failed to fetch delivery addresses');
    return [];
  }
};

export const createOrderApi = async (payload: CreateOrderPayload) => {
  try {
    const res = await apiCall({
      endpoint: 'mobile/orders/create-order',
      method: 'POST',
      body: payload,
    });
    return res.data;
  } catch (error) {
    handleApiError(error, 'Failed to place order');
  }
};
