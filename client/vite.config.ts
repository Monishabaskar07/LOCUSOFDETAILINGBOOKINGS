import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const serverEnvDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '../server');

export default defineConfig(({ mode }) => {
  const { PORT } = loadEnv(mode, serverEnvDirectory, 'PORT');
  const apiTarget = `http://localhost:${PORT || '5000'}`;

  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: apiTarget,
          changeOrigin: true
        },
        '/socket.io': {
          target: apiTarget,
          ws: true
        }
      }
    }
  };
});
