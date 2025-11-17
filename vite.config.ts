import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    // === THÊM VÀO CHO GITHUB PAGES ===
    
    // 1. Thay 'TEN_REPO_CUA_BAN' bằng tên repository của bạn
    // Ví dụ: nếu repo của bạn là github.com/username/my-app
    // thì bạn điền '/my-app/'
    base: '/Tiktokrecharge/', 
    
    // 2. Chỉ định thư mục build là 'docs'
    build: {
      outDir: 'docs'
    },
    
    // === CẤU HÌNH GỐC CỦA BẠN ===
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});