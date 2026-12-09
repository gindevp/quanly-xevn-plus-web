const ACCESS_KEY = 'xevn.accessToken';
const REFRESH_KEY = 'xevn.refreshToken';
const USER_KEY = 'xevn.authUser';

export function getAccessToken() {
  return sessionStorage.getItem(ACCESS_KEY) || '';
}

export function getRefreshToken() {
  return sessionStorage.getItem(REFRESH_KEY) || '';
}

export function getAuthUser() {
  try {
    const raw = sessionStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAuthSession({ accessToken, refreshToken, user }) {
  if (accessToken) sessionStorage.setItem(ACCESS_KEY, accessToken);
  if (refreshToken) sessionStorage.setItem(REFRESH_KEY, refreshToken);
  if (user) sessionStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuthSession() {
  sessionStorage.removeItem(ACCESS_KEY);
  sessionStorage.removeItem(REFRESH_KEY);
  sessionStorage.removeItem(USER_KEY);
}

export function isAuthenticated() {
  return Boolean(getAccessToken());
}
