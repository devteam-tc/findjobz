import { getApiBaseUrl } from '../../config/api.js';
import { formatValidationError, rethrowWithNetworkHint } from './client.js';

/**
 * Get candidate basic info
 * @param {string} accessToken - Candidate's access token
 * @returns {Promise<Object>} - Candidate basic info
 * @throws {Error} - API errors
 */
export const getBasicInfo = async (accessToken) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/get_basic-info`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    });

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
    console.error('Error getting basic info:', error);
    rethrowWithNetworkHint(error);
  }
};

/**
 * Update candidate basic info
 * @param {string} accessToken - Candidate's access token
 * @param {Object} basicInfo - Basic info to update
 * @returns {Promise<Object>} - Update success message
 * @throws {Error} - API errors
 */
export const updateBasicInfo = async (accessToken, basicInfo) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/update_basic-info`, {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(basicInfo),
    });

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
    console.error('Error updating basic info:', error);
    rethrowWithNetworkHint(error);
  }
};
