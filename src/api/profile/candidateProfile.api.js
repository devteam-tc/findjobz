import { getApiBaseUrl } from '../../config/api.js';
import {
  formatValidationError,
  getErrorMessageFromResponse,
  rejectUnlessOk,
  rethrowWithNetworkHint,
} from './client.js';

/**
 * Get candidate extended profile (profile information)
 * @param {string} accessToken
 * @returns {Promise<Object|null>} Profile object, or null if none exists (404)
 */
export const getCandidateProfile = async (accessToken) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/profile/get_candidate_profile`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized: Invalid or expired token');
      }
      if (response.status === 422) {
        const errorData = await response.json();
        throw new Error(formatValidationError(errorData));
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error getting candidate profile:', error);
    rethrowWithNetworkHint(error);
  }
};

/**
 * Create candidate profile (first-time profile information)
 * @param {string} accessToken
 * @param {Object} profile - Fields per POST /candidates/profile/candidate_profile
 */
export const createCandidateProfile = async (accessToken, profile) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/profile/candidate_profile`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(profile),
    });

    await rejectUnlessOk(
      response,
      'POST /candidates/profile/candidate_profile failed on the server.'
    );

    return await response.json();
  } catch (error) {
    console.error('Error creating candidate profile:', error);
    rethrowWithNetworkHint(error);
  }
};

/**
 * Update candidate profile information
 * @param {string} accessToken
 * @param {Object} profile - Fields per PUT /candidates/profile/update_candidate_profile
 */
export const updateCandidateProfile = async (accessToken, profile) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/profile/update_candidate_profile`, {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(profile),
    });

    if (response.status === 404) {
      const apiMsg = await getErrorMessageFromResponse(response);
      const err = new Error(
        apiMsg ||
          'No profile found to update (404). A profile row must exist first — if POST /candidate_profile returns 500, fix the server before PUT can work.'
      );
      err.status = 404;
      throw err;
    }

    await rejectUnlessOk(
      response,
      'PUT /candidates/profile/update_candidate_profile failed on the server.'
    );

    return await response.json();
  } catch (error) {
    console.error('Error updating candidate profile:', error);
    rethrowWithNetworkHint(error);
  }
};
