import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 使用相对基路径，便于部署到任意静态服务的子路径
export default defineConfig({
  base: './',
  plugins: [react()],
})
