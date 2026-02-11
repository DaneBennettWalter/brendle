import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
          server: {
        port: 3000,
        host: true,
        allowedHosts: ["b42a0ede15a0.ngrok-free.app", "brendle-LifeSized.replit.app", "brendle-lifesized.replit.app", "f331147c-6f04-4926-86dd-98803f197128-00-360tsviab85fj.worf.replit.dev", "*.replit.dev"]
    },
    };
});