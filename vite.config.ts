import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const REACT_BASE = '/macweb.dev/react';
const REACT_DEV_PORT = 5174;

export default defineConfig(({ command }) => {
  const SVELTE_BASE = command === 'build' ? '/macweb.dev' : '/macweb.dev/svelte';

  return {
    plugins: [
      tailwindcss(),
      sveltekit(),
      {
        name: 'dev-root-redirect',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const url = req.originalUrl ?? '';
            if (
              url === '/' ||
              url === '/index.html' ||
              url === '/macweb.dev' ||
              url === '/macweb.dev/'
            ) {
              res.statusCode = 302;
              res.setHeader('Location', `${SVELTE_BASE}/`);
              res.end();
              return;
            }
            next();
          });
        }
      }
    ],
    build: {
      target: 'esnext',
      cssMinify: true,
      sourcemap: false
    },
    server: {
      host: true,
      port: 5173,
      strictPort: true,
      proxy: {
        [REACT_BASE]: {
          target: `http://127.0.0.1:${REACT_DEV_PORT}`,
          changeOrigin: true,
          ws: true
        }
      }
    },
    preview: {
      host: true,
      port: 4173
    }
  };
});
