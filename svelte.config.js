import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      fallback: '404.html'
    }),
    paths: {
      base: process.env.NODE_ENV === 'production' ? '/macweb.dev' : '/macweb.dev/svelte'
    },
    // Only `$lib/...` is used for code inside src/lib, so no alias is needed for it.
    // `$styles` stays because stylesheets live outside `src/lib` and scss `@use`
    // paths get long and fragile without it.
    alias: {
      $styles: 'src/styles'
    }
  }
};

export default config;
