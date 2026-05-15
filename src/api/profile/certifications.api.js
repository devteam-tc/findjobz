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
 * Create candidate certifications
 * @param {string} accessToken - Candidate's access token
 * @param {Object} certificationsData - Certifications data to create
 * @param {Array} certificationsData.certifications - Array of certification objects
 * @returns {Promise<Object>} - Created certifications data
 * @throws {Error} - API errors
 */
export const createCertifications = async (accessToken, certificationsData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/certifications/post_certifications`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(certificationsData),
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
    console.error('Error creating certifications:', error);
    throw error;
  }
};

/**
 * Get candidate certifications
 * @param {string} accessToken - Candidate's access token
 * @param {string} certificationId - Optional certification ID to get specific certification
 * @param {number} skip - Number of records to skip (default: 0)
 * @param {number} limit - Maximum number of records to return (default: 10)
 * @returns {Promise<Object>} - Certifications data
 * @throws {Error} - API errors
 */
export const getCertifications = async (accessToken, certificationId = null, skip = 0, limit = 10) => {
  try {
    const params = new URLSearchParams({
      skip: skip.toString(),
      limit: limit.toString(),
    });
    
    if (certificationId) {
      params.append('certification_id', certificationId);
    }

    const response = await fetch(`${getApiBaseUrl()}/candidates/certifications?${params}`, {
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
    console.error('Error getting certifications:', error);
    throw error;
  }
};

/**
 * Update candidate certification
 * @param {string} accessToken - Candidate's access token
 * @param {string} certificationId - Certification ID to update
 * @param {Object} certificationData - Certification data to update
 * @param {string} certificationData.name - Certification name
 * @param {string} certificationData.issuing_organization - Issuing organization
 * @param {string} certificationData.issue_date - Issue date
 * @param {string} certificationData.expiry_date - Expiry date
 * @param {boolean} certificationData.no_expiry - No expiry flag
 * @param {string} certificationData.credential_id - Credential ID
 * @param {string} certificationData.credential_url - Credential URL
 * @returns {Promise<Object>} - Updated certification data
 * @throws {Error} - API errors
 */
export const updateCertification = async (accessToken, certificationId, certificationData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/certifications/${certificationId}`, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(certificationData),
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
    console.error('Error updating certification:', error);
    throw error;
  }
};

/**
 * Delete candidate certification
 * @param {string} accessToken - Candidate's access token
 * @param {string} certificationId - Certification ID to delete
 * @returns {Promise<Object>} - Delete success message
 * @throws {Error} - API errors
 */
export const deleteCertification = async (accessToken, certificationId) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/certifications/${certificationId}`, {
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
      if (response.status === 422) {
        const errorData = await response.json();
        throw new Error(formatValidationError(errorData));
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error deleting certification:', error);
    throw error;
  }
};
