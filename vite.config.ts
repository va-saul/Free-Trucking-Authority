import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

// The frontend never receives secrets. Anything the browser needs is read from
// VITE_* variables (see .env.example). API calls go to /api, which is proxied
// to the Express server in development and served by it in production.
export default defineConfig(() => {
  const apiTarget = process.env.API_URL || 'http://localhost:3001';
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      // Allow the app to be previewed from any host (sandbox previews, staging subdomains, etc.)
      allowedHosts: true as const,
      hmr: process.env.DISABLE_HMR !== 'true',
      proxy: {
        '/api': {target: apiTarget, changeOrigin: true},
      },
    },
    preview: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      proxy: {
        '/api': {target: apiTarget, changeOrigin: true},
      },
    },
    build: {
      target: 'es2020',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom'],
            motion: ['motion'],
            icons: ['lucide-react'],
          },
        },
      },
    },
  };
});
