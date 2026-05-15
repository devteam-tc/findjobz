import { getApiBaseUrl } from '@/config/api';

export const createOrUpdateJobPreferences = async (accessToken, jobPreferencesData) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/job-preferences/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify(jobPreferencesData)
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Clear tokens and show clear message
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        throw new Error('Your session has expired. Please login again.');
      }
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to save job preferences');
    }

    return await response.json();
  } catch (error) {
    console.error('Error saving job preferences:', error);
    throw error;
  }
};

export const getJobPreferences = async (accessToken) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/job-preferences/update`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      }
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Clear tokens and show clear message
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        throw new Error('Your session has expired. Please login again.');
      }
      if (response.status === 404) {
        // No job preferences found - return null instead of throwing error
        return null;
      }
      let errorData;
      try {
        errorData = await response.json();
      } catch (e) {
        console.log('Could not parse error response as JSON');
      }
      throw new Error(errorData?.message || `HTTP ${response.status}: Failed to fetch job preferences`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching job preferences:', error);
    throw error;
  }
};

export const deleteJobPreferences = async (accessToken) => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/candidates/job-preferences/preference_delete`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      }
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Clear tokens and show clear message
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        throw new Error('Your session has expired. Please login again.');
      }
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to delete job preferences');
    }

    return await response.json();
  } catch (error) {
    console.error('Error deleting job preferences:', error);
    throw error;
  }
};
