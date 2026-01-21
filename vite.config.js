import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
//import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    
  ],

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react')) {
              return 'react';
            }
            if (
              id.includes('axios') ||
              id.includes('@tanstack/react-query') ||
              id.includes('react-redux')
            ) {
              return 'vendor';
            }
          }
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },

  css: {
    postcss: './postcss.config.js',
  },
});
