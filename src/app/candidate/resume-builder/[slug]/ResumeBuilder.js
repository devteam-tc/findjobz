'use client';

import { useState } from 'react';
import { FiSave, FiDownload, FiEye, FiEdit, FiChevronDown, FiFileText } from 'react-icons/fi';
import { LuFileText } from "react-icons/lu";

export default function ResumeBuilderHeader({ 
  isPreviewMode = false, 
  onTogglePreview, 
  onSave, 
  onDownload,
  isSaving = false,
  resumeTitle = "" 
}) {
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [showTemplateMenu, setShowTemplateMenu] = useState(false);

  return (
    <div className="bg-gray-100">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 pt-4 sm:pt-6">
        <header className="bg-white border border-gray-200 rounded- shadow-sm">
          <div className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
            <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl shadow-md flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2B7FFF 0%, #394B73 100%)' }}>
                <FiFileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-medium text-blue-600">Resume Builder Pro</h1>
                <p className="text-sm text-gray-500">Create your perfect resume in minutes</p>
              </div>
            </div>
            {resumeTitle && (
              <span className="text-sm text-gray-500">• {resumeTitle}</span>
            )}
          </div>
          
          <div className="flex items-center gap-3 flex-wrap justify-end">
            <button
              onClick={onTogglePreview}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isPreviewMode 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {isPreviewMode ? (
                <>
                  <FiEdit className="w-4 h-4" />
                  <span className="font-bold">Edit Mode</span>
                </>
              ) : (
                <>
                  <LuFileText className="w-4 h-4" />
                  <span className="font-bold">My Resumes</span>
                </>
              )}
            </button>
            
            <button
              onClick={onSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
            >
              <FiSave className="w-4 h-4" />
              <span className="font-bold">{isSaving ? 'Saving...' : 'Save Resume'}</span>
            </button>
            
            <div className="relative">
              <button
                onClick={() => setShowTemplateMenu(!showTemplateMenu)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors"
                style={{ backgroundColor: '#F3F3F5' }}
              >
                <div className="w-3 h-3 rounded-full" style={{ background: 'linear-gradient(90deg, #2B7FFF 0%, #9810FA 100%)' }}></div>
                <span className="font-semibold">Modern Template</span>
                <FiChevronDown className="w-4 h-4" />
              </button>
              
              {showTemplateMenu && (
                <div className="absolute right-0 top-12 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                  <button
                    onClick={() => setShowTemplateMenu(false)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-inter">Modern Template</span>
                  </button>
                  <button
                    onClick={() => setShowTemplateMenu(false)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold">Classic Template</span>
                  </button>
                  <button
                    onClick={() => setShowTemplateMenu(false)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold">Creative Template</span>
                  </button>
                </div>
              )}
            </div>
            
            <div className="relative">
              <button
                onClick={() => {
                  if (onDownload) {
                    onDownload('pdf');
                  }
                  setShowDownloadMenu(false);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <FiDownload className="w-4 h-4" />
                <span className="font-bold">Download PDF</span>
              </button>
              
              {showDownloadMenu && (
                <div className="absolute right-0 top-12 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                  <button
                    onClick={() => { 
                      if (onDownload) {
                        onDownload('pdf');
                      }
                      setShowDownloadMenu(false); 
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold">Download as PDF</span>
                  </button>
                  <button
                    onClick={() => { 
                      if (onDownload) {
                        onDownload('docx');
                      }
                      setShowDownloadMenu(false); 
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold">Download as DOCX</span>
                  </button>
                </div>
              )}
            </div>
          </div>
            </div>
          </div>
        </header>
      </div>
    </div>
  );
}
