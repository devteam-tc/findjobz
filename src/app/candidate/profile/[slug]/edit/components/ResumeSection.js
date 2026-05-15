'use client';

import { useState, useEffect } from 'react';
import { uploadUpdateResume, getResume, deleteResume } from '@/api/profile';

export default function ResumeSection({ accessToken }) {
  const [resumeData, setResumeData] = useState({
    file: null,
    fileName: '',
    fileSize: 0,
    fileType: '',
    uploadedAt: null,
    resumeUrl: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const checkExistingResume = async () => {
    try {
      setLoading(true);
      setError('');

      if (!accessToken) {
        console.log('No access token found');
        return;
      }

      console.log('Attempting to get resume with token:', accessToken.substring(0, 20) + '...');
      const response = await getResume(accessToken);
      
      if (response && response.resume) {
        const { resume_url, file_name, file_size } = response.resume;
        
        // Create a blob from the resume URL
        const resumeResponse = await fetch(resume_url);
        const blob = await resumeResponse.blob();
        
        console.log('Resume found:', { fileName: file_name, fileSize: blob.size, fileType: blob.type, resumeUrl: resume_url });
        
        setResumeData({
          file: blob,
          fileName: file_name,
          fileSize: blob.size,
          fileType: blob.type,
          uploadedAt: new Date().toISOString(),
          resumeUrl: resume_url
        });
      } else {
        console.log('No resume found');
        setResumeData({
          file: null,
          fileName: '',
          fileSize: 0,
          fileType: '',
          uploadedAt: null,
          resumeUrl: null
        });
      }
    } catch (error) {
      console.log('Error checking existing resume:', error.message);
      setResumeData({
        file: null,
        fileName: '',
        fileSize: 0,
        fileType: '',
        uploadedAt: null,
        resumeUrl: null
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResumeUpload = async (file) => {
    try {
      setLoading(true);
      setError('');

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        throw new Error('File size must be less than 5MB');
      }

      // Validate file type
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        throw new Error('Only PDF, DOC, and DOCX files are allowed');
      }

      const response = await uploadUpdateResume(accessToken, file);
      console.log('Upload/update response:', response);
      
      // Create object URL for preview
      const resumeUrl = URL.createObjectURL(file);
      
      // Update state with new file
      setResumeData({
        file: file,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        uploadedAt: new Date().toISOString(),
        resumeUrl: resumeUrl
      });
      
      const isUpdate = resumeData.file !== null;
      alert(isUpdate ? 'Resume updated successfully!' : 'Resume uploaded successfully!');
      
    } catch (error) {
      console.error('Error uploading resume:', error);
      setError(error.message || 'Failed to upload resume');
    } finally {
      setLoading(false);
    }
  };

  const handleResumeDownload = async () => {
    try {
      setLoading(true);
      setError('');

      if (!resumeData.file) {
        throw new Error('No resume available to download');
      }

      // Create download link
      const url = resumeData.resumeUrl || URL.createObjectURL(resumeData.file);
      const link = document.createElement('a');
      link.href = url;
      link.download = resumeData.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      if (!resumeData.resumeUrl) {
        URL.revokeObjectURL(url);
      }
      
    } catch (error) {
      console.error('Error downloading resume:', error);
      setError(error.message || 'Failed to download resume');
    } finally {
      setLoading(false);
    }
  };

  const handleResumeDelete = async () => {
    try {
      const confirmed = window.confirm('Are you sure you want to delete your resume? This action cannot be undone.');
      if (!confirmed) return;

      setLoading(true);
      setError('');

      await deleteResume(accessToken);
      
      // Clear state
      setResumeData({
        file: null,
        fileName: '',
        fileSize: 0,
        fileType: '',
        uploadedAt: null,
        resumeUrl: null
      });
      
      alert('Resume deleted successfully!');
    } catch (error) {
      console.error('Error deleting resume:', error);
      setError(error.message || 'Failed to delete resume');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      checkExistingResume();
    }
  }, [accessToken]);

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900">My Resume</h3>
          <button
            onClick={checkExistingResume}
            className="px-3 py-1 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
          >
            Refresh
          </button>
        </div>

        {/* Hidden file input */}
        <input
          id="resume-upload"
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
              handleResumeUpload(file);
            }
            e.target.value = '';
          }}
        />

        {/* Loading State */}
        {loading && !resumeData.file ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Checking for existing resume...</span>
          </div>
        ) : !resumeData.file ? (
          /* Upload Area */
          <div 
            className="w-full px-6 py-8 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500 cursor-pointer hover:bg-gray-100 transition-colors flex items-center justify-center"
            onClick={() => document.getElementById('resume-upload').click()}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
              e.currentTarget.classList.add('border-blue-500', 'bg-blue-50');
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              e.stopPropagation();
              e.currentTarget.classList.remove('border-blue-500', 'bg-blue-50');
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              e.currentTarget.classList.remove('border-blue-500', 'bg-blue-50');
              
              const files = e.dataTransfer.files;
              if (files.length > 0) {
                handleResumeUpload(files[0]);
              }
            }}
          >
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <svg
                width="50"
                height="50"
                viewBox="0 0 76 76"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M37.8378 9.45703V47.2949"
                  stroke="#0163D5"
                  strokeWidth="3.86806"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M53.6036 25.2228L37.8378 9.45703L22.072 25.2228"
                  stroke="#0163D5"
                  strokeWidth="3.86806"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M66.2162 47.2949V59.9075C66.2162 61.5801 65.5518 63.1841 64.3692 64.3668C63.1865 65.5494 61.5825 66.2138 59.9099 66.2138H15.7658C14.0932 66.2138 12.4892 65.5494 11.3065 64.3668C10.1239 63.1841 9.45947 61.5801 9.45947 59.9075V47.2949"
                  stroke="#0163D5"
                  strokeWidth="3.86806"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div>
                <p className="text-gray-600 font-medium mb-2">
                  Drag & drop resume here
                </p>
                <p className="text-gray-500 text-sm">or click to browse (PDF, DOC, DOCX - Max 5MB)</p>
              </div>
            </div>
          </div>
        ) : (
          /* Resume Display Area */
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-800">Resume Uploaded</h4>
                    <p className="text-sm text-green-700">{resumeData.fileName}</p>
                    <p className="text-xs text-green-600">{formatFileSize(resumeData.fileSize)} • Uploaded {new Date(resumeData.uploadedAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => document.getElementById('resume-upload').click()}
                  className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Update Resume
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleResumeDownload}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Download Resume</span>
                  </>
                )}
              </button>
              
              <button
                onClick={handleResumeDelete}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    <span>Delete Resume</span>
                  </>
                )}
              </button>
            </div>

            {/* Resume Preview */}
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Resume Preview</h4>
              <div className="bg-gray-50 rounded-lg overflow-hidden">
                {resumeData.file && resumeData.resumeUrl ? (
                  <>
                    {resumeData.fileType.includes('pdf') ? (
                      <iframe
                        src={resumeData.resumeUrl}
                        className="w-full h-96 border-0"
                        title="Resume Preview"
                      />
                    ) : (
                      <div className="p-8 text-center">
                        <div className="mb-4">
                          <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <p className="text-gray-600 font-medium mb-2">{resumeData.fileName}</p>
                        <p className="text-sm text-gray-500 mb-4">
                          {resumeData.fileType.includes('word') || resumeData.fileType.includes('doc') 
                            ? 'Word document preview not available' 
                            : 'File preview not available'}
                        </p>
                        <button
                          onClick={handleResumeDownload}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Download to View
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="p-8 text-center">
                    <div className="mb-4">
                      <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <p className="text-gray-600 font-medium mb-2">No resume uploaded</p>
                    <p className="text-sm text-gray-500 mb-4">
                      Debug: File: {resumeData.file ? 'exists' : 'null'}, URL: {resumeData.resumeUrl ? 'exists' : 'null'}
                    </p>
                    <p className="text-xs text-gray-400">
                      File Name: {resumeData.fileName || 'none'}<br/>
                      File Size: {resumeData.fileSize || 0} bytes<br/>
                      File Type: {resumeData.fileType || 'none'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
