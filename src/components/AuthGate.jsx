import React, { useState } from 'react';
import { login } from '../api/authApi.js';
import { isAuthenticated } from '../api/authStorage.js';
import './AuthGate.css';

const FEATURES = [
  { icon: 'grid_view', text: 'Bảng điều chuyển theo tuyến, lộ và khung giờ' },
  { icon: 'airline_seat_recline_normal', text: 'Đặt vé theo sơ đồ ghế từng xe' },
  { icon: 'monitoring', text: 'Báo cáo doanh thu, lượt chạy, hiệu suất đội xe' },
];

export default function AuthGate({ children }) {
  const [authed, setAuthed] = useState(() => isAuthenticated());
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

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
              <img src="logo-xe.png" alt="" />
              <span>X.E VIETNAM</span>
            </div>
          </div>

          <div className="login-brand-mid">
            <h2 className="login-headline">Hệ thống quản lý điều vận &amp; đặt vé</h2>
            <p className="login-sub">Dành cho điều hành, tổng đài và quản lý của X.E Việt Nam.</p>
            <ul className="login-features">
              {FEATURES.map((f) => (
                <li key={f.icon}>
                  <span className="login-feature-icon" aria-hidden="true">
                    <span className="ms">{f.icon}</span>
                  </span>
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="login-brand-foot">© 2026 X.E Việt Nam</div>
        </aside>

        <section className="login-panel">
          <div className="login-card">
            <h1>Đăng nhập</h1>
            <p className="login-card-hint">Dùng tài khoản do quản trị hệ thống cấp.</p>

            <form className="login-form" onSubmit={onSubmit}>
              <label className="login-field">
                <span>Tên đăng nhập</span>
                <div className="login-input">
                  <span className="ms" aria-hidden="true">
                    person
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
                  <span className="ms" aria-hidden="true">
                    lock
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
                    <span className="ms">{showPass ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </label>

              {error ? <div className="login-error">{error}</div> : null}

              <button className="login-submit" type="submit" disabled={busy}>
                <span className="ms" aria-hidden="true">
                  login
                </span>
                {busy ? 'Đang đăng nhập…' : 'Đăng nhập'}
              </button>
            </form>
          </div>
        </section>
      </div>
    );
  }

  return children;
}
