import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter({ fallback: '200.html' }),
    paths: {
      // В production Svelte — основная версия в корне сайта,
      // локально остаётся отдельный путь для одного порта.
      base: process.env.NODE_ENV === 'production'
        ? '/macweb.dev'
        : '/macweb.dev/svelte'
    },
    alias: {
      $styles: 'src/styles',
      $components: 'src/lib/components',
      $features: 'src/lib/features',
      $stores: 'src/lib/stores',
      $constants: 'src/lib/constants',
      $types: 'src/lib/types'
    }
  }
};

export default config;
