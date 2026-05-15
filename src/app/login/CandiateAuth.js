'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import {
  candidateLogin,
  getBearerTokenFromMfaResponse,
  getMfaPendingTokenFromLoginResponse,
  loginResponseRequiresMfa,
} from '@/api/auth';
import {
  getSubMfaEnrollQr,
  getSubMfaReEnrollQr,
  patchSubMfaEnrollVerify,
  patchSubMfaReEnrollVerify,
  postSubMfaEnrollStart,
  postSubMfaLogin,
  postSubMfaReEnrollStart,
} from '@/api/mfa';

function persistCandidateTokens(result) {
  if (result?.jwt_access) {
    localStorage.setItem('access_token', result.jwt_access);
  }
  if (result?.jwt_refresh) {
    localStorage.setItem('refresh_token', result.jwt_refresh);
  }
}

function qrPayloadToImageSrc(qrResult) {
  if (!qrResult) return null;
  if (qrResult.kind === 'blob' && qrResult.blob?.size > 0) {
    return { kind: 'objectUrl', blob: qrResult.blob };
  }
  if (qrResult.kind === 'json' && qrResult.data && typeof qrResult.data === 'object') {
    const d = qrResult.data;
    const url = d.qr_url || d.image_url || d.url;
    if (typeof url === 'string' && url.length > 0) return { kind: 'url', url };
    if (typeof d.qr === 'string' && d.qr.startsWith('data:')) return { kind: 'url', url: d.qr };
  }
  return null;
}

