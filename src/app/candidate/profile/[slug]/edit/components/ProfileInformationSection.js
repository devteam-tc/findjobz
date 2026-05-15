'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  getCandidateProfile,
  createCandidateProfile,
  updateCandidateProfile,
} from '@/api/profile';

const inputClass =
  'w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500';

const emptyForm = () => ({
  date_of_birth: '',
  gender: '',
  nationality_country_code: '',
  headline: '',
  professional_summary: '',
  address_line_1: '',
  address_line_2: '',
  city: '',
  region: '',
  total_experience: '',
  relevant_experience: '',
  postal_code: '',
  country_code: '',
  requires_work_authorization: false,
  work_authorization_type: '',
  work_authorization_expiry_date: '',
  right_to_work_reference: '',
});

function formatDateInput(value) {
  if (value == null || value === '') return '';
  const s = String(value);
  return s.length >= 10 ? s.slice(0, 10) : s;
}

/** Backend date fields reject ""; omit keys when unset so FastAPI accepts the body */
function stripEmptyDateFields(payload) {
  const out = { ...payload };
  if (!out.date_of_birth || String(out.date_of_birth).trim() === '') {
    delete out.date_of_birth;
  }
  if (!out.work_authorization_expiry_date || String(out.work_authorization_expiry_date).trim() === '') {
    delete out.work_authorization_expiry_date;
  }
  return out;
}

function mapApiToForm(data) {
  if (!data) return emptyForm();
  return {
    date_of_birth: formatDateInput(data.date_of_birth),
    gender: data.gender ?? '',
    nationality_country_code: data.nationality_country_code ?? '',
    headline: data.headline ?? '',
    professional_summary: data.professional_summary ?? '',
    address_line_1: data.address_line_1 ?? '',
    address_line_2: data.address_line_2 ?? '',
    city: data.city ?? '',
    region: data.region ?? '',
    total_experience: data.total_experience ?? '',
    relevant_experience: data.relevant_experience ?? '',
    postal_code: data.postal_code ?? '',
    country_code: data.country_code ?? '',
    requires_work_authorization: Boolean(data.requires_work_authorization),
    work_authorization_type: data.work_authorization_type ?? '',
    work_authorization_expiry_date: formatDateInput(data.work_authorization_expiry_date),
    right_to_work_reference: data.right_to_work_reference ?? '',
  };
}

/** Omit empty authorization strings when not required (some backends reject "") */
function stripUnusedWorkAuthFields(payload, form) {
  const out = { ...payload };
  if (!form.requires_work_authorization) {
    if (!out.work_authorization_type || String(out.work_authorization_type).trim() === '') {
      delete out.work_authorization_type;
    }
  }
  return out;
}

function buildCreatePayload(form) {
  return stripUnusedWorkAuthFields(
    stripEmptyDateFields({
    date_of_birth: form.date_of_birth || '',
    gender: form.gender || '',
    nationality_country_code: (form.nationality_country_code || '').trim().toUpperCase(),
    headline: form.headline || '',
    professional_summary: form.professional_summary || '',
    address_line_1: form.address_line_1 || '',
    address_line_2: form.address_line_2 || '',
    city: form.city || '',
    region: form.region || '',
    total_experience: form.total_experience || '',
    relevant_experience: form.relevant_experience || '',
    postal_code: form.postal_code || '',
    country_code: (form.country_code || '').trim().toUpperCase(),
    requires_work_authorization: !!form.requires_work_authorization,
    work_authorization_type: form.work_authorization_type || '',
    work_authorization_expiry_date: form.work_authorization_expiry_date || '',
    right_to_work_reference: form.right_to_work_reference || '',
    }),
    form
  );
}

