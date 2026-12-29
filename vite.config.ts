import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    // three.js is only downloaded on devices that run the 3D walkthrough.
    chunkSizeWarningLimit: 1100,
    // Split the libraries into their own files so they cache separately and no single script is large.
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/, priority: 3 },
            { name: 'gsap', test: /node_modules[\\/]gsap[\\/]/, priority: 2 },
          ],
        },
      },
    },
  },
});
