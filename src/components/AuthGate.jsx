import React, { useEffect, useState } from 'react';
import { AUTH_CHANGED_EVENT, login } from '../api/authApi.js';
import { isAuthenticated } from '../api/authStorage.js';
import './AuthGate.css';

function Icon({ name }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true,
    focusable: 'false',
  };
  switch (name) {
    case 'grid':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'seat':
      return (
        <svg {...common}>
          <path
            d="M7 4.5a3 3 0 0 1 6 0V9H7V4.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 14.5V11a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v3.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M4.5 19.5h13a1.5 1.5 0 0 0 1.5-1.5v-2H5v2a1.5 1.5 0 0 0 1.5 1.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'chart':
      return (
        <svg {...common}>
          <path d="M4 19h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M6.5 15.5 10 11l3 3 4.5-6.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M16 8h2.5V10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'user':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M5.5 18.5c.8-3 3-4.75 6.5-4.75s5.7 1.75 6.5 4.75"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'lock':
      return (
        <svg {...common}>
          <rect x="5.5" y="10.5" width="13" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'eye':
      return (
        <svg {...common}>
          <path
            d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'eyeOff':
      return (
        <svg {...common}>
          <path d="M4 4.5 19.5 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M9.2 9.4A3.2 3.2 0 0 0 12 15.2c.7 0 1.3-.2 1.9-.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M6.2 6.8C4 8.3 2.5 12 2.5 12s3.5 6 9.5 6c2.1 0 3.9-.6 5.4-1.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.2 6.1C11.5 6 11.7 6 12 6c6 0 9.5 6 9.5 6a16 16 0 0 1-1.7 2.3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'login':
      return (
        <svg {...common}>
          <path d="M10 7V5.5A1.5 1.5 0 0 1 11.5 4h7A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 10 18.5V17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4 12h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M11 8.5 14.5 12 11 15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

const FEATURES = [
  { icon: 'grid', text: 'Bảng điều chuyển theo tuyến, lộ và khung giờ' },
  { icon: 'seat', text: 'Đặt vé theo sơ đồ ghế từng xe' },
  { icon: 'chart', text: 'Báo cáo doanh thu, lượt chạy, hiệu suất đội xe' },
];

export default function AuthGate({ children }) {
  const [authed, setAuthed] = useState(() => isAuthenticated());
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const sync = () => setAuthed(isAuthenticated());
    window.addEventListener(AUTH_CHANGED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(AUTH_CHANGED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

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

  if (!authed) {
    return (
      <div className="login-page">
        <aside className="login-brand" aria-label="Giới thiệu hệ thống">
          <div className="login-brand-top">
            <div className="login-logo">
              <img src="logo-xe-ngang.png" alt="X.E Vietnam" />
            </div>
          </div>

          <div className="login-brand-mid">
            <h2 className="login-headline">Hệ thống quản lý điều vận &amp; đặt vé</h2>
            <p className="login-sub">Dành cho điều hành, tổng đài và quản lý của X.E Việt Nam.</p>
            <ul className="login-features">
              {FEATURES.map((f) => (
                <li key={f.icon}>
                  <span className="login-feature-icon" aria-hidden="true">
                    <Icon name={f.icon} />
                  </span>
                  <span className="login-feature-text">{f.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="login-brand-foot">© 2026 X.E Việt Nam</div>
        </aside>

        <section className="login-panel">
          <div className="login-card">
            <div className="login-card-brand">
              <img src="logo-xe-ngang.png" alt="X.E Vietnam" />
            </div>
            <h1>Đăng nhập</h1>
            <p className="login-card-hint">Dùng tài khoản do quản trị hệ thống cấp.</p>

            <form className="login-form" onSubmit={onSubmit}>
              <label className="login-field">
                <span>Tên đăng nhập</span>
                <div className="login-input">
                  <span className="login-input-icon" aria-hidden="true">
                    <Icon name="user" />
                  </span>
                  <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    placeholder="Tên đăng nhập hoặc số điện thoại"
                    required
                  />
                </div>
              </label>

              <label className="login-field">
                <span>Mật khẩu</span>
                <div className="login-input">
                  <span className="login-input-icon" aria-hidden="true">
                    <Icon name="lock" />
                  </span>
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    placeholder="Nhập mật khẩu"
                    required
                  />
                  <button
                    type="button"
                    className="login-eye"
                    aria-label={showPass ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    onClick={() => setShowPass((v) => !v)}
                  >
                    <Icon name={showPass ? 'eyeOff' : 'eye'} />
                  </button>
                </div>
              </label>

              {error ? <div className="login-error">{error}</div> : null}

              <button className="login-submit" type="submit" disabled={busy}>
                <Icon name="login" />
                <span>{busy ? 'Đang đăng nhập…' : 'Đăng nhập'}</span>
              </button>
            </form>
          </div>
        </section>
      </div>
    );
  }

  return children;
}
