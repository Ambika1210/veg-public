import { useState } from 'react';
import { registerCustomerApi, sendOtpApi, verifyOtpApi } from '../api/customerAuthApi';

export const useCustomerAuth = ({
  onSuccess,
  onClose,
}: {
  onSuccess: (customer: { name?: string; email: string }) => void;
  onClose: () => void;
}) => {
  const [mode, setMode] = useState<'register' | 'login'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const saveSession = (customer: { name?: string; email: string }, token: string) => {
    localStorage.setItem('token', JSON.stringify(token));
    localStorage.setItem('customer', JSON.stringify(customer));
    onSuccess(customer);
    onClose();
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await registerCustomerApi({
        name: name.trim() || undefined,
        email: email.trim(),
        phone: phone.trim() || undefined,
      });
      if (data?.success && data?.data?.token) {
        saveSession(data.data.customer, data.data.token);
      } else {
        setError(data?.message || 'Registration failed');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await sendOtpApi(email.trim());
      if (data?.success) {
        setOtpSent(true);
      } else {
        setError(data?.message || 'Failed to send OTP');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await verifyOtpApi(email.trim(), otp.trim());
      if (data?.success && data?.data?.token) {
        saveSession(data.data.customer, data.data.token);
      } else {
        setError(data?.message || 'Invalid OTP');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return {
    mode,
    setMode,
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    otp,
    setOtp,
    otpSent,
    setOtpSent,
    loading,
    error,
    setError,
    handleRegister,
    handleSendOtp,
    handleVerifyOtp,
  };
};
