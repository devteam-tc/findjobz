import { getApiBaseUrl } from '@/config/api';

const formatValidationError = (errorData) => {
  if (typeof errorData === 'string') {
    return errorData;
  }
  
  if (errorData.detail) {
    return Array.isArray(errorData.detail) 
      ? errorData.detail.map(err => err.msg || err).join(', ')
      : errorData.detail;
  }
  
  if (errorData.message) {
    return errorData.message;
  }
  
  return 'Validation error occurred';
};

/**
 * Create languages for a candidate
 * @param {string} accessToken - Access token for authentication
 * @param {Object} languagesData - Languages data to create
 * @param {Array} languagesData.languages - Array of language objects
 * @returns {Promise<Object>} - Created languages data
 * @throws {Error} - API errors
 */
export const createLanguages = async (accessToken, languagesData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/languages/post_languages`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(languagesData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized: Invalid or expired token');
      }
      if (response.status === 422) {
        const errorData = await response.json();
        const errorMessage = formatValidationError(errorData);
        throw new Error(errorMessage);
      }
      if (response.status === 403) {
        throw new Error('Forbidden: You do not have permission to perform this action');
      }
      if (response.status === 404) {
        throw new Error('Not found: The requested resource was not found');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating languages:', error);
    throw error;
  }
};

/**
 * Get languages for a candidate
 * @param {string} accessToken - Access token for authentication
 * @param {number} skip - Number of records to skip (default: 0)
 * @param {number} limit - Maximum number of records to return (default: 10)
 * @returns {Promise<Object>} - Languages data
 * @throws {Error} - API errors
 */
export const getLanguages = async (accessToken, skip = 0, limit = 10) => {
  try {
    const params = new URLSearchParams({
      skip: skip.toString(),
      limit: limit.toString(),
    });

    const response = await fetch(`${getApiBaseUrl()}/candidates/languages?${params}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized: Invalid or expired token');
      }
      if (response.status === 403) {
        throw new Error('Forbidden: You do not have permission to perform this action');
      }
      if (response.status === 404) {
        throw new Error('Not found: The requested resource was not found');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching languages:', error);
    throw error;
  }
};

/**
 * Update a language
 * @param {string} accessToken - Access token for authentication
 * @param {number} languageId - ID of the language to update
 * @param {Object} languageData - Language data to update
 * @param {string} languageData.language - Language name
 * @param {string} languageData.proficiency - Proficiency level
 * @returns {Promise<Object>} - Updated language data
 * @throws {Error} - API errors
 */
export const updateLanguage = async (accessToken, languageId, languageData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/languages/${languageId}`, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(languageData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized: Invalid or expired token');
      }
      if (response.status === 422) {
        const errorData = await response.json();
        const errorMessage = formatValidationError(errorData);
        throw new Error(errorMessage);
      }
      if (response.status === 403) {
        throw new Error('Forbidden: You do not have permission to perform this action');
      }
      if (response.status === 404) {
        throw new Error('Not found: The language was not found');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating language:', error);
    throw error;
  }
};

/**
 * Delete a language
 * @param {string} accessToken - Access token for authentication
 * @param {number} languageId - ID of the language to delete
 * @returns {Promise<Object>} - Delete response
 * @throws {Error} - API errors
 */
export const deleteLanguage = async (accessToken, languageId) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/languages/${languageId}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized: Invalid or expired token');
      }
      if (response.status === 403) {
        throw new Error('Forbidden: You do not have permission to perform this action');
      }
      if (response.status === 404) {
        throw new Error('Not found: The language was not found');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // For DELETE requests, some APIs return 204 No Content, others return JSON
    if (response.status === 204) {
      return { success: true, message: 'Language deleted successfully' };
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error deleting language:', error);
    throw error;
  }
};
