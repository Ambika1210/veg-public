import axios, { AxiosRequestConfig, Method } from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7173/v1';

interface ApiCallOptions {
  endpoint: string;
  method?: Method;
  body?: unknown;
  headers?: Record<string, string>;
  timeout?: number;
}

export default async function apiCall({
  endpoint,
  method = 'GET',
  body = null,
  headers = {},
  timeout = 10000,
}: ApiCallOptions) {
  try {
    let token: string | null = null;
    if (typeof window !== 'undefined') {
      const rawToken = localStorage.getItem('token');
      if (rawToken) {
        try {
          token = JSON.parse(rawToken);
        } catch {
          token = rawToken;
        }
      }
    }

    const defaultHeaders: Record<string, string> = {};
    if (!(body instanceof FormData)) {
      defaultHeaders['Content-Type'] = 'application/json';
    }
    if (token) {
      defaultHeaders.Authorization = `Bearer ${token}`;
    }

    const finalHeaders = { ...defaultHeaders, ...headers };
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;

    const config: AxiosRequestConfig = {
      url: `${BASE_URL}/${cleanEndpoint}`,
      method: method.toUpperCase() as Method,
      data: body,
      headers: finalHeaders,
      timeout,
      withCredentials: true,
    };

    return await axios(config);
  } catch (error: unknown) {
    const err = error as { response?: { status?: number } };
    if (err?.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('customer');
      window.dispatchEvent(new Event('auth:unauthorized'));
    }
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('API call failed');
  }
}

export const handleApiError = (error: unknown, defaultMessage = 'Something went wrong') => {
  const err = error as { response?: { data?: { message?: string } }; message?: string };
  const message = err?.response?.data?.message || err?.message || defaultMessage;
  throw new Error(message);
};
