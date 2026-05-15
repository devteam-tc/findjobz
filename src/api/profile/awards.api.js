import { getApiBaseUrl } from '@/config/api';

/**
 * Create awards
 * @param {string} accessToken - Candidate's access token
 * @param {Array} awardsData - Array of award objects
 * @returns {Promise<Object>} - Created awards data
 * @throws {Error} - API errors
 */
export const postAwards = async (accessToken, awardsData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/awards/post_awards`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ awards: awardsData }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        throw new Error('Your session has expired. Please login again.');
      }
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create awards');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating awards:', error);
    throw error;
  }
};

/**
 * Get awards
 * @param {string} accessToken - Candidate's access token
 * @param {Object} params - Query parameters
 * @param {number} params.award_id - Specific award ID (optional)
 * @param {number} params.skip - Number of records to skip (default: 0)
 * @param {number} params.limit - Number of records to return (default: 10)
 * @returns {Promise<Object>} - Awards data
 * @throws {Error} - API errors
 */
export const getAwards = async (accessToken, params = {}) => {
  try {
    const queryParams = new URLSearchParams();
    
    if (params.award_id) queryParams.append('award_id', params.award_id);
    if (params.skip !== undefined) queryParams.append('skip', params.skip);
    if (params.limit !== undefined) queryParams.append('limit', params.limit);

    const response = await fetch(`${getApiBaseUrl()}/candidates/awards?${queryParams.toString()}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        throw new Error('Your session has expired. Please login again.');
      }
      if (response.status === 404) {
        return null; // No awards found
      }
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch awards');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching awards:', error);
    throw error;
  }
};

/**
 * Update award
 * @param {string} accessToken - Candidate's access token
 * @param {number} awardId - Award ID to update
 * @param {Object} awardData - Award data to update
 * @returns {Promise<Object>} - Updated award data
 * @throws {Error} - API errors
 */
export const updateAward = async (accessToken, awardId, awardData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/awards/${awardId}`, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(awardData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        throw new Error('Your session has expired. Please login again.');
      }
      if (response.status === 404) {
        throw new Error('Award not found');
      }
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update award');
    }

    return await response.json();
  } catch (error) {
    console.error('Error updating award:', error);
    throw error;
  }
};

/**
 * Delete award
 * @param {string} accessToken - Candidate's access token
 * @param {number} awardId - Award ID to delete
 * @returns {Promise<Object>} - Delete success message
 * @throws {Error} - API errors
 */
export const deleteAward = async (accessToken, awardId) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/awards/${awardId}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        throw new Error('Your session has expired. Please login again.');
      }
      if (response.status === 404) {
        throw new Error('Award not found');
      }
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to delete award');
    }

    return await response.json();
  } catch (error) {
    console.error('Error deleting award:', error);
    throw error;
  }
};
