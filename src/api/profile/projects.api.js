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
 * Create candidate projects
 * @param {string} accessToken - Candidate's access token
 * @param {Object} projectsData - Projects data to create
 * @param {Array} projectsData.projects - Array of project objects
 * @returns {Promise<Object>} - Created projects data
 * @throws {Error} - API errors
 */
export const createProjects = async (accessToken, projectsData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/projects/post_projects`, {
      method: ' ',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(projectsData),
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
    console.error('Error creating projects:', error);
    throw error;
  }
};

/**
 * Get candidate projects
 * @param {string} accessToken - Candidate's access token
 * @param {string} projectId - Optional project ID to get specific project
 * @param {number} skip - Number of records to skip (default: 0)
 * @param {number} limit - Maximum number of records to return (default: 10)
 * @returns {Promise<Object>} - Projects data
 * @throws {Error} - API errors
 */
export const getProjects = async (accessToken, projectId = null, skip = 0, limit = 10) => {
  try {
    const params = new URLSearchParams({
      skip: skip.toString(),
      limit: limit.toString(),
    });
    
    if (projectId) {
      params.append('project_id', projectId);
    }

    const response = await fetch(`${getApiBaseUrl()}/candidates/projects?${params}`, {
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
    console.error('Error getting projects:', error);
    throw error;
  }
};

/**
 * Update candidate project
 * @param {string} accessToken - Candidate's access token
 * @param {string} projectId - Project ID to update
 * @param {Object} projectData - Project data to update
 * @param {string} projectData.title - Project title
 * @param {string} projectData.description - Project description
 * @param {string} projectData.start_date - Project start date
 * @param {string} projectData.end_date - Project end date
 * @param {string} projectData.project_url - Project URL
 * @param {Array} projectData.tech_stack - Array of technologies used
 * @returns {Promise<Object>} - Updated project data
 * @throws {Error} - API errors
 */
export const updateProject = async (accessToken, projectId, projectData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/projects/${projectId}`, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(projectData),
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
    console.error('Error updating project:', error);
    throw error;
  }
};

/**
 * Delete candidate project
 * @param {string} accessToken - Candidate's access token
 * @param {string} projectId - Project ID to delete
 * @returns {Promise<Object>} - Delete success message
 * @throws {Error} - API errors
 */
export const deleteProject = async (accessToken, projectId) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/projects/${projectId}`, {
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
    console.error('Error deleting project:', error);
    throw error;
  }
};
