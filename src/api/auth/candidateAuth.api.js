import { getApiBaseUrl } from '@/config/api';

/**
 * Format validation error from 422 response
 * @param {Object} errorData - Error response data
 * @returns {string} - Formatted error message
 */
const formatValidationError = (errorData) => {
  if (errorData.detail && Array.isArray(errorData.detail)) {
    const errors = errorData.detail.map(err => {
      const field = err.loc && err.loc.length > 0 ? err.loc[err.loc.length - 1] : 'field';
      return `${field}: ${err.msg}`;
    });
    return errors.join(', ');
  }
  return errorData.message || 'Validation error occurred';
};

/**
 * Interim bearer for `POST /sub/mfa/login` after password auth when MFA is required.
 * Supports common backend field names; extend if your API uses another key.
 * @param {Record<string, unknown>|null|undefined} data
 * @returns {string|null}
 */
export function getMfaPendingTokenFromLoginResponse(data) {
  if (!data || typeof data !== 'object') return null;
  const keys = [
    'jwt_temp',
    'mfa_token',
    'mfa_challenge_token',
    'temporary_token',
    'mfa_session_token',
    'pending_access_token',
  ];
  for (const k of keys) {
    const v = data[k];
    if (typeof v === 'string' && v.length > 0) return v;
  }
  if (data.mfa_required === true || data.requires_mfa === true || data.mfa_pending === true) {
    const v = data.access_token;
    if (typeof v === 'string' && v.length > 0) return v;
  }
  return null;
}

/**
 * Bearer for MFA APIs (enroll-verify response, enroll-start, POST /sub/mfa/login).
 * @param {Record<string, unknown>|null|undefined} data
 * @param {string|null} [fallback]
 * @returns {string|null}
 */
export function getBearerTokenFromMfaResponse(data, fallback = null) {
  if (!data || typeof data !== 'object') return fallback;
  const keys = ['jwt_temp', 'jwt_access', 'mfa_token', 'mfa_challenge_token', 'temporary_token'];
  for (const k of keys) {
    const v = data[k];
    if (typeof v === 'string' && v.length > 0) return v;
  }
  return fallback;
}

/**
 * True when login returned no full access token but did return an interim JWT for MFA (enroll or OTP step).
 * @param {Record<string, unknown>|null|undefined} data
 */
export function loginResponseRequiresMfa(data) {
  if (!data || typeof data !== 'object') return false;
  const access = data.jwt_access;
  const hasFullAccess = typeof access === 'string' && access.length > 0;
  if (hasFullAccess) return false;
  return getMfaPendingTokenFromLoginResponse(data) != null;
}

/**
 * Candidate login
 * @param {string} email - Candidate's email address
 * @param {string} password - Candidate's password
 * @returns {Promise<{access_token: string, token_type: string, candidate: Object}>} - Login response with access token and candidate data
 * @throws {Error} - Validation or network errors
 */
export const candidateLogin = async (email, password) => {
  try {
    console.log('Attempting login with:', { email, timestamp: Date.now() });
    
    const response = await fetch(`${getApiBaseUrl()}/auth/candidate/login?t=${Date.now()}`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: email,
        password: password,
      }),
    });

    console.log('Login response status:', response.status);
    
    if (!response.ok) {
      if (response.status === 422) {
        const errorData = await response.json();
        console.error('422 Validation Error:', errorData);
        throw new Error(formatValidationError(errorData));
      }
      if (response.status === 401) {
        console.error('401 Unauthorized - Invalid credentials');
        throw new Error('Invalid email or password');
      }
      if (response.status === 403 || response.status === 428) {
        const errorData = await response.json().catch(() => ({}));
        if (loginResponseRequiresMfa(errorData)) {
          console.log('Login: MFA step required (HTTP ' + response.status + ')');
          return errorData;
        }
        const msg = formatValidationError(errorData) || 'Access denied';
        throw new Error(msg);
      }
      console.error(`HTTP error: ${response.status}`);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Login successful, received data:', data);
    return data;
  } catch (error) {
    console.error('Error during candidate login:', error);
    throw error;
  }
};

/**
 * Candidate logout
 * @param {string} accessToken - Candidate's access token
 * @param {number|null} sessionId - Session ID (optional, can be null)
 * @returns {Promise<{message: string}>} - Logout success message
 * @throws {Error} - Validation or network errors
 */
