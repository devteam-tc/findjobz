import { getApiBaseUrl } from '../../config/api.js';
import { formatValidationError, rethrowWithNetworkHint } from './client.js';

/**
 * Upload or update candidate profile image
 * @param {string} accessToken - Candidate's access token
 * @param {File} imageFile - Image file to upload
 * @returns {Promise<Object>} - Upload success message
 * @throws {Error} - API errors
 */
export const uploadUpdateProfileImage = async (accessToken, imageFile) => {
  try {
    const formData = new FormData();
    formData.append('file', imageFile);

    const response = await fetch(`${getApiBaseUrl()}/candidates/profile/upload_update_image`, {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized: Invalid or expired token');
      }
      if (response.status === 404) {
        throw new Error(
          'Profile photo upload failed: server returned 404. Confirm the backend exposes PUT /candidates/profile/upload_update_image (or update the frontend URL to match your API).'
        );
      }
      if (response.status === 422) {
        const errorData = await response.json();
        throw new Error(formatValidationError(errorData));
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error uploading profile image:', error);
    rethrowWithNetworkHint(error);
  }
};

/**
 * Delete candidate profile image
 * @param {string} accessToken - Candidate's access token
 * @returns {Promise<Object>} - Delete success message
 * @throws {Error} - API errors
 */
export const deleteProfileImage = async (accessToken) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/profile/delete_profile_image`, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized: Invalid or expired token');
      }
      if (response.status === 404) {
        throw new Error('Profile image not found');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error deleting profile image:', error);
    rethrowWithNetworkHint(error);
  }
};
