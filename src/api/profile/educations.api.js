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
 * Create bulk educations for a candidate
 * @param {string} accessToken - Candidate's access token
 * @param {Array} educations - Array of education objects
 * @returns {Promise<Object>} - Created education records
 * @throws {Error} - API errors
 */
export const createBulkEducations = async (accessToken, educations) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/educations/bulk/create`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ educations }),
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
    console.error('Error creating educations:', error);
    throw error;
  }
};

/**
 * Get candidate educations
 * @param {string} accessToken - Candidate's access token
 * @param {Object} params - Query parameters
 * @param {number} params.education_id - Specific education ID (optional)
 * @param {number} params.skip - Number of records to skip (default: 0)
 * @param {number} params.limit - Maximum number of records to return (default: 10)
 * @returns {Promise<Object>} - Education records
 * @throws {Error} - API errors
 */
export const getEducations = async (accessToken, { education_id, skip = 0, limit = 10 } = {}) => {
  try {
    const queryParams = new URLSearchParams({
      skip: skip.toString(),
      limit: limit.toString(),
    });

    if (education_id) {
      queryParams.append('education_id', education_id.toString());
    }

    const response = await fetch(`${getApiBaseUrl()}/candidates/educations?${queryParams}`, {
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
    console.error('Error getting educations:', error);
    throw error;
  }
};

/**
 * Update a specific education record
 * @param {string} accessToken - Candidate's access token
 * @param {number} educationId - Education ID to update
 * @param {Object} educationData - Education data to update
 * @returns {Promise<Object>} - Updated education record
 * @throws {Error} - API errors
 */
export const updateEducation = async (accessToken, educationId, educationData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/educations/${educationId}`, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(educationData),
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
        throw new Error('Education record not found');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating education:', error);
    throw error;
  }
};

/**
 * Delete a specific education record
 * @param {string} accessToken - Candidate's access token
 * @param {number} educationId - Education ID to delete
 * @returns {Promise<Object>} - Delete success message
 * @throws {Error} - API errors
 */
export const deleteEducation = async (accessToken, educationId) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/educations/${educationId}`, {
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
        throw new Error('Education record not found');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error deleting education:', error);
    throw error;
  }
};
