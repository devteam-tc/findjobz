'use client';

import { useState } from 'react';
import { Save } from 'lucide-react';

export default function AwardsForm({
  award = null,
  onSave,
  onCancel,
  loading = false,
}) {
  const [formData, setFormData] = useState({
    title: award?.title || '',
    issuer: award?.issuer || '',
    date_received: award?.date_received || award?.date || '',
    description: award?.description || '',
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert('Please enter award title');
      return;
    }

    if (!formData.issuer.trim()) {
      alert('Please enter issuer name');
      return;
    }

    if (!formData.date_received) {
      alert('Please select date received');
      return;
    }

    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Award Title *</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Employee of the Year"
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Issuer *</label>
          <input
            type="text"
            value={formData.issuer}
            onChange={(e) => handleInputChange('issuer', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., ABC Corporation"
            disabled={loading}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Date Received *</label>
        <input
          type="date"
          value={formData.date_received}
          onChange={(e) => handleInputChange('date_received', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:max-w-xs"
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={4}
          placeholder="Brief description of the award and achievement"
          disabled={loading}
        />
      </div>

      <div className="flex flex-col-reverse gap-3 pt-4 border-t border-gray-200 sm:flex-row sm:justify-end sm:gap-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4 shrink-0" aria-hidden />
          {loading ? 'Saving...' : award ? 'Update Award' : 'Add Award'}
        </button>
      </div>
    </form>
  );
}
