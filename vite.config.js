import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    // Bundle these into the server build used by scripts/prerender.mjs (their CommonJS/ESM entry points don't load cleanly in Node).
    ssr: {
        noExternal: ['react-icons', 'framer-motion'],
    },
    server: {
        port: 3000,
        proxy: {
            '/api': {
                target: 'http://127.0.0.1:8000',
                changeOrigin: true,
            },
            '/uploads': {
                target: 'http://127.0.0.1:8000',
                changeOrigin: true,
            },
        },
    },
});
