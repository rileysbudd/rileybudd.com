// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://rileybudd.com',

  // Static output: `astro build` emits plain files into dist/, which Caddy
  // serves directly. If this ever needs SSR, swap to `output: 'server'` plus
  // an adapter and have Caddy reverse_proxy to the Node process instead.
  output: 'static',

  build: {
    // Emit `/about.html` rather than `/about/index.html` so Caddy's
    // `try_files {path}.html` handling gives clean URLs without redirects.
    format: 'file',
  },

  integrations: [sitemap(), mdx()],
});