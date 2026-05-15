'use client';
import { useState, useEffect, useCallback } from 'react';
import EducationList from './EducationList';
import EducationForm from './EducationForm';
import { 
  createBulkEducations, 
  getEducations, 
  updateEducation, 
  deleteEducation 
} from '@/api/profile/educations.api';
import { toast } from 'react-hot-toast';

const EducationSection = ({ accessToken }) => {
  const [educations, setEducations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingEducation, setEditingEducation] = useState(null);
  const [error, setError] = useState(null);

  const fetchEducations = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getEducations(accessToken, { skip: 0, limit: 50 });
      
      // Handle different response structures
      let educationData = [];
      if (response && Array.isArray(response.educations)) {
        educationData = response.educations;
      } else if (response && Array.isArray(response.data)) {
        educationData = response.data;
      } else if (Array.isArray(response)) {
        educationData = response;
      } else if (response && typeof response === 'object') {
        // If response is an object but doesn't have expected arrays, check all values
        const arrays = Object.values(response).filter(Array.isArray);
        if (arrays.length > 0) {
          educationData = arrays[0]; // Use the first array found
        }
      }
      
      setEducations(educationData);
    } catch (err) {
      console.error('Error fetching educations:', err);
      setError(err.message);
      toast.error('Failed to load education records');
    } finally {
      setIsLoading(false);
    }
  }, [accessToken]);

  // Fetch educations on component mount
  useEffect(() => {
    if (accessToken) {
      fetchEducations();
    } else {
      setError('Access token is required. Please log in again.');
    }
  }, [accessToken, fetchEducations]);

  const handleAddEducation = () => {
    setEditingEducation(null);
    setShowForm(true);
  };

  const handleEditEducation = (education) => {
    setEditingEducation(education);
    setShowForm(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      
      if (editingEducation) {
        // Update existing education
        await updateEducation(accessToken, editingEducation.id, formData);
        toast.success('Education updated successfully');
      } else {
        // Create new education
        await createBulkEducations(accessToken, [formData]);
        toast.success('Education added successfully');
      }
      
      // Refresh the list
      await fetchEducations();
      
      // Close form
      setShowForm(false);
      setEditingEducation(null);
    } catch (err) {
      console.error('Error saving education:', err);
      toast.error(err.message || 'Failed to save education');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteEducation = async (education) => {
    // Confirm deletion
    const isConfirmed = window.confirm(
      `Are you sure you want to delete your ${education.education_level} in ${education.field_of_study} from ${education.institution_name}?`
    );
    
    if (!isConfirmed) {
      return;
    }

    try {
      setIsDeleting(true);
      setDeletingId(education.id);
      
      await deleteEducation(accessToken, education.id);
      toast.success('Education deleted successfully');
      
      // Remove from local state
      setEducations(prev => prev.filter(edu => edu.id !== education.id));
    } catch (err) {
      console.error('Error deleting education:', err);
      toast.error(err.message || 'Failed to delete education');
    } finally {
      setIsDeleting(false);
      setDeletingId(null);
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingEducation(null);
  };

  const handleRetry = () => {
    fetchEducations();
  };

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-red-200 p-8 text-center">
        <div className="text-red-600 mb-4">
          <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Education</h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={handleRetry}
          disabled={isLoading}
          className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-red-400 transition-colors"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Retrying...
            </>
          ) : (
            'Retry'
          )}
        </button>
      </div>
    );
  }

  if (showForm) {
    return (
      <EducationForm
        initialData={editingEducation}
        onSubmit={handleFormSubmit}
        onCancel={handleFormCancel}
        isLoading={isSubmitting}
        submitButtonText={editingEducation ? 'Update Education' : 'Add Education'}
      />
    );
  }

  return (
    <div className="space-y-6">
      <EducationList
        educations={educations}
        onEdit={handleEditEducation}
        onDelete={handleDeleteEducation}
        onAdd={handleAddEducation}
        isLoading={isLoading}
        isDeleting={isDeleting}
        deletingId={deletingId}
      />
      
      {/* Loading overlay for initial load */}
      {isLoading && educations.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading education records...</p>
        </div>
      )}
    </div>
  );
};

export default EducationSection;
