import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' để bản build chạy được ở bất kỳ thư mục nào trên server tĩnh
export default defineConfig({
  base: './',
  plugins: [react()],
});
