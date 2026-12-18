import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { assetsDir: 'static', assetsInlineLimit: 0 },
  ssr: { noExternal: ['gsap', '@gsap/react', 'lenis'] }
});
