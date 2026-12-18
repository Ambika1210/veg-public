import apiCall, { handleApiError } from '../../../api/callApi';

export interface CustomerAddress {
  id: string;
  customer_id: string;
  address_line: string;
  phone_number?: string | null;
  city: string;
  pincode?: string | null;
  is_default: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface AddressPayload {
  address_line: string;
  phone_number?: string;
  city?: string;
  pincode?: string;
  is_default?: boolean;
}

export const getAddressesApi = async (): Promise<CustomerAddress[]> => {
  try {
    const res = await apiCall({
      endpoint: 'mobile/addresses/get-all-addresses',
      method: 'GET',
    });
    return res.data?.data ?? [];
  } catch (error) {
    handleApiError(error, 'Failed to fetch addresses');
    return [];
  }
};

export const createAddressApi = async (payload: AddressPayload): Promise<CustomerAddress> => {
  try {
    const res = await apiCall({
      endpoint: 'mobile/addresses/create-address',
      method: 'POST',
      body: payload,
    });
    return res.data?.data;
  } catch (error) {
    handleApiError(error, 'Failed to create address');
    throw error;
  }
};

export const updateAddressApi = async (
  id: string,
  payload: Partial<AddressPayload>
): Promise<CustomerAddress> => {
  try {
    const res = await apiCall({
      endpoint: `mobile/addresses/${id}/update-address`,
      method: 'PATCH',
      body: payload,
    });
    return res.data?.data;
  } catch (error) {
    handleApiError(error, 'Failed to update address');
    throw error;
  }
};

export const deleteAddressApi = async (id: string): Promise<void> => {
  try {
    await apiCall({
      endpoint: `mobile/addresses/${id}/delete-address`,
      method: 'DELETE',
    });
  } catch (error) {
    handleApiError(error, 'Failed to delete address');
    throw error;
  }
};
