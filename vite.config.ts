import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createSvgSpritePlugin } from 'vite-plugin-svg-sprite';

export default defineConfig({
  // Корень проекта — папка source/ (как в Gulp-шаблоне)
  root: 'source',

  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },

  css: {
    preprocessorOptions: {
      scss: {
        // Глобальные переменные и миксины доступны во всех .scss без ручного импорта
        additionalData: '@use "./styles/common/variables.scss" as *;',
      },
    },
  },

  plugins: [
    react(),

    // SVG-спрайт из source/icons/**/*.svg → /icons/stack.svg
    createSvgSpritePlugin({
      include: '**/icons/**/*.svg',
    }),
  ],

  resolve: {
    alias: {
      // Удобные алиасы для импортов
      '@': resolve(__dirname, 'source/scripts'),
      '@styles': resolve(__dirname, 'source/styles'),
    },
  },

  server: {
    open: true,
    cors: true,
  },
});
