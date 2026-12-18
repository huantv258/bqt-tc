import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' để thư mục dist mở được ở bất kỳ đâu (hosting tĩnh, thư mục con)
export default defineConfig({
  plugins: [vue()],
  base: './',
})
