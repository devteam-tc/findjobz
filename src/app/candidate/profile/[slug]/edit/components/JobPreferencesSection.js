'use client';

import { useState, useEffect } from 'react';
import { Eye, X, Save } from 'lucide-react';
import { createOrUpdateJobPreferences, getJobPreferences, deleteJobPreferences } from '@/api/profile/jobpreferences.api';

export default function JobPreferencesSection({ accessToken }) {
  const [formData, setFormData] = useState({
    id: 0,
    job_categories: [],
    job_subcategories: [],
    job_titles: [],
    employment_types: [],
    work_schedule: '',
    remote_mode: '',
    preferred_country_codes: [],
    preferred_cities: [],
    relocation: false,
    expected_min_salary: 0,
    salary_currency: 'INR',
    max_notice_period_days: 0,
    created_at: '',
    updated_at: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const fetchJobPreferences = async () => {
    try {
      setLoading(true);
      const jobPreferences = await getJobPreferences(accessToken);
      
      if (jobPreferences) {
        setFormData({
          id: jobPreferences.id || 0,
          job_categories: jobPreferences.job_categories || [],
          job_subcategories: jobPreferences.job_subcategories || [],
          job_titles: jobPreferences.job_titles || [],
          employment_types: jobPreferences.employment_types || [],
          work_schedule: jobPreferences.work_schedule || '',
          remote_mode: jobPreferences.remote_mode || '',
          preferred_country_codes: jobPreferences.preferred_country_codes || [],
          preferred_cities: jobPreferences.preferred_cities || [],
          relocation: jobPreferences.relocation || false,
          expected_min_salary: jobPreferences.expected_min_salary || 0,
          salary_currency: jobPreferences.salary_currency || 'INR',
          max_notice_period_days: jobPreferences.max_notice_period_days || 0,
          created_at: jobPreferences.created_at || '',
          updated_at: jobPreferences.updated_at || '',
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch job preferences');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayToggle = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field]?.includes(value)
        ? prev[field].filter(item => item !== value)
        : [...(prev[field] || []), value]
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError('');
      
      const jobPreferencesData = {
        job_categories: formData.job_categories || [],
        job_subcategories: formData.job_subcategories || [],
        job_titles: formData.job_titles || [],
        employment_types: formData.employment_types || [],
        work_schedule: formData.work_schedule || '',
        remote_mode: formData.remote_mode || '',
        preferred_country_codes: formData.preferred_country_codes || [],
        preferred_cities: formData.preferred_cities || [],
        relocation: formData.relocation || false,
        expected_min_salary: formData.expected_min_salary || 0,
        salary_currency: formData.salary_currency || 'INR',
        max_notice_period_days: formData.max_notice_period_days || 0,
      };

      await createOrUpdateJobPreferences(accessToken, jobPreferencesData);
      await fetchJobPreferences();
      setShowForm(false);
      alert('Job preferences updated successfully!');
    } catch (err) {
      setError(err.message || 'Failed to update job preferences');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      const confirmed = window.confirm('Are you sure you want to delete your job preferences? This action cannot be undone.');
      if (!confirmed) return;

      setSaving(true);
      await deleteJobPreferences(accessToken);
      
      setFormData({
        id: 0,
        job_categories: [],
        job_subcategories: [],
        job_titles: [],
        employment_types: [],
        work_schedule: '',
        remote_mode: '',
        preferred_country_codes: [],
        preferred_cities: [],
        relocation: false,
        expected_min_salary: 0,
        salary_currency: 'INR',
        max_notice_period_days: 0,
        created_at: '',
        updated_at: '',
      });
      
      alert('Job preferences deleted successfully!');
    } catch (err) {
      setError(err.message || 'Failed to delete job preferences');
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchJobPreferences();
    }
  }, [accessToken]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 shadow-[0_4px_14px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          {!showForm ? (
            <>
              <h3 className="text-lg font-semibold text-gray-900">Job Preferences</h3>
              <div className="flex flex-wrap gap-3">
                {formData.id !== 0 && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={saving}
                    className="px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  {formData.id !== 0 ? 'Edit Job Preferences' : 'Add Job Preferences'}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 min-w-0">
                <Eye className="w-6 h-6 text-blue-600 shrink-0" aria-hidden />
                <h3 className="text-xl font-bold text-gray-900 truncate">
                  {formData.id !== 0 ? 'Edit Job Preferences' : 'Add Job Preferences'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="self-end sm:self-auto p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-50"
                aria-label="Close form"
              >
                <X className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="relative px-5 py-6 sm:px-6 min-h-[10rem]">
          <div
            className={`transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
              showForm
                ? 'pointer-events-none invisible absolute left-0 right-0 top-0 z-0 opacity-0 translate-y-1'
                : 'relative z-10 opacity-100 translate-y-0'
            }`}
            aria-hidden={showForm}
          >
            {formData.id === 0 ? (
              <div className="text-center py-10 text-gray-500">
                <svg className="w-14 h-14 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <p className="text-gray-700 font-medium">No job preferences set yet.</p>
                <p className="text-sm mt-2 text-gray-500 max-w-md mx-auto">
                  Click &quot;Add Job Preferences&quot; to set your preferences.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Job Domain</h4>
                    <p className="text-gray-900">
                      {formData.job_categories?.length > 0 ? formData.job_categories.join(', ') : 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Specialization</h4>
                    <p className="text-gray-900">
                      {formData.job_subcategories?.length > 0 ? formData.job_subcategories.join(', ') : 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Preferred Job Titles</h4>
                    <p className="text-gray-900">
                      {formData.job_titles?.length > 0 ? formData.job_titles.join(', ') : 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Employment Types</h4>
                    <p className="text-gray-900">
                      {formData.employment_types?.length > 0 ? formData.employment_types.join(', ') : 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Work Schedule</h4>
                    <p className="text-gray-900">
                      {formData.work_schedule || 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Remote Mode</h4>
                    <p className="text-gray-900 capitalize">
                      {formData.remote_mode || 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Preferred Country</h4>
                    <p className="text-gray-900">
                      {formData.preferred_country_codes?.length > 0 ? formData.preferred_country_codes.join(', ') : 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Preferred City</h4>
                    <p className="text-gray-900">
                      {formData.preferred_cities?.length > 0 ? formData.preferred_cities.join(', ') : 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Expected Minimum Salary</h4>
                    <p className="text-gray-900">
                      {formData.expected_min_salary ? `${formData.expected_min_salary} ${formData.salary_currency}` : 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Maximum Notice Period</h4>
                    <p className="text-gray-900">
                      {formData.max_notice_period_days ? `${formData.max_notice_period_days} days` : 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Willing to Relocate</h4>
                    <p className="text-gray-900">
                      {formData.relocation ? 'Yes' : 'No'}
                    </p>
                  </div>
                </div>

                {(formData.created_at || formData.updated_at) && (
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between text-sm text-gray-500">
                      <span>
                        Created: {formData.created_at ? new Date(formData.created_at).toLocaleDateString() : 'N/A'}
                      </span>
                      <span>
                        Last Updated: {formData.updated_at ? new Date(formData.updated_at).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div
            className={`transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
              showForm
                ? 'relative z-10 opacity-100 translate-y-0'
                : 'pointer-events-none invisible absolute left-0 right-0 top-0 z-0 opacity-0 translate-y-1 max-h-0 overflow-hidden'
            }`}
            aria-hidden={!showForm}
          >
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Job Domain</label>
                  <input
                    type="text"
                    value={formData.job_categories?.join(', ') || ''}
                    onChange={(e) => handleInputChange('job_categories', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                    placeholder="e.g., IT, Healthcare, Finance"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter comma-separated values</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Specialization</label>
                  <input
                    type="text"
                    value={formData.job_subcategories?.join(', ') || ''}
                    onChange={(e) => handleInputChange('job_subcategories', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                    placeholder="e.g., Frontend, Backend, DevOps"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter comma-separated values</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Job Titles</label>
                <input
                  type="text"
                  value={formData.job_titles?.join(', ') || ''}
                  onChange={(e) => handleInputChange('job_titles', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                  placeholder="e.g., Software Engineer, Product Manager"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">Enter comma-separated values</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Employment Types</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['full-time', 'part-time', 'contract', 'internship', 'freelance'].map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.employment_types?.includes(type) || false}
                        onChange={() => handleArrayToggle('employment_types', type)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-700 capitalize">{type.replace('-', ' ')}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Work Schedule</label>
                  <select
                    value={formData.work_schedule || ''}
                    onChange={(e) => handleInputChange('work_schedule', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select work schedule</option>
                    <option value="day-shift">Day Shift</option>
                    <option value="night-shift">Night Shift</option>
                    <option value="flexible">Flexible</option>
                    <option value="rotational">Rotational</option>
                  </select>
                </div>
                <div>
                  <span className="block text-sm font-medium text-gray-700 mb-3">Remote Mode</span>
                  <div className="space-y-3">
                    {['remote', 'hybrid', 'onsite'].map((mode) => (
                      <label key={mode} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="remote_mode"
                          checked={formData.remote_mode === mode}
                          onChange={() => handleInputChange('remote_mode', mode)}
                          className="text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm font-medium text-gray-700 capitalize">{mode}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Country</label>
                  <input
                    type="text"
                    value={formData.preferred_country_codes?.join(', ') || ''}
                    onChange={(e) => handleInputChange('preferred_country_codes', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                    placeholder="e.g., US, UK, CA, IN"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter comma-separated country codes</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred City</label>
                  <input
                    type="text"
                    value={formData.preferred_cities?.join(', ') || ''}
                    onChange={(e) => handleInputChange('preferred_cities', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                    placeholder="e.g., New York, London, Bangalore"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter comma-separated values</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expected Minimum Salary</label>
                  <input
                    type="number"
                    value={formData.expected_min_salary || ''}
                    onChange={(e) => handleInputChange('expected_min_salary', parseInt(e.target.value, 10) || 0)}
                    placeholder="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Salary Currency</label>
                  <select
                    value={formData.salary_currency || 'INR'}
                    onChange={(e) => handleInputChange('salary_currency', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="CAD">CAD</option>
                    <option value="AUD">AUD</option>
                  </select>
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Maximum Notice Period (Days)</label>
                  <input
                    type="number"
                    value={formData.max_notice_period_days || ''}
                    onChange={(e) => handleInputChange('max_notice_period_days', parseInt(e.target.value, 10) || 0)}
                    placeholder="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.relocation || false}
                  onChange={(e) => handleInputChange('relocation', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Willing to relocate</span>
              </label>

              <div className="flex flex-col-reverse gap-3 pt-4 border-t border-gray-200 sm:flex-row sm:justify-end sm:gap-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4 shrink-0" aria-hidden />
                  {saving ? 'Saving...' : 'Save Job Preferences'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
