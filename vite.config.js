import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  build: { target: 'es2020', sourcemap: false },
  preview: {},
  server: {
    allowedHosts: ['subclavian-sincerely-shavonda.ngrok-free.dev'],
  },
});
