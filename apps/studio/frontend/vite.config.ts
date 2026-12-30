import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  // Serve index.html for direct navigations and refreshes on client-side routes.
  appType: 'spa',
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 3001,
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 3001,
    strictPort: true,
  },
});
