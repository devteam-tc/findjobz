'use client';

import { useState, useEffect } from 'react';
import { Briefcase, X, Save } from 'lucide-react';
import { bulkCreateExperiences, getExperiences, updateExperience, deleteExperience } from '@/api/profile/experience.api';

export default function ExperienceSection({ accessToken }) {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingExperience, setEditingExperience] = useState(null);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    job_title: '',
    company_name: '',
    industry: '',
    employment_type: '',
    country_code: '',
    city: '',
    region: '',
    start_date: '',
    end_date: '',
    is_current: false,
    annual_salary: '',
    salary_currency: '',
    notice_period_days: '',
    reason_for_separation: '',
    description: ''
  });

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const response = await getExperiences(accessToken);
      setExperiences(response || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch experiences');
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

  const handleAddExperience = () => {
    setEditingExperience(null);
    setFormData({
      job_title: '',
      company_name: '',
      industry: '',
      employment_type: '',
      country_code: '',
      city: '',
      region: '',
      start_date: '',
      end_date: '',
      is_current: false,
      annual_salary: '',
      salary_currency: '',
      notice_period_days: '',
      reason_for_separation: '',
      description: ''
    });
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingExperience(null);
  };

  const handleEditExperience = (experience) => {
    setEditingExperience(experience);
    setFormData({
      job_title: experience.job_title || '',
      company_name: experience.company_name || '',
      industry: experience.industry || '',
      employment_type: experience.employment_type || '',
      country_code: experience.country_code || '',
      city: experience.city || '',
      region: experience.region || '',
      start_date: experience.start_date || '',
      end_date: experience.end_date || '',
      is_current: experience.is_current || false,
      annual_salary: experience.annual_salary || '',
      salary_currency: experience.salary_currency || '',
      notice_period_days: experience.notice_period_days || '',
      reason_for_separation: experience.reason_for_separation || '',
      description: experience.description || ''
    });
    setShowForm(true);
  };

  const handleSaveExperience = async () => {
    setError('');
    if (!formData.job_title || !formData.company_name || !formData.start_date) {
      setError('Job title, company name, and start date are required');
      return;
    }

    try {
      setLoading(true);

      const experienceData = { ...formData };
      
      if (editingExperience) {
        await updateExperience(accessToken, editingExperience.id, experienceData);
      } else {
        await bulkCreateExperiences(accessToken, [experienceData]);
      }
      
      await fetchExperiences();
      setShowForm(false);
      setEditingExperience(null);
      alert(editingExperience ? 'Experience updated successfully!' : 'Experience added successfully!');
    } catch (err) {
      setError(err.message || 'Failed to save experience');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteExperience = async (experienceId) => {
    try {
      if (!confirm('Are you sure you want to delete this experience?')) {
        return;
      }

      await deleteExperience(accessToken, experienceId);
      await fetchExperiences();
      alert('Experience deleted successfully!');
    } catch (err) {
      setError(err.message || 'Failed to delete experience');
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchExperiences();
    }
  }, [accessToken]);

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="w-full max-w-[1200px] bg-white rounded-xl border border-gray-200 shadow-[0_4px_14px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          {!showForm ? (
            <>
              <h3 className="text-lg font-semibold text-gray-900">Work Experience</h3>
              <button
                type="button"
                onClick={handleAddExperience}
                className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Experience
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 min-w-0">
                <Briefcase className="w-6 h-6 text-blue-600 shrink-0" aria-hidden />
                <h3 className="text-xl font-bold text-gray-900 truncate">
                  {editingExperience ? 'Edit Experience' : 'Add Experience'}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseForm}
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
            <div className="space-y-4">
              {Array.isArray(experiences) && experiences.map((experience) => (
                <div key={experience.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900">{experience.job_title}</h4>
                      <p className="text-gray-600">{experience.company_name}</p>
                      <p className="text-sm text-gray-500">
                        {experience.start_date} - {experience.is_current ? 'Present' : experience.end_date}
                      </p>
                      {experience.description && (
                        <p className="text-sm text-gray-600 mt-2">{experience.description}</p>
                      )}
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditExperience(experience)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteExperience(experience.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {experiences.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                  <Briefcase className="w-14 h-14 text-gray-300 mx-auto mb-4" aria-hidden />
                  <p className="text-gray-700 font-medium">No work experience yet</p>
                  <p className="text-sm mt-2 text-gray-500 max-w-md mx-auto">
                    Click &quot;Add Experience&quot; to add your roles and companies.
                  </p>
                  <button
                    type="button"
                    onClick={handleAddExperience}
                    className="mt-6 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors gap-2"
                  >
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Experience
                  </button>
                </div>
              )}
            </div>
          </div>

          <div
            className={`transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
              showForm
                ? 'relative z-10 opacity-100 translate-y-0'
                : 'pointer-events-none invisible absolute left-0 right-0 top-0 z-0 opacity-0 translate-y-1 max-h-0 overflow-hidden'
            }`}
            aria-hidden={!showForm}
          >
            <div className="max-h-[min(85vh,920px)] overflow-y-auto overflow-x-hidden pr-1 -mr-0.5 sm:pr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Job Title *</label>
                  <input
                    type="text"
                    value={formData.job_title}
                    onChange={(e) => handleInputChange('job_title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. Senior Frontend Engineer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Company Name *</label>
                  <input
                    type="text"
                    value={formData.company_name}
                    onChange={(e) => handleInputChange('company_name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. TechFlow Inc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
                  <input
                    type="text"
                    value={formData.industry}
                    onChange={(e) => handleInputChange('industry', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. Technology"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Employment Type</label>
                  <select
                    value={formData.employment_type}
                    onChange={(e) => handleInputChange('employment_type', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select employment type</option>
                    <option value="full-time">Full-time</option>
                    <option value="part-time">Part-time</option>
                    <option value="contract">Contract</option>
                    <option value="freelance">Freelance</option>
                    <option value="internship">Internship</option>
                    <option value="temporary">Temporary</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Country Code</label>
                  <input
                    type="text"
                    value={formData.country_code}
                    onChange={(e) => handleInputChange('country_code', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. US"
                    maxLength={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. San Francisco"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Region/State</label>
                  <input
                    type="text"
                    value={formData.region}
                    onChange={(e) => handleInputChange('region', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. California"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Annual Salary</label>
                  <input
                    type="number"
                    value={formData.annual_salary}
                    onChange={(e) => handleInputChange('annual_salary', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. 75000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Salary Currency</label>
                  <input
                    type="text"
                    value={formData.salary_currency}
                    onChange={(e) => handleInputChange('salary_currency', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. USD"
                    maxLength={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notice Period (days)</label>
                  <input
                    type="number"
                    value={formData.notice_period_days}
                    onChange={(e) => handleInputChange('notice_period_days', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. 30"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Date *</label>
                  <input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => handleInputChange('start_date', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                  <input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => handleInputChange('end_date', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                    disabled={formData.is_current}
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_current}
                    onChange={(e) => handleInputChange('is_current', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">I currently work here</span>
                </label>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Separation</label>
                <input
                  type="text"
                  value={formData.reason_for_separation}
                  onChange={(e) => handleInputChange('reason_for_separation', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g. Career growth, relocation, etc."
                />
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe your role, responsibilities, and key achievements..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 mt-8 pt-6 border-t border-gray-200 sm:flex-row sm:justify-end sm:gap-4">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveExperience}
                  disabled={loading}
                  className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4 shrink-0" aria-hidden />
                  {loading ? 'Saving...' : (editingExperience ? 'Update Experience' : 'Add Experience')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
