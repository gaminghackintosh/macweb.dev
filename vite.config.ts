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
            const requestUrl = new URL(url, 'http://localhost');
            const pathname = requestUrl.pathname;
            if (
              pathname === '/' ||
              pathname === '/index.html' ||
              pathname === '/macweb.dev' ||
              pathname === '/macweb.dev/'
            ) {
              res.statusCode = 302;
              res.setHeader('Location', `${SVELTE_BASE}/`);
              res.end();
              return;
            }

            const acceptsHtml = req.headers.accept?.includes('text/html');
            const isInternalRequest =
              pathname.startsWith(SVELTE_BASE) ||
              pathname.startsWith(REACT_BASE) ||
              pathname.startsWith('/@') ||
              pathname.startsWith('/src/') ||
              pathname.startsWith('/node_modules/') ||
              pathname.startsWith('/__vite');

            if (acceptsHtml && !isInternalRequest && !pathname.includes('.')) {
              res.statusCode = 302;
              res.setHeader('Location', `${SVELTE_BASE}${pathname}${requestUrl.search}`);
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
