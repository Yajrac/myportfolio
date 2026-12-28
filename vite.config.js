import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Blocks inline scripts and styles in the production build.
// Not applied in development because Vite's hot reload injects both.
const contentSecurityPolicy = {
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      injectTo: 'head-prepend',
      attrs: {
        'http-equiv': 'Content-Security-Policy',
        content:
          "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self' https://formspree.io; object-src 'none'; base-uri 'self'; form-action 'none'",
      },
    },
  ],
};

export default defineConfig({
  plugins: [react(), contentSecurityPolicy],
  build: { assetsInlineLimit: 0 },
  // Wait until a file is fully saved before reloading, or the page can go blank.
  server: { watch: { awaitWriteFinish: { stabilityThreshold: 200, pollInterval: 50 } } },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './tests/setup.js',
    include: ['tests/**/*.test.{js,jsx}'],
  },
});
