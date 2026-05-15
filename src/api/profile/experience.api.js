import { getApiBaseUrl } from '@/config/api';

/**
 * Format validation errors from API response
 * @param {Object} errorData - Error data from API
 * @returns {string} - Formatted error message
 */
const formatValidationError = (errorData) => {
  if (errorData.detail && Array.isArray(errorData.detail)) {
    return errorData.detail.map(err => {
      const field = err.loc ? err.loc.join('.') : 'field';
      return `${field}: ${err.msg}`;
    }).join(', ');
  }
  return errorData.message || 'Validation error occurred';
};

/**
 * Bulk create experiences
 * @param {string} accessToken - Candidate's access token
 * @param {Array} experiences - Array of experience objects
 * @returns {Promise<Object>} - Created experiences response
 * @throws {Error} - API errors
 */
export const bulkCreateExperiences = async (accessToken, experiences) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/experiences/bulk/create`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ experiences }),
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

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error bulk creating experiences:', error);
    throw error;
  }
};

/**
 * Get candidate experiences
 * @param {string} accessToken - Candidate's access token
 * @param {Object} params - Query parameters
 * @param {number|null} params.experience_id - Optional specific experience ID to fetch
 * @param {number} params.skip - Number of records to skip (default: 0)
 * @param {number} params.limit - Maximum number of records to return (default: 10)
 * @returns {Promise<Object>} - Experiences response with data and pagination info
 * @throws {Error} - API errors
 */
export const getExperiences = async (accessToken, params = {}) => {
  try {
    const { experience_id = null, skip = 0, limit = 10 } = params;
    
    // Build query string
    const queryParams = new URLSearchParams();
    if (experience_id !== null) {
      queryParams.append('experience_id', experience_id.toString());
    }
    queryParams.append('skip', skip.toString());
    queryParams.append('limit', limit.toString());
    
    const response = await fetch(`${getApiBaseUrl()}/candidates/experiences?${queryParams.toString()}`, {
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
      if (response.status === 422) {
        const errorData = await response.json();
        throw new Error(formatValidationError(errorData));
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error getting experiences:', error);
    throw error;
  }
};

/**
 * Update experience
 * @param {string} accessToken - Candidate's access token
 * @param {string|number} experienceId - Experience ID
 * @param {Object} experienceData - Experience data to update
 * @returns {Promise<Object>} - Updated experience
 * @throws {Error} - API errors
 */
export const updateExperience = async (accessToken, experienceId, experienceData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/experiences/${experienceId}`, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(experienceData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized: Invalid or expired token');
      }
      if (response.status === 422) {
        const errorData = await response.json();
        throw new Error(formatValidationError(errorData));
      }
      if (response.status === 404) {
        throw new Error('Experience not found');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating experience:', error);
    throw error;
  }
};

/**
 * Delete experience
 * @param {string} accessToken - Candidate's access token
 * @param {string|number} experienceId - Experience ID
 * @returns {Promise<Object>} - Delete success message
 * @throws {Error} - API errors
 */
export const deleteExperience = async (accessToken, experienceId) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/experiences/${experienceId}`, {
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
      if (response.status === 404) {
        throw new Error('Experience not found');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error deleting experience:', error);
    throw error;
  }
};
