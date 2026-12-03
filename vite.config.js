import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  build: { target: 'es2020', sourcemap: false },
  preview: {
    allowedHosts: ['subclavian-sincerely-shavonda.ngrok-free.dev', '.ngrok-free.dev', '.ngrok-free.app'],
  },
});
