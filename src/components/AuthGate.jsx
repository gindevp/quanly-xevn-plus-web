import React, { useState } from 'react';
import { login } from '../api/authApi.js';
import { clearAuthSession, getAuthUser, isAuthenticated } from '../api/authStorage.js';

/** Minimal auth shell only — does not redesign app screens. */
export default function AuthGate({ children }) {
  const [authed, setAuthed] = useState(() => isAuthenticated());
  const [username, setUsername] = useState('jwtdev01');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const user = getAuthUser();

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(username.trim(), password);
      setAuthed(true);
      setPassword('');
    } catch (err) {
      setError(err.message || 'Đăng nhập thất bại');
    } finally {
      setBusy(false);
    }
  }

  function onLogout() {
    clearAuthSession();
    setAuthed(false);
  }

  if (!authed) {
    return (
      <div style={wrap}>
        <form onSubmit={onSubmit} style={card}>
          <div style={brand}>X.E Việt Nam</div>
          <p style={hint}>Đăng nhập quản lý (DEV)</p>
          <label style={label}>
            Tài khoản
            <input
              style={input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label style={label}>
            Mật khẩu
            <input
              style={input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error ? <div style={err}>{error}</div> : null}
          <button style={btn} type="submit" disabled={busy}>
            {busy ? 'Đang đăng nhập…' : 'Đăng nhập'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <>
      <div style={bar}>
        <span>
          {user?.username || 'user'}
          {user?.staffId ? ` · ${user.staffId}` : ''}
        </span>
        <button type="button" style={logoutBtn} onClick={onLogout}>
          Đăng xuất
        </button>
      </div>
      {children}
    </>
  );
}

const wrap = {
  minHeight: '100vh',
  display: 'grid',
  placeItems: 'center',
  background: 'linear-gradient(160deg, #0f2744 0%, #1c4d7a 55%, #0b1c2e 100%)',
  fontFamily: '"Be Vietnam Pro", "Segoe UI", sans-serif',
  padding: 24,
};
const card = {
  width: 'min(380px, 100%)',
  background: '#fff',
  borderRadius: 12,
  padding: '28px 24px',
  display: 'grid',
  gap: 12,
  boxShadow: '0 18px 40px rgba(0,0,0,.28)',
};
const brand = { fontSize: 28, fontWeight: 700, color: '#0f2744', letterSpacing: '-0.02em' };
const hint = { margin: 0, color: '#5b6b7c', fontSize: 14 };
const label = { display: 'grid', gap: 6, fontSize: 13, color: '#334155' };
const input = {
  border: '1px solid #cbd5e1',
  borderRadius: 8,
  padding: '10px 12px',
  fontSize: 15,
};
const btn = {
  marginTop: 4,
  border: 0,
  borderRadius: 8,
  padding: '12px 14px',
  background: '#0f2744',
  color: '#fff',
  fontWeight: 600,
  cursor: 'pointer',
};
const err = { color: '#b91c1c', fontSize: 13 };
const bar = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 12,
  padding: '8px 16px',
  background: '#0f2744',
  color: '#e2e8f0',
  fontSize: 13,
  fontFamily: '"Be Vietnam Pro", "Segoe UI", sans-serif',
};
const logoutBtn = {
  border: '1px solid #64748b',
  background: 'transparent',
  color: '#e2e8f0',
  borderRadius: 6,
  padding: '4px 10px',
  cursor: 'pointer',
};
