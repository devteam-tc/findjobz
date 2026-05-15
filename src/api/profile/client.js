import { getApiBaseUrl } from '../../config/api.js';

export { getApiBaseUrl };

/**
 * fetch() throws TypeError / "Failed to fetch" when the request never completes
 * (server down, wrong host/port, CORS blocked, offline, etc.)
 */
export function rethrowWithNetworkHint(error) {
  const m = String(error?.message ?? '');
  const looksLikeNetworkFailure =
    m === 'Failed to fetch' ||
    /NetworkError|Network request failed|Load failed/i.test(m) ||
    (error instanceof TypeError && /fetch|network/i.test(m));
  if (looksLikeNetworkFailure) {
    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'this origin';
    throw new Error(
      `Network error: could not reach the API at ${getApiBaseUrl()}. Check the server is running, this device can reach that host and port, VPN or firewall rules, and CORS allows requests from ${origin}. (${m})`
    );
  }
  throw error;
}

const formatApiErrorBody = (errorData) => {
  if (!errorData || typeof errorData !== 'object') return '';
  if (errorData.detail && Array.isArray(errorData.detail)) {
    return errorData.detail.map((err) => {
      const field = err.loc ? err.loc.join('.') : 'field';
      return `${field}: ${err.msg}`;
    }).join(', ');
  }
  if (typeof errorData.detail === 'string') {
    return errorData.detail;
  }
  if (errorData.message != null) return String(errorData.message);
  if (errorData.error != null) return String(errorData.error);
  return '';
};

export const formatValidationError = (errorData) => {
  const msg = formatApiErrorBody(errorData);
  return msg || 'Validation error occurred';
};

export async function getErrorMessageFromResponse(response) {
  try {
    const text = await response.text();
    if (!text.trim()) return '';
    try {
      const json = JSON.parse(text);
      const msg = formatApiErrorBody(json);
      if (msg) return msg;
    } catch {
      /* not JSON */
    }
    const trimmed = text.trim();
    return trimmed.length > 500 ? `${trimmed.slice(0, 500)}…` : trimmed;
  } catch {
    return '';
  }
}

export async function rejectUnlessOk(response, endpointHintForServerErrors) {
  if (response.ok) return;
  if (response.status === 401) {
    const err = new Error('Unauthorized: Invalid or expired token');
    err.status = 401;
    throw err;
  }
  const msg = await getErrorMessageFromResponse(response);
  if (msg) {
    const err = new Error(msg);
    err.status = response.status;
    throw err;
  }
  if (response.status === 422) {
    const err = new Error('Validation error occurred');
    err.status = 422;
    throw err;
  }
  if (response.status >= 500) {
    const err = new Error(
      `Server error (${response.status}). ${endpointHintForServerErrors} Check the API server logs for details.`
    );
    err.status = response.status;
    throw err;
  }
  const err = new Error(`Request failed (${response.status})`);
  err.status = response.status;
  throw err;
}
