 import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vite';
import path from 'node:path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
  
  // TAMBAHKAN BARIS INI UNTUK MEMAKSA URL RELATIF
  // define: {
  //   'import.meta.env.VITE_API_URL': JSON.stringify('/api'),
  //   'import.meta.env.VITE_API_BASE_URL': JSON.stringify('/api')
  // },

  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
    hmr: false,
    ws: false,
    proxy: {
      '/api':     { target: 'http://127.0.0.1:8000', changeOrigin: false },
      '/sanctum': { target: 'http://127.0.0.1:8000', changeOrigin: false },
      '/storage': { target: 'http://127.0.0.1:8000', changeOrigin: false },
      '/images': { target: 'http://127.0.0.1:8000', changeOrigin: false },
    },
  },
});