import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const REACT_BASE = '/macweb.dev/react';
const REACT_DEV_PORT = 5174;

export default defineConfig(({ command }) => {
  // В dev версии различаются путями на одном порту; в production Svelte — корень.
  const SVELTE_BASE = command === 'build' ? '/macweb.dev' : '/macweb.dev/svelte';

  return {
    plugins: [
      tailwindcss(),
      sveltekit(),
      {
        name: 'dev-root-redirect',
        configureServer(server) {
          server.middlewares.use((req: any, res: any, next: () => void) => {
            if (req.url === '/' || req.url === '/index.html' || req.url === '/macweb.dev/') {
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
      port: 5173,
      strictPort: true,
      proxy: {
        [REACT_BASE]: {
          target: `http://127.0.0.1:${REACT_DEV_PORT}`,
          changeOrigin: true,
          ws: true
        }
      }
    }
  };
});
