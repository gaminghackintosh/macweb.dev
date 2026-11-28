import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter({ fallback: '200.html' }),
    paths: {
      // React version lives at the site root, Svelte version in /svelte/.
      base: process.env.NODE_ENV === 'production' ? '/macweb.dev/svelte' : ''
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
