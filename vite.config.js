import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    // Capacitor で WebView から相対パスを解決できるようにする
    base: './',
    build: {
        outDir: 'dist',
    },
});
