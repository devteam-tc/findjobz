'use client';

import { useState, useEffect } from 'react';
import { Languages } from 'lucide-react';
import { createLanguages, getLanguages, updateLanguage, deleteLanguage } from '@/api/profile/languages.api';

export default function LanguagesSection({ accessToken }) {
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchLanguages = async () => {
    try {
      setLoading(true);
      const response = await getLanguages(accessToken);
      setLanguages(Array.isArray(response) ? response : []);
    } catch (err) {
      setLanguages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddLanguage = () => {
    const newLanguage = {
      id: null,
      language: '',
      proficiency: 'beginner'
    };
    setLanguages([...languages, newLanguage]);
  };

  const handleLanguageInputChange = (index, field, value) => {
    const updatedLanguages = [...languages];
    updatedLanguages[index] = {
      ...updatedLanguages[index],
      [field]: value
    };
    setLanguages(updatedLanguages);
  };

  const handleSaveLanguage = async (index) => {
    setError('');
    const language = languages[index];

    if (!language.language) {
      setError('Language name is required');
      return;
    }

    try {
      setLoading(true);

      if (language.id) {
        await updateLanguage(accessToken, language.id, language);
      } else {
        await createLanguages(accessToken, [language]);
      }

      await fetchLanguages();
      alert('Language saved successfully!');
    } catch (err) {
      setError(err.message || 'Failed to save language');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteLanguage = async (index) => {
    try {
      const language = languages[index];
      
      if (!confirm('Are you sure you want to delete this language?')) {
        return;
      }

      if (language.id) {
        await deleteLanguage(accessToken, language.id);
      }
      
      const updatedLanguages = languages.filter((_, i) => i !== index);
      setLanguages(updatedLanguages);
      alert('Language deleted successfully!');
    } catch (err) {
      setError(err.message || 'Failed to delete language');
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchLanguages();
    }
  }, [accessToken]);

  const proficiencyLevels = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'native', label: 'Native' }
  ];

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="w-full max-w-[1200px] bg-white rounded-xl border border-gray-200 shadow-[0_4px_14px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <h3 className="text-lg font-semibold text-gray-900">Languages</h3>
          <button
            type="button"
            onClick={handleAddLanguage}
            className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Language
          </button>
        </div>

        <div className="p-5 sm:p-6">
        <div className="space-y-6">
          {Array.isArray(languages) && languages.map((language, index) => (
            <div key={index} className="border border-gray-200 rounded-xl p-6 bg-gray-50/50 shadow-sm">
              <div className="flex justify-between items-start mb-4 gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Languages className="w-5 h-5 text-blue-600 shrink-0" aria-hidden />
                  <h4 className="text-md font-medium text-gray-900">
                    {language.id ? 'Edit Language' : 'Add Language'}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteLanguage(index)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Language *</label>
                  <input
                    type="text"
                    value={language.language || ''}
                    onChange={(e) => handleLanguageInputChange(index, 'language', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. English, Spanish, French"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Proficiency Level</label>
                  <select
                    value={language.proficiency || 'beginner'}
                    onChange={(e) => handleLanguageInputChange(index, 'proficiency', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {proficiencyLevels.map((level) => (
                      <option key={level.value} value={level.value}>
                        {level.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end mt-6">
                <button
                  type="button"
                  onClick={() => handleSaveLanguage(index)}
                  disabled={loading}
                  className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Saving...' : 'Save Language'}
                </button>
              </div>
            </div>
          ))}

          {languages.length === 0 && (
            <div className="text-center py-10 text-gray-500">
              <Languages className="w-14 h-14 text-gray-300 mx-auto mb-4" aria-hidden />
              <p className="text-gray-700 font-medium">No languages yet</p>
              <p className="text-sm mt-2 text-gray-500 max-w-md mx-auto">
                Click &quot;Add Language&quot; to list the languages you speak.
              </p>
            </div>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}
