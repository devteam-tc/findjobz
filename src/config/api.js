/**
 * Resolve API base URL at request time (not at module load).
 *
 * Browser: same-origin prefix (default `/api`) → Next.js `rewrites` → backend.
 * That avoids cross-origin CORS preflights on methods like DELETE with `Authorization`.
 *
 * Server (SSR / Node): direct backend origin via `BACKEND_ORIGIN` (not subject to browser CORS).
 *
 * Env:
 * - `BACKEND_ORIGIN` — backend base URL for server-side fetches (e.g. `http://192.168.0.133:8000`).
 * - `NEXT_PUBLIC_API_BROWSER_PREFIX` — optional override for browser (default `"/api"`).
 */
const DEFAULT_BACKEND_ORIGIN = 'http://192.168.0.133:8000';

export function getApiBaseUrl() {
  if (typeof window === 'undefined') {
    return process.env.BACKEND_ORIGIN || DEFAULT_BACKEND_ORIGIN;
  }
  const prefix = process.env.NEXT_PUBLIC_API_BROWSER_PREFIX;
  return prefix != null && prefix !== '' ? prefix : '/api';
}
