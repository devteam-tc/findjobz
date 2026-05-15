'use client';
import { useState, useEffect } from 'react';
import { Calendar, MapPin, BookOpen, Award, Plus, X, Save } from 'lucide-react';

const educationLevels = [
  'High School',
  'Associate Degree',
  'Bachelor\'s Degree',
  'Master\'s Degree',
  'PhD',
  'Diploma',
  'Certificate',
  'Other'
];

const gradeSystems = [
  'GPA (4.0 scale)',
  'GPA (5.0 scale)',
  'Percentage',
  'Letter Grade (A-F)',
  'First Class/Second Class',
  'Distinction/Merit/Pass',
  'Other'
];

const EducationForm = ({ 
  initialData = null, 
  onSubmit, 
  onCancel, 
  isLoading = false,
  submitButtonText = initialData ? 'Update Education' : 'Add Education'
}) => {
  const [formData, setFormData] = useState({
    education_level: '',
    field_of_study: '',
    specialization: '',
    institution_name: '',
    grade: '',
    grade_system: '',
    country_code: '',
    city: '',
    start_date: '',
    end_date: '',
    is_current: false,
    has_education_gap: false,
    education_gap_reason: '',
    description: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        start_date: initialData.start_date ? initialData.start_date.split('T')[0] : '',
        end_date: initialData.end_date ? initialData.end_date.split('T')[0] : ''
      });
    }
  }, [initialData]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.education_level) {
      newErrors.education_level = 'Education level is required';
    }
    
    if (!formData.field_of_study) {
      newErrors.field_of_study = 'Field of study is required';
    }
    
    if (!formData.institution_name) {
      newErrors.institution_name = 'Institution name is required';
    }
    
    if (!formData.start_date) {
      newErrors.start_date = 'Start date is required';
    }
    
    if (!formData.is_current && !formData.end_date) {
      newErrors.end_date = 'End date is required when not currently studying';
    }
    
    if (formData.end_date && formData.start_date && formData.end_date < formData.start_date) {
      newErrors.end_date = 'End date cannot be before start date';
    }
    
    if (formData.has_education_gap && !formData.education_gap_reason) {
      newErrors.education_gap_reason = 'Please provide reason for education gap';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const submitData = {
      ...formData,
      end_date: formData.is_current ? null : formData.end_date
    };

    onSubmit(submitData);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-900">
            {initialData ? 'Edit Education' : 'Add Education'}
          </h2>
        </div>
        {onCancel && (
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Education Level and Institution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Education Level *
            </label>
            <select
              name="education_level"
              value={formData.education_level}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.education_level ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select Education Level</option>
              {educationLevels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
            {errors.education_level && (
              <p className="mt-1 text-sm text-red-600">{errors.education_level}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Institution Name *
            </label>
            <input
              type="text"
              name="institution_name"
              value={formData.institution_name}
              onChange={handleInputChange}
              placeholder="e.g., Harvard University"
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.institution_name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.institution_name && (
              <p className="mt-1 text-sm text-red-600">{errors.institution_name}</p>
            )}
          </div>
        </div>

        {/* Field of Study and Specialization */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Field of Study *
            </label>
            <input
              type="text"
              name="field_of_study"
              value={formData.field_of_study}
              onChange={handleInputChange}
              placeholder="e.g., Computer Science"
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.field_of_study ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.field_of_study && (
              <p className="mt-1 text-sm text-red-600">{errors.field_of_study}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Specialization
            </label>
            <input
              type="text"
              name="specialization"
              value={formData.specialization}
              onChange={handleInputChange}
              placeholder="e.g., Artificial Intelligence"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Grade and Grade System */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Grade
            </label>
            <input
              type="text"
              name="grade"
              value={formData.grade}
              onChange={handleInputChange}
              placeholder="e.g., 3.8, 85%, A"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Grade System
            </label>
            <select
              name="grade_system"
              value={formData.grade_system}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Grade System</option>
              {gradeSystems.map(system => (
                <option key={system} value={system}>{system}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Location */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Country Code
            </label>
            <input
              type="text"
              name="country_code"
              value={formData.country_code}
              onChange={handleInputChange}
              placeholder="e.g., US, UK, IN"
              maxLength={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="e.g., Cambridge, New York"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Date *
            </label>
            <input
              type="date"
              name="start_date"
              value={formData.start_date}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.start_date ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.start_date && (
              <p className="mt-1 text-sm text-red-600">{errors.start_date}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              End Date {!formData.is_current && '*'}
            </label>
            <input
              type="date"
              name="end_date"
              value={formData.end_date}
              onChange={handleInputChange}
              disabled={formData.is_current}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.end_date ? 'border-red-500' : 'border-gray-300'
              } ${formData.is_current ? 'bg-gray-100 cursor-not-allowed' : ''}`}
            />
            {errors.end_date && (
              <p className="mt-1 text-sm text-red-600">{errors.end_date}</p>
            )}
          </div>
        </div>

        {/* Checkboxes */}
        <div className="space-y-3">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              name="is_current"
              checked={formData.is_current}
              onChange={handleInputChange}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Currently studying here</span>
          </label>

          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              name="has_education_gap"
              checked={formData.has_education_gap}
              onChange={handleInputChange}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">I have an education gap</span>
          </label>
        </div>

        {/* Education Gap Reason */}
        {formData.has_education_gap && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Education Gap Reason *
            </label>
            <textarea
              name="education_gap_reason"
              value={formData.education_gap_reason}
              onChange={handleInputChange}
              placeholder="Please explain your education gap..."
              rows={3}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.education_gap_reason ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.education_gap_reason && (
              <p className="mt-1 text-sm text-red-600">{errors.education_gap_reason}</p>
            )}
          </div>
        )}

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Add any additional information about your education..."
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-4 border-t">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>{submitButtonText}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default EducationForm;
