'use client';

import { useState, useEffect } from 'react';
import { BadgeCheck } from 'lucide-react';
import { createCertifications, getCertifications, updateCertification, deleteCertification } from '@/api/profile/certifications.api';

export default function CertificationsSection({ accessToken }) {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchCertifications = async () => {
    try {
      setLoading(true);
      const response = await getCertifications(accessToken);
      setCertifications(Array.isArray(response) ? response : []);
    } catch (err) {
      setError(err.message || 'Failed to fetch certifications');
      setCertifications([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCertification = () => {
    const newCertification = {
      id: null,
      name: '',
      issuing_organization: '',
      issue_date: '',
      expiration_date: '',
      credential_id: '',
      credential_url: ''
    };
    setCertifications([...certifications, newCertification]);
  };

  const handleCertificationInputChange = (index, field, value) => {
    const updatedCertifications = [...certifications];
    updatedCertifications[index] = {
      ...updatedCertifications[index],
      [field]: value
    };
    setCertifications(updatedCertifications);
  };

  const handleSaveCertification = async (index) => {
    setError('');
    const certification = certifications[index];

    if (!certification.name || !certification.issuing_organization) {
      setError('Certification name and issuing organization are required');
      return;
    }

    try {
      setLoading(true);

      if (certification.id) {
        await updateCertification(accessToken, certification.id, certification);
      } else {
        await createCertifications(accessToken, [certification]);
      }

      await fetchCertifications();
      alert('Certification saved successfully!');
    } catch (err) {
      setError(err.message || 'Failed to save certification');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCertification = async (index) => {
    try {
      const certification = certifications[index];
      
      if (!confirm('Are you sure you want to delete this certification?')) {
        return;
      }

      if (certification.id) {
        await deleteCertification(accessToken, certification.id);
      }
      
      const updatedCertifications = certifications.filter((_, i) => i !== index);
      setCertifications(updatedCertifications);
      alert('Certification deleted successfully!');
    } catch (err) {
      setError(err.message || 'Failed to delete certification');
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchCertifications();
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
          <h3 className="text-lg font-semibold text-gray-900">Certifications</h3>
          <button
            type="button"
            onClick={handleAddCertification}
            className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Certification
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {Array.isArray(certifications) && certifications.map((certification, index) => (
            <div key={index} className="border border-gray-200 rounded-xl p-6 bg-gray-50/50 shadow-sm">
              <div className="flex justify-between items-start mb-4 gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <BadgeCheck className="w-5 h-5 text-blue-600 shrink-0" aria-hidden />
                  <h4 className="text-md font-medium text-gray-900">
                    {certification.id ? 'Edit Certification' : 'Add Certification'}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteCertification(index)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Certification Name *</label>
                  <input
                    type="text"
                    value={certification.name || ''}
                    onChange={(e) => handleCertificationInputChange(index, 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. AWS Certified Solutions Architect"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Issuing Organization *</label>
                  <input
                    type="text"
                    value={certification.issuing_organization || ''}
                    onChange={(e) => handleCertificationInputChange(index, 'issuing_organization', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. Amazon Web Services"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date</label>
                  <input
                    type="date"
                    value={certification.issue_date || ''}
                    onChange={(e) => handleCertificationInputChange(index, 'issue_date', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expiration Date</label>
                  <input
                    type="date"
                    value={certification.expiration_date || ''}
                    onChange={(e) => handleCertificationInputChange(index, 'expiration_date', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credential ID</label>
                  <input
                    type="text"
                    value={certification.credential_id || ''}
                    onChange={(e) => handleCertificationInputChange(index, 'credential_id', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. AWSA-XXXXXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credential URL</label>
                  <input
                    type="url"
                    value={certification.credential_url || ''}
                    onChange={(e) => handleCertificationInputChange(index, 'credential_url', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://credential verification url"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-6">
                <button
                  type="button"
                  onClick={() => handleSaveCertification(index)}
                  disabled={loading}
                  className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Saving...' : 'Save Certification'}
                </button>
              </div>
            </div>
          ))}

          {certifications.length === 0 && (
            <div className="text-center py-10 text-gray-500">
              <BadgeCheck className="w-14 h-14 text-gray-300 mx-auto mb-4" aria-hidden />
              <p className="text-gray-700 font-medium">No certifications yet</p>
              <p className="text-sm mt-2 text-gray-500 max-w-md mx-auto">
                Click &quot;Add Certification&quot; to add credentials and licenses.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
