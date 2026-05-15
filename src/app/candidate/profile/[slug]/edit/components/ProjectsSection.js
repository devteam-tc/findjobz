'use client';

import { useState, useEffect } from 'react';
import { FolderKanban, X, Save } from 'lucide-react';
import { createProjects, getProjects, updateProject, deleteProject } from '@/api/profile/projects.api';

export default function ProjectsSection({ accessToken }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    start_date: '',
    end_date: '',
    project_url: '',
    tech_stack: [],
  });

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await getProjects(accessToken);
      setProjects(Array.isArray(response) ? response : []);
    } catch (err) {
      setError(err.message || 'Failed to fetch projects');
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleTechStackChange = (value) => {
    const techArray = value
      .split(',')
      .map((tech) => tech.trim())
      .filter((tech) => tech !== '');
    setFormData((prev) => ({
      ...prev,
      tech_stack: techArray,
    }));
  };

  const handleAddProject = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      description: '',
      start_date: '',
      end_date: '',
      project_url: '',
      tech_stack: [],
    });
    setShowForm(true);
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setFormData({
      title: project.title || '',
      description: project.description || '',
      start_date: project.start_date || '',
      end_date: project.end_date || '',
      project_url: project.project_url || '',
      tech_stack: project.tech_stack || [],
    });
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProject(null);
  };

  const handleSaveProject = async () => {
    setError('');
    if (!formData.title || !formData.description) {
      setError('Title and description are required');
      return;
    }

    try {
      setLoading(true);

      const projectData = { ...formData };
      const wasEdit = !!editingProject;

      if (editingProject) {
        await updateProject(accessToken, editingProject.id, projectData);
      } else {
        await createProjects(accessToken, [projectData]);
      }

      await fetchProjects();
      setShowForm(false);
      setEditingProject(null);
      alert(wasEdit ? 'Project updated successfully!' : 'Project added successfully!');
    } catch (err) {
      setError(err.message || 'Failed to save project');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async (projectId) => {
    try {
      if (!confirm('Are you sure you want to delete this project?')) {
        return;
      }

      await deleteProject(accessToken, projectId);
      await fetchProjects();
      alert('Project deleted successfully!');
    } catch (err) {
      setError(err.message || 'Failed to delete project');
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchProjects();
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
              <h3 className="text-lg font-semibold text-gray-900">Projects</h3>
              <button
                type="button"
                onClick={handleAddProject}
                className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Project
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 min-w-0">
                <FolderKanban className="w-6 h-6 text-blue-600 shrink-0" aria-hidden />
                <h3 className="text-xl font-bold text-gray-900 truncate">
                  {editingProject ? 'Edit Project' : 'Add Project'}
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
              {Array.isArray(projects) && projects.map((project) => (
                <div key={project.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900">{project.title}</h4>
                      <p className="text-gray-600 mt-2">{project.description}</p>
                      {project.tech_stack && project.tech_stack.length > 0 && (
                        <div className="mt-3">
                          <p className="text-sm font-medium text-gray-700 mb-1">Tech Stack:</p>
                          <div className="flex flex-wrap gap-1">
                            {project.tech_stack.map((tech, index) => (
                              <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {project.project_url && (
                        <p className="mt-2">
                          <a
                            href={project.project_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            View Project →
                          </a>
                        </p>
                      )}
                      {project.start_date && (
                        <p className="text-sm text-gray-500 mt-2">
                          {project.start_date} - {project.end_date || 'Present'}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditProject(project)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(project.id)}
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

              {projects.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                  <FolderKanban className="w-14 h-14 text-gray-300 mx-auto mb-4" aria-hidden />
                  <p className="text-gray-700 font-medium">No projects yet</p>
                  <p className="text-sm mt-2 text-gray-500 max-w-md mx-auto">
                    Click &quot;Add Project&quot; to highlight your work.
                  </p>
                  <button
                    type="button"
                    onClick={handleAddProject}
                    className="mt-6 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors gap-2"
                  >
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Project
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
            <div className="max-h-[min(85vh,920px)] overflow-y-auto overflow-x-hidden pr-1 sm:pr-2 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g. E-commerce Website"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe your project, its purpose, and your role..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                  <input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => handleInputChange('start_date', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                  <input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => handleInputChange('end_date', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project URL</label>
                <input
                  type="url"
                  value={formData.project_url}
                  onChange={(e) => handleInputChange('project_url', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://github.com/username/project"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tech Stack</label>
                <input
                  type="text"
                  value={formData.tech_stack.join(', ')}
                  onChange={(e) => handleTechStackChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="React, Node.js, MongoDB (comma-separated)"
                />
                <p className="text-xs text-gray-500 mt-1">Enter comma-separated technologies</p>
              </div>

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
                  onClick={handleSaveProject}
                  disabled={loading}
                  className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4 shrink-0" aria-hidden />
                  {loading ? 'Saving...' : editingProject ? 'Update Project' : 'Add Project'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
