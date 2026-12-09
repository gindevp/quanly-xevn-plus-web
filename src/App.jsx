import React, { useEffect, useState } from 'react';
import { ROUTES, DEFAULT_ROUTE } from './routes.js';
import AuthGate from './components/AuthGate.jsx';

// Điều hướng bằng hash: #/Main, #/DatHopDong, ...
const current = () => decodeURIComponent((window.location.hash || '').replace(/^#\/?/, '').split(/[?#]/)[0]) || DEFAULT_ROUTE;

export default function App() {
  const [path, setPath] = useState(current);
  useEffect(() => {
    const on = () => {
      setPath(current());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const route = ROUTES[path] || ROUTES[DEFAULT_ROUTE];
  useEffect(() => {
    document.title = route.title + ' · X.E Việt Nam';
  }, [route]);
  const Screen = route.component;
  // key: mỗi lần đổi màn thì dựng lại màn với state ban đầu
  return (
    <AuthGate>
      <Screen key={path} />
    </AuthGate>
  );
}