export default function CandiateAuth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [enableMfa, setEnableMfa] = useState(false);
  const enableMfaEnrollAfterLoginRef = useRef(false);
  const [showMFAModal, setShowMFAModal] = useState(false);
  const [showReenrollMFAModal, setShowReenrollMFAModal] = useState(false);
  const [mfaCode, setMfaCode] = useState('');
  const [useBackupCode, setUseBackupCode] = useState(false);
  const [mfaPendingToken, setMfaPendingToken] = useState(null);
  const [mfaModalError, setMfaModalError] = useState('');
  const [mfaSubmitting, setMfaSubmitting] = useState(false);
  const [reenrollBackupCode, setReenrollBackupCode] = useState('');
  const [reenrollOtp, setReenrollOtp] = useState('');
  const [reenrollStep, setReenrollStep] = useState('backup');
  const [reenrollQrObjectUrl, setReenrollQrObjectUrl] = useState(null);
  const [reenrollQrDirectUrl, setReenrollQrDirectUrl] = useState(null);
  const [reenrollBusy, setReenrollBusy] = useState(false);
  const [reenrollError, setReenrollError] = useState('');
  const [showMfaEnrollModal, setShowMfaEnrollModal] = useState(false);
  const [enrollAccessToken, setEnrollAccessToken] = useState(null);
  const [enrollOtp, setEnrollOtp] = useState('');
  const [enrollQrObjectUrl, setEnrollQrObjectUrl] = useState(null);
  const [enrollQrDirectUrl, setEnrollQrDirectUrl] = useState(null);
  const [enrollBusy, setEnrollBusy] = useState(false);
  const [enrollError, setEnrollError] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const resetReenrollQrUrls = useCallback(() => {
    setReenrollQrDirectUrl(null);
    setReenrollQrObjectUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (reenrollQrObjectUrl) URL.revokeObjectURL(reenrollQrObjectUrl);
    };
  }, [reenrollQrObjectUrl]);

  const resetEnrollQrUrls = useCallback(() => {
    setEnrollQrDirectUrl(null);
    setEnrollQrObjectUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (enrollQrObjectUrl) URL.revokeObjectURL(enrollQrObjectUrl);
    };
  }, [enrollQrObjectUrl]);

  const closeMfaModal = () => {
    enableMfaEnrollAfterLoginRef.current = false;
    setShowMFAModal(false);
    setMfaModalError('');
    setMfaCode('');
    setUseBackupCode(false);
    setMfaPendingToken(null);
    setMfaSubmitting(false);
  };

  const openMfaModalWithToken = (token) => {
    setMfaPendingToken(token);
    setMfaModalError('');
    setMfaCode('');
    setUseBackupCode(false);
    setShowMFAModal(true);
  };

  const finishAuthenticatedSession = (result) => {
    persistCandidateTokens(result);
    router.push('/candidate/dashboard');
  };

  const beginMfaEnrollmentAfterLogin = async (accessToken) => {
    setEnrollError('');
    setEnrollOtp('');
    resetEnrollQrUrls();
    setEnrollAccessToken(accessToken);
    setEnrollBusy(true);
    try {
      await postSubMfaEnrollStart(accessToken);
      const qrResult = await getSubMfaEnrollQr(accessToken);
      const img = qrPayloadToImageSrc(qrResult);
      if (img?.kind === 'objectUrl') {
        setEnrollQrObjectUrl(URL.createObjectURL(img.blob));
      } else if (img?.kind === 'url') {
        setEnrollQrDirectUrl(img.url);
      }
      setShowMfaEnrollModal(true);
    } catch (err) {
      setEnrollError(err.message || 'Failed to start MFA enrollment.');
      setShowMfaEnrollModal(true);
    } finally {
      setEnrollBusy(false);
    }
  };

  const closeMfaEnrollModal = () => {
    resetEnrollQrUrls();
    setShowMfaEnrollModal(false);
    setEnrollAccessToken(null);
    setEnrollOtp('');
    setEnrollError('');
    setEnrollBusy(false);
  };

  const handleEnrollVerify = async () => {
    if (!enrollAccessToken) {
      setEnrollError('Session expired. Try logging in again.');
      return;
    }
    const otp = enrollOtp.trim();
    if (!otp) {
      setEnrollError('Enter the 6-digit code from your authenticator app.');
      return;
    }
    setEnrollBusy(true);
    setEnrollError('');
    try {
      const verifyData = await patchSubMfaEnrollVerify(enrollAccessToken, { otp });
      const tokenForMfaLogin = getBearerTokenFromMfaResponse(verifyData, enrollAccessToken);
      resetEnrollQrUrls();
      setShowMfaEnrollModal(false);
      setEnrollAccessToken(null);
      setEnrollOtp('');
      enableMfaEnrollAfterLoginRef.current = false;
      setMfaCode(otp);
      setUseBackupCode(false);
      setMfaModalError('');
      openMfaModalWithToken(tokenForMfaLogin);
    } catch (err) {
      setEnrollError(err.message || 'Verification failed.');
    } finally {
      setEnrollBusy(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await candidateLogin(email, password);

      if (result?.jwt_access) {
        persistCandidateTokens(result);
        if (enableMfa) {
          await beginMfaEnrollmentAfterLogin(result.jwt_access);
        } else {
          router.push('/candidate/dashboard');
        }
        return;
      }

      if (loginResponseRequiresMfa(result)) {
        const token = getMfaPendingTokenFromLoginResponse(result);
        if (!token) {
          setError('MFA is required but the server did not return a session token. Check the login API response.');
          return;
        }
        if (enableMfa) {
          enableMfaEnrollAfterLoginRef.current = false;
          await beginMfaEnrollmentAfterLogin(token);
          return;
        }
        enableMfaEnrollAfterLoginRef.current = false;
        openMfaModalWithToken(token);
        return;
      }

      setError('Login response was unexpected. Please try again or contact support.');
    } catch (err) {
      console.error('CandiateAuth: Login failed:', err);
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMfaVerify = async () => {
    if (!mfaPendingToken) {
      setMfaModalError('Session expired. Close this dialog and log in again.');
      return;
    }
    const raw = mfaCode.trim();
    if (!raw) {
      setMfaModalError(useBackupCode ? 'Enter a backup code.' : 'Enter the 6-digit code from your authenticator app.');
      return;
    }

    setMfaSubmitting(true);
    setMfaModalError('');
    try {
      const body = useBackupCode
        ? { otp: '', backup_code: raw }
        : { otp: raw, backup_code: '' };
      const data = await postSubMfaLogin(mfaPendingToken, body);
      if (data?.jwt_access) {
        persistCandidateTokens(data);
        const shouldBeginMfaEnrollment = enableMfaEnrollAfterLoginRef.current;
        closeMfaModal();
        if (shouldBeginMfaEnrollment) {
          await beginMfaEnrollmentAfterLogin(data.jwt_access);
        } else {
          router.push('/candidate/dashboard');
        }
        return;
      }
      setMfaModalError('Verification succeeded but no access token was returned. Check the MFA login API.');
    } catch (err) {
      setMfaModalError(err.message || 'Verification failed.');
    } finally {
      setMfaSubmitting(false);
    }
  };

  const openReenrollFromMfa = () => {
    setShowMFAModal(false);
    setMfaModalError('');
    setMfaCode('');
    setUseBackupCode(false);
    setReenrollBackupCode('');
    setReenrollOtp('');
    setReenrollStep('backup');
    setReenrollError('');
    resetReenrollQrUrls();
    setShowReenrollMFAModal(true);
  };

  const closeReenrollModal = () => {
    setShowReenrollMFAModal(false);
    setReenrollBackupCode('');
    setReenrollOtp('');
    setReenrollStep('backup');
    setReenrollError('');
    setReenrollBusy(false);
    resetReenrollQrUrls();
    if (mfaPendingToken) {
      setMfaModalError('');
      setMfaCode('');
      setUseBackupCode(false);
      setShowMFAModal(true);
    }
  };

  const handleReenrollStart = async () => {
    if (!mfaPendingToken) {
      setReenrollError('Your login session expired. Close this dialog and log in again.');
      return;
    }
    const code = reenrollBackupCode.trim();
    if (!code) {
      setReenrollError('Enter a backup code.');
      return;
    }
    setReenrollBusy(true);
    setReenrollError('');
    try {
      await postSubMfaReEnrollStart(mfaPendingToken, { backup_code: code });
      const qrResult = await getSubMfaReEnrollQr(mfaPendingToken);
      const img = qrPayloadToImageSrc(qrResult);
      resetReenrollQrUrls();
      if (img?.kind === 'objectUrl') {
        const objectUrl = URL.createObjectURL(img.blob);
        setReenrollQrObjectUrl(objectUrl);
      } else if (img?.kind === 'url') {
        setReenrollQrDirectUrl(img.url);
      }
      setReenrollStep('qr');
      setReenrollOtp('');
    } catch (err) {
      setReenrollError(err.message || 'Could not start re-enrollment.');
    } finally {
      setReenrollBusy(false);
    }
  };

  const handleReenrollVerify = async () => {
    if (!mfaPendingToken) {
      setReenrollError('Your login session expired. Close this dialog and log in again.');
      return;
    }
    const otp = reenrollOtp.trim();
    if (!otp) {
      setReenrollError('Enter the 6-digit code from your authenticator app.');
      return;
    }
    setReenrollBusy(true);
    setReenrollError('');
    try {
      const data = await patchSubMfaReEnrollVerify(mfaPendingToken, { otp });
      if (data?.jwt_access) {
        closeReenrollModal();
        setMfaPendingToken(null);
        finishAuthenticatedSession(data);
        return;
      }
      setReenrollError('Verified, but no access token was returned. You may need to log in again.');
    } catch (err) {
      setReenrollError(err.message || 'Verification failed.');
    } finally {
      setReenrollBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gray-50 p-4 sm:p-6 lg:p-8 gap-6 lg:gap-8">
      <div className="flex-1 flex items-center justify-center bg-white rounded-2xl shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)] p-6 sm:p-8 lg:p-12 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
        <div className="w-full max-w-full lg:max-w-[38rem]">
          <div className="text-2xl sm:text-3xl font-bold text-gray-800 mb-0 text-left">
            <Image
              src="/assets/home/logo.png"
              alt="Rob N Grab"
              width={120}
              height={48}
              className="h-12 sm:h-14 lg:h-[7rem] w-auto"
              priority
            />
          </div>

          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-2">Step into your career space</h1>
          <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">Secure access to your professional identity</p>

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base transition-colors duration-200 focus:outline-none focus:border-blue-500 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)] placeholder:text-black"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-6">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg text-base transition-colors duration-200 focus:outline-none focus:border-blue-500 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)] placeholder:text-black"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                  tabIndex={-1}
                >
                  {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="enable-mfa"
                  checked={enableMfa}
                  onChange={(e) => setEnableMfa(e.target.checked)}
                  className="w-4 h-4 mr-2 accent-blue-500"
                />
                <label htmlFor="enable-mfa" className="text-sm text-gray-700">
                  Enable MFA
                </label>
              </div>

              <Link href="/forgot-password" className="text-blue-500 no-underline text-sm hover:underline">
                Forgot password?
              </Link>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-4 mb-8">
              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer border-none text-base text-center flex items-center justify-center no-underline bg-[#0163D7] text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
              <Link
                href="/signup"
                className="w-full px-6 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer border-[#0163D7] text-base text-center flex items-center justify-center no-underline text-[#0163D7] border border-[#0163D7] hover:bg-gray-200"
              >
                Signup
              </Link>
            </div>
          </form>
        </div>
      </div>

      <div className="flex-1 bg-[url('/assets/home/formimg.png')] bg-center bg-cover flex items-center justify-center p-6 sm:p-8 lg:p-12 text-white rounded-2xl shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)] transition-all duration-300 relative overflow-hidden hover:translate-y-[-4px] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] hidden lg:flex">
        <div className="absolute inset-0 bg-gradient-to-br from-black/30 to-black/40 z-10"></div>
        <div className="flex flex-col gap-12 lg:gap-20 text-left max-w-full w-full relative z-20">
          <div className="inline-block bg-white/25 backdrop-blur-sm border border-white/30 rounded-full px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-8 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] lg:max-w-[16rem]">
            <span className="text-white text-xs sm:text-sm font-medium flex items-center gap-2 ">
              <span className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0 "></span>
              Trusted by 50k+ professionals
            </span>
          </div>

          <div className="mb-8 lg:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 lg:mb-4 leading-tight text-white">
              Your career, <br /> reimagined
            </h2>
            <p className="text-sm sm:text-base lg:text-lg mb-0 opacity-90 text-white">
              Connect with opportunities that match your skills and ambitions
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 text-center">
            <div className="px-4 sm:px-6 py-4 sm:py-6 bg-white/15 backdrop-blur-sm rounded-xl border border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[0_12px_40px_0_rgba(31,38,135,0.25)]">
              <div className="text-2xl sm:text-3xl font-bold mb-2 text-white">500+</div>
              <div className="text-xs sm:text-sm opacity-90 text-white">Top Companies</div>
            </div>
            <div className="px-4 sm:px-6 py-4 sm:py-6 bg-white/15 backdrop-blur-sm rounded-xl border border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[0_12px_40px_0_rgba(31,38,135,0.25)]">
              <div className="text-2xl sm:text-3xl font-bold mb-2 text-white">94%</div>
              <div className="text-xs sm:text-sm opacity-90 text-white">Success Rate</div>
            </div>
            <div className="px-4 sm:px-6 py-4 sm:py-6 bg-white/15 backdrop-blur-sm rounded-xl border border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[0_12px_40px_0_rgba(31,38,135,0.25)]">
              <div className="text-2xl sm:text-3xl font-bold mb-2 text-white">2.5k</div>
              <div className="text-xs sm:text-sm opacity-90 text-white">Hired Monthly</div>
            </div>
          </div>
        </div>
      </div>

      {showMFAModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          aria-modal="true"
          role="dialog"
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {useBackupCode ? 'Backup code' : 'MFA Verification'}
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              {useBackupCode
                ? 'Enter one of your backup codes.'
                : 'Enter 6-digit code from your authenticator app'}
            </p>

            <div className="mb-6">
              <input
                type="text"
                inputMode={useBackupCode ? 'text' : 'numeric'}
                autoComplete="one-time-code"
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value)}
                placeholder={useBackupCode ? 'Backup code' : '000000'}
                className="w-full px-4 py-3 text-gray-800 border border-gray-300 rounded-lg text-center text-xl font-mono focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div className="mb-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={useBackupCode}
                  onChange={(e) => {
                    setUseBackupCode(e.target.checked);
                    setMfaCode('');
                    setMfaModalError('');
                  }}
                  className="w-4 h-4 mr-2 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Use backup code instead</span>
              </label>
            </div>

            <div className="mb-6">
              <button
                type="button"
                onClick={openReenrollFromMfa}
                className="text-blue-600 text-sm hover:underline text-left"
              >
                Lost your phone? Re-enroll with backup code
              </button>
            </div>

            {mfaModalError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {mfaModalError}
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="button"
                onClick={closeMfaModal}
                disabled={mfaSubmitting}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleMfaVerify}
                disabled={mfaSubmitting}
                className="flex-1 px-6 py-3 bg-[#0163D7] text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
              >
                {mfaSubmitting ? 'Verifying…' : 'Verify'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showMfaEnrollModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          aria-modal="true"
          role="dialog"
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Set up MFA</h2>
            <p className="text-sm text-gray-600 mb-6">
              Scan the QR code with your authenticator app, then enter the 6-digit code to verify enrollment. You will
              sign in with MFA on the next step.
            </p>

            <div className="mb-6 flex justify-center rounded-lg border border-gray-200 bg-gray-50 p-4 min-h-[12rem]">
              {enrollBusy && !enrollQrObjectUrl && !enrollQrDirectUrl ? (
                <p className="text-sm text-gray-500 self-center">Loading QR code…</p>
              ) : enrollQrObjectUrl ? (
                <img src={enrollQrObjectUrl} alt="MFA enrollment QR code" className="max-h-48 w-auto object-contain" />
              ) : enrollQrDirectUrl ? (
                <img src={enrollQrDirectUrl} alt="MFA enrollment QR code" className="max-h-48 w-auto object-contain" />
              ) : (
                <p className="text-sm text-gray-500 self-center text-center px-2">
                  QR image not available. If enrollment started, you may still verify with a code from your app if the
                  server linked the secret another way.
                </p>
              )}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Authenticator code</label>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={enrollOtp}
                onChange={(e) => setEnrollOtp(e.target.value)}
                placeholder="000000"
                className="w-full px-4 py-3 text-center text-xl font-mono text-gray-800 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {enrollError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {enrollError}
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="button"
                onClick={closeMfaEnrollModal}
                disabled={enrollBusy}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleEnrollVerify}
                disabled={enrollBusy}
                className="flex-1 px-6 py-3 bg-[#0163D7] text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
              >
                {enrollBusy ? 'Please wait…' : 'Verify'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showReenrollMFAModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          aria-modal="true"
          role="dialog"
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Re-enroll MFA</h2>
            {reenrollStep === 'backup' && (
              <p className="text-sm text-gray-600 mb-6">
                Enter a backup code from your account. You will scan a new QR code with your authenticator app, then
                confirm with a 6-digit code.
              </p>
            )}
            {reenrollStep === 'qr' && (
              <p className="text-sm text-gray-600 mb-6">
                Scan this QR code in your authenticator app, then enter the 6-digit code to finish.
              </p>
            )}

            {reenrollStep === 'backup' && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Backup code</label>
                <input
                  type="text"
                  value={reenrollBackupCode}
                  onChange={(e) => setReenrollBackupCode(e.target.value)}
                  placeholder="Enter your backup code"
                  className="w-full px-4 py-3 text-gray-800 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>
            )}

            {reenrollStep === 'qr' && (
              <>
                <div className="mb-6 flex justify-center rounded-lg border border-gray-200 bg-gray-50 p-4 min-h-[12rem]">
                  {reenrollQrObjectUrl ? (
                    <img src={reenrollQrObjectUrl} alt="MFA QR code" className="max-h-48 w-auto object-contain" />
                  ) : reenrollQrDirectUrl ? (
                    <img src={reenrollQrDirectUrl} alt="MFA QR code" className="max-h-48 w-auto object-contain" />
                  ) : (
                    <p className="text-sm text-gray-500 self-center">QR image not available. Check the API response.</p>
                  )}
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Authenticator code</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={reenrollOtp}
                    onChange={(e) => setReenrollOtp(e.target.value)}
                    placeholder="000000"
                    className="w-full px-4 py-3 text-center text-xl font-mono text-gray-800 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>
              </>
            )}

            {reenrollError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {reenrollError}
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="button"
                onClick={closeReenrollModal}
                disabled={reenrollBusy}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
              >
                Cancel
              </button>
              {reenrollStep === 'backup' ? (
                <button
                  type="button"
                  onClick={handleReenrollStart}
                  disabled={reenrollBusy}
                  className="flex-1 px-6 py-3 bg-[#0163D7] text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
                >
                  {reenrollBusy ? 'Please wait…' : 'Continue'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReenrollVerify}
                  disabled={reenrollBusy}
                  className="flex-1 px-6 py-3 bg-[#0163D7] text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
                >
                  {reenrollBusy ? 'Verifying…' : 'Verify'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
