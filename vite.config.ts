import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { tokenUse } from './scripts/token-use'

// The site is served from the root of kachdan.com (and kachdan.github.io), so base is "/".
export default defineConfig({
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        fieldReport: path.resolve(__dirname, 'field-report/index.html'),
        designSystem: path.resolve(__dirname, 'design-system/index.html'),
        analystPlatform: path.resolve(__dirname, 'work/analyst-platform/index.html'),
        enterpriseDesignSystem: path.resolve(__dirname, 'work/enterprise-design-system/index.html'),
        designingWithAi: path.resolve(__dirname, 'work/designing-with-ai/index.html'),
        fieldReportingApp: path.resolve(__dirname, 'work/field-reporting-app/index.html'),
        recommendations: path.resolve(__dirname, 'recommendations/index.html'),
      },
    },
  },
  plugins: [react(), tailwindcss(), tokenUse(path.resolve(__dirname, 'src/flumekit'))],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
    dedupe: ['react', 'react-dom'],
  },
})
