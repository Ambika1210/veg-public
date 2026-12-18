import apiCall, { handleApiError } from '../../../api/callApi';

export const registerCustomerApi = async (payload: {
  name?: string;
  email: string;
  phone?: string;
}) => {
  try {
    const res = await apiCall({
      endpoint: 'mobile/customers/create-customer',
      method: 'POST',
      body: payload,
    });
    return res.data;
  } catch (error) {
    console.error('registerCustomerApi error:', error);
    handleApiError(error, 'Registration failed');
  }
};

export const sendOtpApi = async (email: string) => {
  try {
    const res = await apiCall({
      endpoint: 'mobile/customers/send-otp',
      method: 'POST',
      body: { email },
    });
    return res.data;
  } catch (error) {
    console.error('sendOtpApi error:', error);
    handleApiError(error, 'Failed to send OTP');
  }
};

export const verifyOtpApi = async (email: string, otp: string) => {
  try {
    const res = await apiCall({
      endpoint: 'mobile/customers/verify-otp',
      method: 'POST',
      body: { email, otp },
    });
    return res.data;
  } catch (error) {
    console.error('verifyOtpApi error:', error);
    handleApiError(error, 'Invalid OTP');
  }
};
