'use client';

import { useState, useEffect } from 'react';
import { Award, X } from 'lucide-react';
import { postAwards, getAwards, updateAward, deleteAward } from '@/api/profile/awards.api';
import AwardsForm from '@/components/AwardsForm';

export default function AwardsSection({ accessToken }) {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingAward, setEditingAward] = useState(null);
  const [formMountKey, setFormMountKey] = useState(0);
  const [error, setError] = useState('');

  const fetchAwards = async () => {
    try {
      setLoading(true);
      const response = await getAwards(accessToken);
      setAwards(Array.isArray(response) ? response : []);
    } catch (err) {
      setAwards([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddAward = () => {
    setEditingAward(null);
    setFormMountKey((k) => k + 1);
    setShowForm(true);
  };

  const handleEditAward = (award) => {
    setEditingAward(award);
    setFormMountKey((k) => k + 1);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingAward(null);
  };

  const handleSaveAward = async (awardData) => {
    try {
      setLoading(true);
      setError('');
      const wasEdit = !!editingAward;
      if (editingAward) {
        await updateAward(accessToken, editingAward.id, awardData);
      } else {
        await postAwards(accessToken, [awardData]);
      }

      await fetchAwards();
      setShowForm(false);
      setEditingAward(null);
      alert(wasEdit ? 'Award updated successfully!' : 'Award added successfully!');
    } catch (err) {
      setError(err.message || 'Failed to save award');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAward = async (awardId) => {
    try {
      if (!confirm('Are you sure you want to delete this award?')) {
        return;
      }

      await deleteAward(accessToken, awardId);
      await fetchAwards();
      alert('Award deleted successfully!');
    } catch (err) {
      setError(err.message || 'Failed to delete award');
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchAwards();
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
              <h3 className="text-lg font-semibold text-gray-900">Awards & Achievements</h3>
              <button
                type="button"
                onClick={handleAddAward}
                className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Award
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 min-w-0">
                <Award className="w-6 h-6 text-blue-600 shrink-0" aria-hidden />
                <h3 className="text-xl font-bold text-gray-900 truncate">
                  {editingAward ? 'Edit Award' : 'Add Award'}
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
              {Array.isArray(awards) && awards.map((award) => (
                <div key={award.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900">{award.title}</h4>
                      <p className="text-gray-600">{award.issuer}</p>
                      {(award.date || award.date_received) && (
                        <p className="text-sm text-gray-500">
                          {new Date(award.date || award.date_received).toLocaleDateString()}
                        </p>
                      )}
                      {award.description && (
                        <p className="text-sm text-gray-600 mt-2">{award.description}</p>
                      )}
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditAward(award)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteAward(award.id)}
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

              {awards.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                  <Award className="w-14 h-14 text-gray-300 mx-auto mb-4" aria-hidden />
                  <p className="text-gray-700 font-medium">No awards yet</p>
                  <p className="text-sm mt-2 text-gray-500 max-w-md mx-auto">
                    Click &quot;Add Award&quot; to showcase your achievements.
                  </p>
                  <button
                    type="button"
                    onClick={handleAddAward}
                    className="mt-6 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors gap-2"
                  >
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Award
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
            <div className="max-h-[min(85vh,920px)] overflow-y-auto overflow-x-hidden pr-1 sm:pr-2">
              <AwardsForm
                key={formMountKey}
                award={editingAward}
                onSave={handleSaveAward}
                onCancel={handleCloseForm}
                loading={loading}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
