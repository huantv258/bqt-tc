import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base '/': tài nguyên luôn lấy từ gốc, để trang con như /quy-bao-tri/pccc tải đúng file
export default defineConfig({
  plugins: [vue()],
  base: '/',
})