export const candidateLogout = async (accessToken, sessionId = null) => {
  try {
    console.log('candidateLogout: Starting logout process');
    
    // Build URL with session_id parameter if provided
    let url = `${getApiBaseUrl()}/auth/candidate/logout`;
    if (sessionId !== null) {
      url += `?session_id=${sessionId}`;
    }
    
    console.log('candidateLogout: Making request to:', url);
    console.log('candidateLogout: Token present:', !!accessToken);

    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    console.log('candidateLogout: Response status:', response.status);

    if (!response.ok) {
      if (response.status === 401) {
        console.error('candidateLogout: 401 Unauthorized');
        throw new Error('Unauthorized: Invalid or expired token');
      }
      if (response.status === 422) {
        const errorData = await response.json();
        console.error('candidateLogout: 422 Validation Error:', errorData);
        throw new Error(formatValidationError(errorData));
      }
      console.error(`candidateLogout: HTTP error: ${response.status}`);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('candidateLogout: Logout successful, response:', data);
    return data;
  } catch (error) {
    console.error('candidateLogout: Error during logout:', error);
    throw error;
  }
};

/**
 * Send password reset OTP to candidate's email
 * @param {string} email - Candidate's email address
 * @returns {Promise<{message: string}>} - Success message
 * @throws {Error} - Validation or network errors
 */
export const sendPasswordResetOTP = async (email) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/auth/candidate/forget-reset-password/send-resend-otp?email=${encodeURIComponent(email)}`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 422) {
        const errorData = await response.json();
        throw new Error(formatValidationError(errorData));
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error sending password reset OTP:', error);
    throw error;
  }
};

/**
 * Verify password reset OTP
 * @param {string} email - Candidate's email address
 * @param {string} otp - OTP code received
 * @returns {Promise<{message: string, verify_id: string}>} - Verification result with message and verify_id
 * @throws {Error} - Validation or network errors
 */
export const verifyPasswordResetOTP = async (email, otp) => {
  try {
    const url = `${getApiBaseUrl()}/auth/candidate/forget-reset-password/verify-otp`;
    console.log('Verifying OTP URL:', url);
    console.log('Email:', email, 'OTP:', otp);
    
    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        otp: otp,
      }),
    });

    if (!response.ok) {
      if (response.status === 422) {
        const errorData = await response.json();
        console.error('422 Validation Error:', errorData);
        throw new Error(formatValidationError(errorData));
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error verifying password reset OTP:', error);
    throw error;
  }
};

/**
 * Reset candidate password
 * @param {string} email - Candidate's email address
 * @param {string} verify_id - Verify ID from OTP verification
 * @param {string} new_password - New password
 * @returns {Promise<{message: string}>} - Password reset success message
 * @throws {Error} - Validation or network errors
 */
export const resetPassword = async (email, verify_id, new_password) => {
  try {
    // Validate required parameters
    if (!email || !verify_id || !new_password) {
      throw new Error('Missing required parameters: email, verify_id, and new_password are required');
    }
    
    console.log('resetPassword: Resetting password for:', { email, verify_id: verify_id.substring(0, 8) + '...' });
    
    const response = await fetch(`${getApiBaseUrl()}/auth/candidate/forget-reset-password/reset`, {
      method: 'PATCH',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        verified_id: verify_id,
        new_password: new_password,
      }),
    });

    if (!response.ok) {
      if (response.status === 422) {
        const errorData = await response.json();
        throw new Error(formatValidationError(errorData));
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('resetPassword: Password reset successful:', data);
    return data;
  } catch (error) {
    console.error('resetPassword: Error resetting password:', error);
    throw error;
  }
};

/**
 * Refresh access token using refresh token
 * @returns {Promise<{jwt_access: string, jwt_refresh: string}>} - New tokens
 * @throws {Error} - Network errors or invalid refresh token
 */
export const refreshAccessToken = async () => {
  try {
    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    console.log('refreshAccessToken: Attempting to refresh token');
    
    const response = await fetch(`${getApiBaseUrl()}/auth/candidate/refresh`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        refresh_token: refreshToken,
      }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Refresh token is also expired or invalid
        console.log('refreshAccessToken: Refresh token expired, clearing tokens');
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        throw new Error('Session expired. Please login again.');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('refreshAccessToken: Token refreshed successfully');
    
    // Update tokens in localStorage
    if (data.jwt_access) {
      localStorage.setItem('access_token', data.jwt_access);
    }
    if (data.jwt_refresh) {
      localStorage.setItem('refresh_token', data.jwt_refresh);
    }
    
    return data;
  } catch (error) {
    console.error('refreshAccessToken: Error refreshing token:', error);
    // Clear tokens on any error to force re-login
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    throw error;
  }
};
