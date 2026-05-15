import { getApiBaseUrl } from '@/config/api';
import { rejectUnlessOk } from '@/api/profile/client';

const authJsonHeaders = (bearerToken) => ({
  Accept: 'application/json',
  'Content-Type': 'application/json',
  ...(bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {}),
});

const authAcceptHeaders = (bearerToken) => ({
  Accept: 'application/json',
  ...(bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {}),
});

/**
 * POST /sub/mfa/enroll-start
 * Empty body (same as curl `-d ''`). Requires `Authorization: Bearer <jwt_access|jwt_temp>`.
 * @param {string} bearerToken
 */
export async function postSubMfaEnrollStart(bearerToken) {
  const response = await fetch(`${getApiBaseUrl()}/sub/mfa/enroll-start`, {
    method: 'POST',
    headers: authAcceptHeaders(bearerToken),
  });
  await rejectUnlessOk(response, 'POST /sub/mfa/enroll-start');
  const text = await response.text();
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

/**
 * GET /sub/mfa/enroll-qr — may return JSON or an image blob.
 * @param {string} bearerToken
 * @returns {Promise<{ kind: 'json', data: object } | { kind: 'blob', blob: Blob, contentType: string }>}
 */
export async function getSubMfaEnrollQr(bearerToken) {
  const response = await fetch(`${getApiBaseUrl()}/sub/mfa/enroll-qr`, {
    method: 'GET',
    headers: authAcceptHeaders(bearerToken),
  });
  await rejectUnlessOk(response, 'GET /sub/mfa/enroll-qr');
  const ct = response.headers.get('content-type') || '';
  if (ct.includes('application/json')) {
    return { kind: 'json', data: await response.json() };
  }
  const blob = await response.blob();
  return { kind: 'blob', blob, contentType: ct };
}

/**
 * PATCH /sub/mfa/enroll-verify — confirm OTP after scanning enroll QR.
 * Body: `{ "otp": "string" }`. On success, call `POST /sub/mfa/login` next.
 * @param {string} bearerToken
 * @param {{ otp: string }} body
 */
export async function patchSubMfaEnrollVerify(bearerToken, { otp }) {
  const response = await fetch(`${getApiBaseUrl()}/sub/mfa/enroll-verify`, {
    method: 'PATCH',
    headers: authJsonHeaders(bearerToken),
    body: JSON.stringify({ otp: String(otp ?? '') }),
  });
  await rejectUnlessOk(response, 'PATCH /sub/mfa/enroll-verify');
  const text = await response.text();
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

/**
 * PATCH /sub/mfa/rotate-backup-codes
 * @param {string} bearerToken
 */
export async function patchSubMfaRotateBackupCodes(bearerToken) {
  const response = await fetch(`${getApiBaseUrl()}/sub/mfa/rotate-backup-codes`, {
    method: 'PATCH',
    headers: authAcceptHeaders(bearerToken),
  });
  await rejectUnlessOk(response, 'PATCH /sub/mfa/rotate-backup-codes');
  const text = await response.text();
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

/**
 * POST /sub/mfa/re-enroll-start
 * @param {string} bearerToken
 * @param {{ backup_code: string }} body
 */
export async function postSubMfaReEnrollStart(bearerToken, { backup_code }) {
  const response = await fetch(`${getApiBaseUrl()}/sub/mfa/re-enroll-start`, {
    method: 'POST',
    headers: authJsonHeaders(bearerToken),
    body: JSON.stringify({ backup_code: String(backup_code ?? '') }),
  });
  await rejectUnlessOk(response, 'POST /sub/mfa/re-enroll-start');
  const text = await response.text();
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

/**
 * GET /sub/mfa/re-enroll-qr
 * @param {string} bearerToken
 * @returns {Promise<{ kind: 'json', data: object } | { kind: 'blob', blob: Blob, contentType: string }>}
 */
export async function getSubMfaReEnrollQr(bearerToken) {
  const response = await fetch(`${getApiBaseUrl()}/sub/mfa/re-enroll-qr`, {
    method: 'GET',
    headers: authAcceptHeaders(bearerToken),
  });
  await rejectUnlessOk(response, 'GET /sub/mfa/re-enroll-qr');
  const ct = response.headers.get('content-type') || '';
  if (ct.includes('application/json')) {
    return { kind: 'json', data: await response.json() };
  }
  const blob = await response.blob();
  return { kind: 'blob', blob, contentType: ct };
}

/**
 * PATCH /sub/mfa/re-enroll-verify
 * @param {string} bearerToken
 * @param {{ otp: string }} body
 */
export async function patchSubMfaReEnrollVerify(bearerToken, { otp }) {
  const response = await fetch(`${getApiBaseUrl()}/sub/mfa/re-enroll-verify`, {
    method: 'PATCH',
    headers: authJsonHeaders(bearerToken),
    body: JSON.stringify({ otp: String(otp ?? '') }),
  });
  await rejectUnlessOk(response, 'PATCH /sub/mfa/re-enroll-verify');
  const text = await response.text();
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

/**
 * DELETE /sub/mfa/self-disable
 * @param {string} bearerToken
 * @param {{ otp: string, backup_code: string }} body
 */
export async function deleteSubMfaSelfDisable(bearerToken, { otp, backup_code }) {
  const response = await fetch(`${getApiBaseUrl()}/sub/mfa/self-disable`, {
    method: 'DELETE',
    headers: authJsonHeaders(bearerToken),
    body: JSON.stringify({
      otp: String(otp ?? ''),
      backup_code: String(backup_code ?? ''),
    }),
  });
  await rejectUnlessOk(response, 'DELETE /sub/mfa/self-disable');
  const text = await response.text();
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

/**
 * DELETE /sub/mfa/sub-disable?sub=...
 * @param {string} bearerToken
 * @param {string} sub
 */
export async function deleteSubMfaSubDisable(bearerToken, sub) {
  const q = new URLSearchParams();
  if (sub != null && sub !== '') q.set('sub', String(sub));
  const response = await fetch(`${getApiBaseUrl()}/sub/mfa/sub-disable?${q.toString()}`, {
    method: 'DELETE',
    headers: authAcceptHeaders(bearerToken),
  });
  await rejectUnlessOk(response, 'DELETE /sub/mfa/sub-disable');
  const text = await response.text();
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

/**
 * POST /sub/mfa/login — second step after password login when MFA is enabled.
 * Body schema: `{ "otp": string, "backup_code": string }` (send empty string for the unused field).
 * @param {string} bearerToken MFA challenge / interim session token from login.
 * @param {{ otp?: string, backup_code?: string }} payload
 */
export async function postSubMfaLogin(bearerToken, { otp = '', backup_code = '' } = {}) {
  const response = await fetch(`${getApiBaseUrl()}/sub/mfa/login`, {
    method: 'POST',
    headers: authJsonHeaders(bearerToken),
    body: JSON.stringify({
      otp: String(otp ?? ''),
      backup_code: String(backup_code ?? ''),
    }),
  });
  await rejectUnlessOk(response, 'POST /sub/mfa/login');
  const text = await response.text();
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}
