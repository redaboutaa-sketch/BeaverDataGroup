import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const port = Number(process.env.PORT || 5173);
// Développement local : l'API tourne à part. En production, server/index.mjs relaie /api.
const api = process.env.API_URL || 'http://127.0.0.1:8080';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  // The SSR bundle is self-contained so the production server only needs express.
  ssr: { noExternal: true },
  build: {
    outDir: path.resolve(import.meta.dirname, process.env.SSR_BUILD ? 'dist/server' : 'dist/public'),
    emptyOutDir: true,
  },
  server: { port, strictPort: true, host: '127.0.0.1', proxy: { '/api': api } },
});
