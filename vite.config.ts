import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // Ensure trailing slash so import.meta.env.BASE_URL becomes "/Myportfolio/"
  base: "/Myportfolio/",
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
