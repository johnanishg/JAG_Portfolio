import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Served at innvosols.com/johnanishg/ via a Cloudflare Worker route.
  base: '/johnanishg/',
  build: {
    // Nest the output so the Worker's asset paths match the URL path.
    outDir: 'dist/johnanishg',
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
