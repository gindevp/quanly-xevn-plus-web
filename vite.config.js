import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const certDir = path.resolve(__dirname, 'certs');
const keyFile = path.join(certDir, 'dev-key.pem');
const certFile = path.join(certDir, 'dev-cert.pem');

if (!fs.existsSync(keyFile) || !fs.existsSync(certFile)) {
  throw new Error(
    'Missing certs/dev-key.pem or certs/dev-cert.pem. Generate with mkcert (see certs/README.md).'
  );
}

// base './' để bản build chạy được ở bất kỳ thư mục nào trên server tĩnh
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    https: {
      key: fs.readFileSync(keyFile),
      cert: fs.readFileSync(certFile),
    },
    proxy: {
      '/auth': {
        target: 'http://127.0.0.1:8090',
        changeOrigin: true,
      },
      '/api': {
        target: 'http://127.0.0.1:8090',
        changeOrigin: true,
      },
      '/management': {
        target: 'http://127.0.0.1:8090',
        changeOrigin: true,
      },
    },
  },
});
