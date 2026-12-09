import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

// base './' để bản build chạy được ở bất kỳ thư mục nào trên server tĩnh
export default defineConfig({
  base: './',
  plugins: [react(), basicSsl()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    https: true,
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
