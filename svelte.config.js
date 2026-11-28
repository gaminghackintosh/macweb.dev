import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter({ fallback: '200.html' }),
    paths: {
      // Обе версии имеют свой путь и в dev, и в production.
      base: '/macweb.dev/svelte'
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
