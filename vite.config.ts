import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: true, // or '0.0.0.0' to listen on all addresses
    port: 5173,
    strictPort: false,
  },
  preview: {
    host: true,
    port: 4173,
  },
});
