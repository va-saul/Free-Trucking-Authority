import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode, isSsrBuild}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      // Only non-secret values belong here. API keys stay server-side (see /api).
      'process.env.VITE_INQUIRY_ENDPOINT': JSON.stringify(env.VITE_INQUIRY_ENDPOINT || ''),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: isSsrBuild
        ? undefined
        : {
            output: {
              manualChunks(id) {
                if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
                  return 'react-vendor';
                }
                if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
                  return 'motion-vendor';
                }
                if (id.includes('node_modules/lucide-react')) {
                  return 'icons-vendor';
                }
                if (id.includes('/src/data/')) {
                  return 'university-content';
                }
              },
            },
          },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      allowedHosts: true,
    },
    preview: {
      allowedHosts: true,
      host: '0.0.0.0',
      port: 3000,
    },
  };
});
