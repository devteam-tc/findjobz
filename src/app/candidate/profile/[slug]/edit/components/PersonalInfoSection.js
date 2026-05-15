'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { getBasicInfo, updateBasicInfo, uploadUpdateProfileImage, deleteProfileImage } from '@/api/profile';
import ProfileInformationSection from './ProfileInformationSection';

export default function PersonalInfoSection({ accessToken }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone_number: '',
    phone_country_code: '',
    country_of_residence: '',
    is_fresher: false
  });
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [deletingImage, setDeletingImage] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const fetchBasicInfo = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getBasicInfo(accessToken);
      if (response) {
        setFormData({
          firstName: response.first_name || '',
          lastName: response.last_name || '',
          phone_number: response.phone_number || '',
          phone_country_code: response.phone_country_code || '',
          country_of_residence: response.country_of_residence || '',
          is_fresher: response.is_fresher || false
        });
        setProfileImage(response.profile_image || null);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch basic information');
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError('');

      await updateBasicInfo(accessToken, {
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone_number: formData.phone_number,
        phone_country_code: formData.phone_country_code,
        country_of_residence: formData.country_of_residence,
        is_fresher: formData.is_fresher
      });

      alert('Basic information updated successfully!');
    } catch (err) {
      setError(err.message || 'Failed to update basic information');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.match('image.*')) {
      setError('Please select an image file (JPG, PNG, GIF)');
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setError('File size must be less than 2MB');
      return;
    }

    try {
      setUploadingImage(true);
      setError('');

      await uploadUpdateProfileImage(accessToken, file);

      // Refresh basic info to get updated image URL
      await fetchBasicInfo();

      alert('Profile image uploaded successfully!');
    } catch (err) {
      setError(err.message || 'Failed to upload profile image');
    } finally {
      setUploadingImage(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDeleteImage = async () => {
    if (!confirm('Are you sure you want to delete your profile image?')) {
      return;
    }

    try {
      setDeletingImage(true);
      setError('');

      await deleteProfileImage(accessToken);

      setProfileImage(null);

      alert('Profile image deleted successfully!');
    } catch (err) {
      setError(err.message || 'Failed to delete profile image');
    } finally {
      setDeletingImage(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchBasicInfo();
    }
  }, [accessToken, fetchBasicInfo]);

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

      {/* Profile Photo Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Profile Photo</h2>
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            )}
          </div>
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingImage}
              className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors mb-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploadingImage ? 'Uploading...' : profileImage ? 'Change Photo' : 'Upload New Photo'}
            </button>
            {profileImage && (
              <button
                onClick={handleDeleteImage}
                disabled={deletingImage}
                className="ml-2 px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors mb-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deletingImage ? 'Deleting...' : 'Delete'}
              </button>
            )}
            <p className="text-sm text-gray-500">JPG, PNG or GIF (max. 2MB)</p>
          </div>
        </div>
      </div>

      {/* Basic Information Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Country Code</label>
            <input
              type="text"
              value={formData.phone_country_code}
              onChange={(e) => handleInputChange('phone_country_code', e.target.value)}
              placeholder="+1"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            <input
              type="tel"
              value={formData.phone_number}
              onChange={(e) => handleInputChange('phone_number', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Country of Residence</label>
            <input
              type="text"
              value={formData.country_of_residence}
              onChange={(e) => handleInputChange('country_of_residence', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_fresher}
                onChange={(e) => handleInputChange('is_fresher', e.target.checked)}
                className="text-blue-600 rounded focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">I am a fresher</span>
            </label>
          </div>
        </div>
      </div>

      <ProfileInformationSection accessToken={accessToken} />

      {/* Submit Button */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-end gap-4">
          <button 
            onClick={() => window.history.back()}
            className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-2 text-white bg-[#0164D7] rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : 'Update Basic Info'}
          </button>
        </div>
      </div>
    </div>
  );
}