function buildUpdatePayload(form) {
  return stripUnusedWorkAuthFields(
    stripEmptyDateFields({
    date_of_birth: form.date_of_birth || '',
    gender: form.gender || '',
    nationality_country_code: (form.nationality_country_code || '').trim().toUpperCase(),
    headline: form.headline || '',
    professional_summary: form.professional_summary || '',
    address_line_1: form.address_line_1 || '',
    address_line_2: form.address_line_2 || '',
    city: form.city || '',
    region: form.region || '',
    postal_code: form.postal_code || '',
    country_code: (form.country_code || '').trim().toUpperCase(),
    requires_work_authorization: !!form.requires_work_authorization,
    work_authorization_type: form.work_authorization_type || '',
    work_authorization_expiry_date: form.work_authorization_expiry_date || '',
    right_to_work_reference: form.right_to_work_reference || '',
    }),
    form
  );
}

const ISO_COUNTRY_CODE = /^[A-Z]{2,3}$/;

/** Client-side checks before POST/PUT — bad values often trigger generic 500 from the API */
function validateProfileForm(form) {
  const nat = (form.nationality_country_code || '').trim().toUpperCase();
  const cc = (form.country_code || '').trim().toUpperCase();
  if (nat && !ISO_COUNTRY_CODE.test(nat)) {
    return 'Native country must be a 2- or 3-letter ISO country code (e.g. IN), not a city or full country name.';
  }
  if (cc && !ISO_COUNTRY_CODE.test(cc)) {
    return 'Current country must be a 2- or 3-letter ISO code for where you live now (e.g. IN). Use City / Address for locality — not area names.';
  }
  if (!form.gender) {
    return 'Please select a gender.';
  }
  return null;
}

