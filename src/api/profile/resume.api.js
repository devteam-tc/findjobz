import { getApiBaseUrl } from '../../config/api.js';
import { formatValidationError, rethrowWithNetworkHint } from './client.js';

/**
 * Upload or update candidate resume
 * @param {string} accessToken - Candidate's access token
 * @param {File} resumeFile - Resume file to upload
 * @returns {Promise<Object>} - Upload success message
 * @throws {Error} - API errors
 */
export const uploadUpdateResume = async (accessToken, resumeFile) => {
  try {
    const formData = new FormData();
    formData.append('resume', resumeFile);

    const response = await fetch(`${getApiBaseUrl()}/candidates/upload_update_resume`, {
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
      if (response.status === 422) {
        const errorData = await response.json();
        throw new Error(formatValidationError(errorData));
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error uploading resume:', error);
    rethrowWithNetworkHint(error);
  }
};

/**
 * Get candidate resume
 * @param {string} accessToken - Candidate's access token
 * @returns {Promise<Blob>} - Resume file as blob
 * @throws {Error} - API errors
 */
export const getResume = async (accessToken) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/get_resume`, {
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
      if (response.status === 404) {
        throw new Error('Resume not found');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.blob();
  } catch (error) {
    console.error('Error getting resume:', error);
    rethrowWithNetworkHint(error);
  }
};

/**
 * Delete candidate resume
 * @param {string} accessToken - Candidate's access token
 * @returns {Promise<Object>} - Delete success message
 * @throws {Error} - API errors
 */
export const deleteResume = async (accessToken) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/delete_resume`, {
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
        throw new Error('Resume not found');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error deleting resume:', error);
    rethrowWithNetworkHint(error);
  }
};
