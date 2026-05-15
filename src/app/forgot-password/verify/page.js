'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { FiMail } from 'react-icons/fi';
import Image from 'next/image';
import { sendPasswordResetOTP, verifyPasswordResetOTP, resetPassword } from '@/api/auth';

export default function ForgotPasswordVerify() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const email = searchParams.get('email') || '';
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [verifyId, setVerifyId] = useState(null);
  const [isVerified, setIsVerified] = useState(false);
  const [countdown, setCountdown] = useState(300);
  const [canResend, setCanResend] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (countdown > 0 && !isVerified) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      setCanResend(true);
    }
  }, [countdown, isVerified]);

  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    const code = otp.join('');

    console.log('Verifying OTP:', { email, code });

    if (code.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await verifyPasswordResetOTP(email, code);
      console.log('OTP verification response:', response);
      setVerifyId(response.verified_id); // Fixed: use verified_id instead of verify_id
      setIsVerified(true);
    } catch (err) {
      console.error('OTP verification error:', err);
      setError(err.message || 'Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await sendPasswordResetOTP(email);
      setCountdown(300);
      setCanResend(false);
    } catch (err) {
      setError(err.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      setError('Please enter both password fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      console.log('handleResetPassword: Calling resetPassword with:', { 
        email, 
        verifyId: verifyId ? verifyId.substring(0, 8) + '...' : 'undefined',
        newPasswordLength: newPassword.length 
      });
      await resetPassword(email, verifyId, newPassword);
      router.push('/login');
    } catch (err) {
      console.error('handleResetPassword: Error:', err);
      setError(err.message || 'Failed to reset password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    router.push('/forgot-password');
  };

  if (!isVerified) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-blue-100 to-gray-100">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            {/* Logo */}
            <div className="flex justify-start mb-4">
              <Image
                src="/assets/home/logo.png"
                alt="Rob N Grab"
                width={48}
                height={48}
                className="w-full h-full"
              />
              <button
                onClick={handleBack}
                className="ml-auto text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Back
              </button>
            </div>

            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <FiMail className="w-7 h-7 text-blue-600" />
              </div>
            </div>

            <h2 className="text-2xl font-semibold text-gray-800">
              Verify your email
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              We sent a 6-digit code to <br />
              <span className="text-blue-600 font-medium">
                {email || 'your email'}
              </span>
            </p>

            {error && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleVerifyOTP}>
              {/* OTP Inputs */}
              <div className="flex justify-center gap-2 mt-6">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleChange(e.target.value, index)}
                    className="w-13 h-12 border border-gray-200 rounded-md text-center text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ))}
              </div>

              <p className="text-sm text-gray-400 mt-3">
                Didn&apos;t receive code?{' '}
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={!canResend || isLoading}
                  className={`font-medium ${canResend && !isLoading ? 'text-blue-500 hover:text-blue-600 cursor-pointer' : 'text-gray-400 cursor-not-allowed'}`}
                >
                  {isLoading ? 'Sending...' : `Resend Code ${countdown > 0 && `in ${countdown}s`}`}
                </button>
              </p>

              {/* Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="mt-6 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-3 rounded-lg font-medium transition"
              >
                {isLoading ? 'Verifying...' : 'Verify & Continue →'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        {/* Logo */}
        <div className="flex justify-start mb-4">
          <img
            src="/assets/home/logo.png"
            alt="Rob N Grab"
            className="h-12 w-auto"
          />
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1E1A4D] mb-2 text-start">
          Reset your password
        </h1>

        {/* Subtitle */}
        <p className="text-sm text-gray-600 mb-6 sm:mb-8 text-start leading-relaxed">
          Enter your new password below to complete the reset process.
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleResetPassword}>
          {/* New Password Field */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          {/* Confirm Password Field */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          {/* Reset Password Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-blue-300 transition-all duration-200 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>

        {/* Back to Login Link */}
        <div className="mt-4 text-center">
          <button
            onClick={() => router.push('/login')}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}