export default function ProfileInformationSection({ accessToken }) {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  /** No profile row yet — use POST create */
  const [isCreateMode, setIsCreateMode] = useState(true);

  const loadProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getCandidateProfile(accessToken);
      if (data === null) {
        setIsCreateMode(true);
        setFormData(emptyForm());
      } else {
        setIsCreateMode(false);
        setFormData(mapApiToForm(data));
      }
    } catch (err) {
      setError(err.message || 'Failed to load profile information');
      setFormData(emptyForm());
      setIsCreateMode(true);
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    if (accessToken) loadProfile();
  }, [accessToken, loadProfile]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    const validationError = validateProfileForm(formData);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);
      setError('');
      if (isCreateMode) {
        const created = await createCandidateProfile(accessToken, buildCreatePayload(formData));
        setFormData(mapApiToForm(created));
        setIsCreateMode(false);
        alert('Profile created successfully!');
      } else {
        await updateCandidateProfile(accessToken, buildUpdatePayload(formData));
        await loadProfile();
        alert('Profile information updated successfully!');
      }
    } catch (err) {
      const status = err.status;
      const message = err.message || '';

      if (isCreateMode) {
        try {
          const existing = await getCandidateProfile(accessToken);
          if (existing) {
            setIsCreateMode(false);
            setFormData(mapApiToForm(existing));
            setError('');
            alert(
              'Your profile already exists on the server. The latest details were loaded — edit if needed, then use “Update profile information”.'
            );
            return;
          }
        } catch {
          /* fall through */
        }
      }

      let displayMsg = message || 'Failed to save profile information';
      if (isCreateMode && status >= 500) {
        displayMsg = `${displayMsg} The API returned an error while creating your profile (GET still has no profile). Fix the POST handler on the server — check the uvicorn traceback.`;
      }
      setError(displayMsg);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Profile Information</h2>
        <div className="flex justify-center items-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Profile Information</h2>
        {isCreateMode ? (
          <span className="text-sm font-medium text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-lg">
            Complete this section to create your profile
          </span>
        ) : (
          <span className="text-sm text-gray-500">Edit and save to update</span>
        )}
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">{error}</div>
      )}

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date of birth</label>
            <input
              type="date"
              value={formData.date_of_birth}
              onChange={(e) => handleChange('date_of_birth', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
            <select
              value={formData.gender}
              onChange={(e) => handleChange('gender', e.target.value)}
              className={inputClass}
            >
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="non_binary">Non-binary</option>
              <option value="prefer_not_to_say">Prefer not to say</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Native country
            </label>
            <input
              type="text"
              value={formData.nationality_country_code}
              onChange={(e) => {
                const v = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3);
                handleChange('nationality_country_code', v);
              }}
              placeholder="IN"
              maxLength={3}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-gray-500">
              Country you are from (nationality / citizenship). ISO code: 2–3 letters (e.g. IN, IND).
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current country
            </label>
            <input
              type="text"
              value={formData.country_code}
              onChange={(e) => {
                const v = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3);
                handleChange('country_code', v);
              }}
              placeholder="IN"
              maxLength={3}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-gray-500">
              Country where you currently live (matches your address). ISO code: 2–3 letters — use City / Address below for street or locality.
            </p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Headline</label>
          <input
            type="text"
            value={formData.headline}
            onChange={(e) => handleChange('headline', e.target.value)}
            placeholder="Professional headline"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Professional summary</label>
          <textarea
            value={formData.professional_summary}
            onChange={(e) => handleChange('professional_summary', e.target.value)}
            rows={4}
            placeholder="Brief summary of your experience and goals"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Address line 1</label>
            <input
              type="text"
              value={formData.address_line_1}
              onChange={(e) => handleChange('address_line_1', e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Address line 2</label>
            <input
              type="text"
              value={formData.address_line_2}
              onChange={(e) => handleChange('address_line_2', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => handleChange('city', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Region / State</label>
            <input
              type="text"
              value={formData.region}
              onChange={(e) => handleChange('region', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Postal code</label>
            <input
              type="text"
              value={formData.postal_code}
              onChange={(e) => handleChange('postal_code', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Total experience</label>
            <input
              type="text"
              value={formData.total_experience}
              onChange={(e) => handleChange('total_experience', e.target.value)}
              placeholder="e.g. 5 years"
              disabled={!isCreateMode}
              title={
                isCreateMode
                  ? ''
                  : 'Total experience is set at profile creation. Contact support if it must change.'
              }
              className={`${inputClass} ${!isCreateMode ? 'bg-gray-50 text-gray-600 cursor-not-allowed' : ''}`}
            />
            {!isCreateMode && (
              <p className="mt-1 text-xs text-gray-500">Shown from your profile; update API does not change this field.</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Relevant experience</label>
            <input
              type="text"
              value={formData.relevant_experience}
              onChange={(e) => handleChange('relevant_experience', e.target.value)}
              placeholder="e.g. 3 years in role"
              disabled={!isCreateMode}
              title={
                isCreateMode
                  ? ''
                  : 'Relevant experience is set at profile creation. Contact support if it must change.'
              }
              className={`${inputClass} ${!isCreateMode ? 'bg-gray-50 text-gray-600 cursor-not-allowed' : ''}`}
            />
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Right to work</h3>
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.requires_work_authorization}
                onChange={(e) => handleChange('requires_work_authorization', e.target.checked)}
                className="text-blue-600 rounded focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">Requires work authorization</span>
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Work authorization type
                </label>
                <input
                  type="text"
                  value={formData.work_authorization_type}
                  onChange={(e) => handleChange('work_authorization_type', e.target.value)}
                  placeholder="e.g. H1-B, PR, Citizen"
                  disabled={!formData.requires_work_authorization}
                  className={`${inputClass} ${!formData.requires_work_authorization ? 'bg-gray-50' : ''}`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Work authorization expiry
                </label>
                <input
                  type="date"
                  value={formData.work_authorization_expiry_date}
                  onChange={(e) => handleChange('work_authorization_expiry_date', e.target.value)}
                  disabled={!formData.requires_work_authorization}
                  className={`${inputClass} ${!formData.requires_work_authorization ? 'bg-gray-50' : ''}`}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Right to work reference
                </label>
                <input
                  type="text"
                  value={formData.right_to_work_reference}
                  onChange={(e) => handleChange('right_to_work_reference', e.target.value)}
                  placeholder="Reference or document ID"
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={saving}
            className="px-6 py-2 text-white bg-[#0164D7] rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : isCreateMode ? 'Create profile' : 'Update profile information'}
          </button>
        </div>
      </div>
    </div>
  );
}
