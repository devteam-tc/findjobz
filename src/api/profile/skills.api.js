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
 * Get candidate skills
 * @param {string} accessToken - Candidate's access token
 * @returns {Promise<Object>} - Candidate skills data
 * @throws {Error} - API errors
 */
export const getSkills = async (accessToken) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/skills`, {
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
      if (response.status === 404) {
        // No skills found - return null instead of throwing error
        return null;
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
    console.error('Error getting skills:', error);
    throw error;
  }
};

/**
 * Create candidate skills
 * @param {string} accessToken - Candidate's access token
 * @param {Object} skillsData - Skills data to create
 * @param {string[]} skillsData.primary_skills - Primary skills array
 * @param {string[]} skillsData.secondary_skills - Secondary skills array
 * @returns {Promise<Object>} - Created skills data
 * @throws {Error} - API errors
 */
export const createSkills = async (accessToken, skillsData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/skills/post_skills`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(skillsData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized: Invalid or expired token');
      }
      if (response.status === 422) {
        const errorData = await response.json();
        throw new Error(formatValidationError(errorData));
      }
      if (response.status === 409) {
        // Conflict - skills already exist, try to update instead
        console.log('Skills already exist, updating instead...');
        return await updateSkills(accessToken, skillsData);
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating skills:', error);
    throw error;
  }
};

/**
 * Update candidate skills
 * @param {string} accessToken - Candidate's access token
 * @param {Object} skillsData - Skills data to update
 * @param {string[]} skillsData.primary_skills - Primary skills array
 * @param {string[]} skillsData.secondary_skills - Secondary skills array
 * @returns {Promise<Object>} - Updated skills data
 * @throws {Error} - API errors
 */
export const updateSkills = async (accessToken, skillsData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/skills/update_the_skills`, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(skillsData),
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
    console.error('Error updating skills:', error);
    throw error;
  }
};

/**
 * Delete candidate skills
 * @param {string} accessToken - Candidate's access token
 * @returns {Promise<Object>} - Delete success message
 * @throws {Error} - API errors
 */
export const deleteSkills = async (accessToken) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/skills/delete_skills`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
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
    console.error('Error deleting skills:', error);
    throw error;
  }
};
