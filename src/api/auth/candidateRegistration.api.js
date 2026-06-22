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
 * Send registration OTP to candidate's email
 * @param {string} email - Candidate's email address
 * @returns {Promise<{message: string}>} - Success message
 * @throws {Error} - Validation or network errors
 */
export const sendRegistrationOTP = async (email) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/send-registration-otp`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        email: email,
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
    return data;
  } catch (error) {
    console.error('Error sending registration OTP:', error);
    throw error;
  }
};

/**
 * Verify registration OTP
 * @param {string} email - Candidate's email address
 * @param {string} otp - OTP code received
 * @returns {Promise<{message: string, verified_id: string}>} - Verification result with message and verified_id
 * @throws {Error} - Validation or network errors
 */
export const verifyRegistrationOTP = async (email, otp) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/verify-registration-otp`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        email: email,
        otp: otp,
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
    return data;
  } catch (error) {
    console.error('Error verifying registration OTP:', error);
    throw error;
  }
};

/**
 * Complete candidate registration
 * @param {Object} registrationData - Candidate registration data
 * @param {string} registrationData.first_name - Candidate's first name (required)
 * @param {string} registrationData.last_name - Candidate's last name (required)
 * @param {string} registrationData.email - Candidate's email address (required)
 * @param {string} registrationData.password - Candidate's password (required)
 * @param {string} registrationData.verified_id - Verification ID from OTP (required)
 * @param {string} [registrationData.phone] - Candidate's phone number (optional)
 * @param {string} [registrationData.country_code] - Candidate's country code (optional)
 * @param {File} [resumeFile] - Optional resume file to upload
 * @returns {Promise<string>} - Registration result (success message)
 * @throws {Error} - Validation or network errors
 */
export const completeCandidateRegistration = async (registrationData, resumeFile) => {
  try {
    const formData = new FormData();

    // ✅ MATCH SWAGGER EXACTLY - Required fields
    formData.append('first_name', registrationData.first_name);
    formData.append('last_name', registrationData.last_name);
    formData.append('email', registrationData.email);
    formData.append('password', registrationData.password);
    formData.append('verified_id', registrationData.verified_id);
    formData.append('country_code', registrationData.country_code);
    formData.append('is_fresher', registrationData.is_fresher);
    formData.append('gdpr_consent', registrationData.gdpr_consent);

    // ✅ MATCH SWAGGER - Optional fields (send even if empty for experienced users)
    if (registrationData.phone) {
      formData.append('phone', registrationData.phone);
    }

    if (registrationData.current_role) {
      formData.append('current_role', registrationData.current_role);
    }

    if (registrationData.country_of_residence) {
      formData.append('country_of_residence', registrationData.country_of_residence);
    }

    // ✅ MATCH SWAGGER - Resume field behavior
    if (!registrationData.is_fresher) {
      if (resumeFile instanceof File) {
        formData.append('resume', resumeFile);
      } else {
        formData.append('resume', ''); // Match Swagger: -F 'resume='
      }
    }
    // ✅ Freshers: No resume field sent (matches backend validation)

    // Debug: Log FormData contents
    console.log('FormData contents:');
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    const response = await fetch(`${getApiBaseUrl()}/candidates/register`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        // Content-Type is set automatically by browser for FormData
      },
      body: formData,
    });

    if (!response.ok) {
      if (response.status === 422) {
        const errorData = await response.json();
        throw new Error(formatValidationError(errorData));
      }
      // Try to get detailed error for 500 errors
      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const errorText = await response.text();
        console.log('Raw error response:', errorText);
        console.log('Response headers:', response.headers);
        errorMessage = errorText || errorMessage;
      } catch (e) {
        console.log('Could not read error response:', e);
      }
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data;
  } catch (error) 
  {
    console.error('Error completing candidate registration:', error);
    throw error;
  }
};
