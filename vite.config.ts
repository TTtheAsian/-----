import { defineConfig } from 'vite';

// 部署到 GitHub Pages 時請設 BASE_PATH=/你的倉庫名稱/
// 例如：BASE_PATH=/ant-colony-sim/
export default defineConfig({
  root: '.',
  publicDir: 'public',
  base: process.env.BASE_PATH || './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
