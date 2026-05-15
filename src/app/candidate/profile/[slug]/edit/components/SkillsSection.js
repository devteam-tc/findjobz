'use client';

import { useState, useEffect } from 'react';
import { Lightbulb, X, Save } from 'lucide-react';
import { getSkills, createSkills, updateSkills, deleteSkills } from '@/api/profile/skills.api';

export default function SkillsSection({ accessToken }) {
  const [skillsData, setSkillsData] = useState({
    id: 0,
    primary_skills: [],
    secondary_skills: [],
  });
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [newSkill, setNewSkill] = useState({
    primary_skill: '',
    secondary_skill: '',
  });
  const [editingSkill, setEditingSkill] = useState(null);
  const [editingSkillValue, setEditingSkillValue] = useState('');
  const [error, setError] = useState('');

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const response = await getSkills(accessToken);

      if (response && response.skills && Array.isArray(response.skills) && response.skills.length > 0) {
        const skills = response.skills[0];
        setSkillsData({
          id: skills.id || 0,
          primary_skills: skills.primary_skills || [],
          secondary_skills: skills.secondary_skills || [],
        });
      } else {
        setSkillsData({ id: 0, primary_skills: [], secondary_skills: [] });
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch skills');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = () => {
    setNewSkill({
      primary_skill: '',
      secondary_skill: '',
    });
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setNewSkill({ primary_skill: '', secondary_skill: '' });
  };

  const handleSaveSkill = async () => {
    setError('');
    if (!newSkill.primary_skill.trim() && !newSkill.secondary_skill.trim()) {
      setError('Please enter at least one skill');
      return;
    }

    try {
      setLoading(true);

      const updatedSkills = { ...skillsData };

      if (newSkill.primary_skill.trim()) {
        updatedSkills.primary_skills = [...updatedSkills.primary_skills, newSkill.primary_skill.trim()];
      }
      if (newSkill.secondary_skill.trim()) {
        updatedSkills.secondary_skills = [...updatedSkills.secondary_skills, newSkill.secondary_skill.trim()];
      }

      if (skillsData.id === 0) {
        await createSkills(accessToken, updatedSkills);
      } else {
        await updateSkills(accessToken, skillsData.id, updatedSkills);
      }

      await fetchSkills();
      setShowForm(false);
      setNewSkill({ primary_skill: '', secondary_skill: '' });
      alert('Skill added successfully!');
    } catch (err) {
      setError(err.message || 'Failed to save skill');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSkill = async (skillName, skillType) => {
    try {
      if (!confirm(`Are you sure you want to delete ${skillName}?`)) {
        return;
      }

      const updatedSkills = { ...skillsData };

      if (skillType === 'primary') {
        updatedSkills.primary_skills = updatedSkills.primary_skills.filter((skill) => skill !== skillName);
      } else {
        updatedSkills.secondary_skills = updatedSkills.secondary_skills.filter((skill) => skill !== skillName);
      }

      if (skillsData.id === 0) {
        await createSkills(accessToken, updatedSkills);
      } else {
        await updateSkills(accessToken, skillsData.id, updatedSkills);
      }

      await fetchSkills();
      alert('Skill deleted successfully!');
    } catch (err) {
      setError(err.message || 'Failed to delete skill');
    }
  };

  const handleDeleteAllSkills = async () => {
    try {
      if (!confirm('Are you sure you want to delete all your skills? This action cannot be undone.')) {
        return;
      }

      await deleteSkills(accessToken);
      setSkillsData({ id: 0, primary_skills: [], secondary_skills: [] });
      alert('All skills deleted successfully!');
    } catch (err) {
      setError(err.message || 'Failed to delete skills');
    }
  };

  const handleEditSkill = (skillName, skillType, index) => {
    setEditingSkill({ name: skillName, type: skillType, index });
    setEditingSkillValue(skillName);
  };

  const handleCancelEdit = () => {
    setEditingSkill(null);
    setEditingSkillValue('');
  };

  const handleUpdateSkill = async () => {
    try {
      if (!editingSkillValue.trim()) {
        setError('Please enter a skill name');
        return;
      }

      const updatedSkills = { ...skillsData };

      if (editingSkill.type === 'primary') {
        updatedSkills.primary_skills[editingSkill.index] = editingSkillValue.trim();
      } else {
        updatedSkills.secondary_skills[editingSkill.index] = editingSkillValue.trim();
      }

      await updateSkills(accessToken, skillsData.id, updatedSkills);
      await fetchSkills();
      handleCancelEdit();
      alert('Skill updated successfully!');
    } catch (err) {
      setError(err.message || 'Failed to update skill');
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchSkills();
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
              <h3 className="text-lg font-semibold text-gray-900">Skills & Expertise</h3>
              <div className="flex flex-wrap gap-3">
                {skillsData.id !== 0 && (
                  <button
                    type="button"
                    onClick={handleDeleteAllSkills}
                    disabled={loading}
                    className="px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete All
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleAddSkill}
                  disabled={loading}
                  className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Skill
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 min-w-0">
                <Lightbulb className="w-6 h-6 text-blue-600 shrink-0" aria-hidden />
                <h3 className="text-xl font-bold text-gray-900 truncate">Add Skill</h3>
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
            <div className="space-y-6">
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Primary Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {skillsData.primary_skills.map((skill, index) => (
                    <div key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {editingSkill?.name === skill && editingSkill?.type === 'primary' ? (
                        <>
                          <input
                            type="text"
                            value={editingSkillValue}
                            onChange={(e) => setEditingSkillValue(e.target.value)}
                            className="bg-white border border-blue-300 rounded px-2 py-0 text-sm w-24"
                            onKeyDown={(e) => e.key === 'Enter' && handleUpdateSkill()}
                          />
                          <button type="button" onClick={handleUpdateSkill} className="text-blue-600 hover:text-blue-800">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                          <button type="button" onClick={handleCancelEdit} className="text-blue-600 hover:text-blue-800">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </>
                      ) : (
                        <>
                          <span>{skill}</span>
                          <button type="button" onClick={() => handleEditSkill(skill, 'primary', index)} className="text-blue-600 hover:text-blue-800">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button type="button" onClick={() => handleDeleteSkill(skill, 'primary')} className="text-red-600 hover:text-red-800">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </>
                      )}
                    </div>
                  ))}
                  {skillsData.primary_skills.length === 0 && (
                    <p className="text-gray-500 text-sm">No primary skills added yet.</p>
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Secondary Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {skillsData.secondary_skills.map((skill, index) => (
                    <div key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {editingSkill?.name === skill && editingSkill?.type === 'secondary' ? (
                        <>
                          <input
                            type="text"
                            value={editingSkillValue}
                            onChange={(e) => setEditingSkillValue(e.target.value)}
                            className="bg-white border border-green-300 rounded px-2 py-0 text-sm w-24"
                            onKeyDown={(e) => e.key === 'Enter' && handleUpdateSkill()}
                          />
                          <button type="button" onClick={handleUpdateSkill} className="text-green-600 hover:text-green-800">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                          <button type="button" onClick={handleCancelEdit} className="text-green-600 hover:text-green-800">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </>
                      ) : (
                        <>
                          <span>{skill}</span>
                          <button type="button" onClick={() => handleEditSkill(skill, 'secondary', index)} className="text-green-600 hover:text-green-800">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button type="button" onClick={() => handleDeleteSkill(skill, 'secondary')} className="text-red-600 hover:text-red-800">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </>
                      )}
                    </div>
                  ))}
                  {skillsData.secondary_skills.length === 0 && (
                    <p className="text-gray-500 text-sm">No secondary skills added yet.</p>
                  )}
                </div>
              </div>

              {skillsData.primary_skills.length === 0 && skillsData.secondary_skills.length === 0 && (
                <div className="text-center py-6 text-gray-500 border border-dashed border-gray-200 rounded-lg">
                  <Lightbulb className="w-12 h-12 text-gray-300 mx-auto mb-3" aria-hidden />
                  <p className="text-sm">Add technical and soft skills to strengthen your profile.</p>
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors gap-2 text-sm"
                  >
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Skill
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
            <div className="space-y-4 max-h-[min(85vh,640px)] overflow-y-auto overflow-x-hidden pr-1 sm:pr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Primary Skill</label>
                  <input
                    type="text"
                    value={newSkill.primary_skill}
                    onChange={(e) => setNewSkill((prev) => ({ ...prev, primary_skill: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. JavaScript, React, Node.js"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Skill</label>
                  <input
                    type="text"
                    value={newSkill.secondary_skill}
                    onChange={(e) => setNewSkill((prev) => ({ ...prev, secondary_skill: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. Communication, Leadership"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-500">Enter one or both fields. At least one is required.</p>

              <div className="flex flex-col-reverse gap-3 pt-4 border-t border-gray-200 sm:flex-row sm:justify-end sm:gap-4">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveSkill}
                  disabled={loading}
                  className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4 shrink-0" aria-hidden />
                  {loading ? 'Saving...' : 'Add Skill'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
