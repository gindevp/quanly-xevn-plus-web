import { clearAuthSession, getRefreshToken, saveAuthSession } from './authStorage.js';

export const AUTH_CHANGED_EVENT = 'xevn:auth-changed';

function notifyAuthChanged() {
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
}

/** Clear tokens and return to login shell. */
export function logout() {
  clearAuthSession();
  notifyAuthChanged();
  const base = `${window.location.origin}${window.location.pathname}${window.location.search}`;
  window.location.replace(base);
}

function pickTokens(data) {
  if (!data || typeof data !== 'object') return {};
  const accessToken = data.accessToken || data.token || data.id_token || '';
  const refreshToken = data.refreshToken || data.refresh_token || '';
  return { accessToken, refreshToken, data };
}

export async function login(username, password) {
  const res = await fetch('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(body.message || `Login failed (${res.status})`);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  const { accessToken, refreshToken, data } = pickTokens(body.data || body);
  if (!accessToken || !refreshToken) {
    throw new Error('Login response missing tokens');
  }
  saveAuthSession({
    accessToken,
    refreshToken,
    user: {
      username: data.username || username,
      staffId: data.staffId,
      role: data.role,
    },
  });
  return data;
}

export async function reToken() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    clearAuthSession();
    throw new Error('No refresh token');
  }
  const res = await fetch('/auth/re-token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    clearAuthSession();
    notifyAuthChanged();
    const err = new Error(body.message || `Re-token failed (${res.status})`);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  const { accessToken, refreshToken: nextRefresh, data } = pickTokens(body.data || body);
  if (!accessToken || !nextRefresh) {
    clearAuthSession();
    notifyAuthChanged();
    throw new Error('Re-token response missing tokens');
  }
  saveAuthSession({
    accessToken,
    refreshToken: nextRefresh,
    user: {
      username: data.username,
      staffId: data.staffId,
      role: data.role,
    },
  });
  return data;
}
