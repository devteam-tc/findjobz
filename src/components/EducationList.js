'use client';
import { useState } from 'react';
import { 
  BookOpen, 
  MapPin, 
  Calendar, 
  Edit2, 
  Trash2, 
  Plus, 
  Award,
  Clock,
  AlertCircle
} from 'lucide-react';

const EducationList = ({ 
  educations = [], 
  onEdit, 
  onDelete, 
  onAdd, 
  isLoading = false,
  isDeleting = false,
  deletingId = null
}) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'Present';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    });
  };

  const getGradeDisplay = (grade, gradeSystem) => {
    if (!grade) return null;
    return gradeSystem ? `${grade} (${gradeSystem})` : grade;
  };

  if (educations.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Education Records</h3>
        <p className="text-gray-600 mb-6">Start adding your education history to showcase your academic background.</p>
        <button
          onClick={onAdd}
          disabled={isLoading}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Education
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-900">Education</h2>
          <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
            {educations.length} {educations.length === 1 ? 'Record' : 'Records'}
          </span>
        </div>
        <button
          onClick={onAdd}
          disabled={isLoading}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Education
        </button>
      </div>

      {/* Education Cards */}
      <div className="grid gap-4">
        {educations.map((education) => (
          <div
            key={education.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start">
              {/* Main Content */}
              <div className="flex-1">
                {/* Header */}
                <div className="mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {education.education_level} in {education.field_of_study}
                  </h3>
                  {education.specialization && (
                    <p className="text-sm text-gray-600">Specialization: {education.specialization}</p>
                  )}
                  <p className="text-base font-medium text-blue-600 mt-1">
                    {education.institution_name}
                  </p>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {/* Date Information */}
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    <span>
                      {formatDate(education.start_date)} - {formatDate(education.end_date)}
                    </span>
                    {education.is_current && (
                      <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                        <Clock className="w-3 h-3 mr-1" />
                        Current
                      </span>
                    )}
                  </div>

                  {/* Location */}
                  {(education.city || education.country_code) && (
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                      <span>
                        {[education.city, education.country_code?.toUpperCase()].filter(Boolean).join(', ')}
                      </span>
                    </div>
                  )}

                  {/* Grade */}
                  {education.grade && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Award className="w-4 h-4 mr-2 text-gray-400" />
                      <span>{getGradeDisplay(education.grade, education.grade_system)}</span>
                    </div>
                  )}

                  {/* Education Gap */}
                  {education.has_education_gap && (
                    <div className="flex items-center text-sm text-amber-600">
                      <AlertCircle className="w-4 h-4 mr-2" />
                      <span>Education gap: {education.education_gap_reason}</span>
                    </div>
                  )}
                </div>

                {/* Description */}
                {education.description && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-700">{education.description}</p>
                  </div>
                )}

                {/* Dates Info */}
                <div className="mt-4 text-xs text-gray-500">
                  Created: {formatDate(education.created_at)}
                  {education.updated_at !== education.created_at && (
                    <span className="ml-4">
                      Updated: {formatDate(education.updated_at)}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col space-y-2 ml-4">
                <button
                  onClick={() => onEdit(education)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Edit Education"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDelete(education)}
                  disabled={isDeleting && deletingId === education.id}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:text-red-400"
                  title="Delete Education"
                >
                  {isDeleting && deletingId === education.id ? (
                    <div className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationList;
