import { clearAuthSession, getAccessToken } from './authStorage.js';
import { reToken } from './authApi.js';

let refreshInFlight = null;

async function refreshOnce() {
  if (!refreshInFlight) {
    refreshInFlight = reToken().finally(() => {
      refreshInFlight = null;
    });
  }
  return refreshInFlight;
}

/** fetch wrapper: Bearer + one re-token retry on 401 */
export async function apiFetch(path, options = {}) {
  const headers = new Headers(options.headers || {});
  const token = getAccessToken();
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  let res = await fetch(path, { ...options, headers });
  if (res.status !== 401) return res;

  try {
    await refreshOnce();
  } catch {
    clearAuthSession();
    return res;
  }
  const retryHeaders = new Headers(options.headers || {});
  const next = getAccessToken();
  if (next) retryHeaders.set('Authorization', `Bearer ${next}`);
  return fetch(path, { ...options, headers: retryHeaders });
}
