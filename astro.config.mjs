import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

/**
 * Astro configuration.
 *
 * `SITE_URL` can be supplied at build time (Cloudflare Pages environment
 * variable) so canonical URLs and the sitemap point at the live domain.
 * The client config's `seo.siteUrl` is used as a fallback inside SEOHead.
 */
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
  output: 'static',
  compressHTML: true,
  integrations: [
    tailwind({
      // We ship our own base layer so we can set sensible accessible defaults.
      applyBaseStyles: false,
    }),
  ],
  build: {
    // Inline the (small) stylesheet so no page waits on a render-blocking CSS
    // request. Good for a static site with a handful of shared pages.
    inlineStylesheets: 'always',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
});
