import { existsSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const cvPath = fileURLToPath(new URL('./public/Melese_Tesfa_CV.pdf', import.meta.url));
const cvAvailable = existsSync(cvPath);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __CV_AVAILABLE__: JSON.stringify(cvAvailable),
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
  },
});
