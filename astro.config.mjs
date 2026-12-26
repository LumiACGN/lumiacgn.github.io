import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri, satteriHeadingIdsPlugin } from '@astrojs/markdown-satteri';
import { hastHeadingAnchors } from './src/lib/hast-heading-anchors.ts';
import { hastTableWrap } from './src/lib/hast-table-wrap.ts';
import { markdownTransformers, sumiZakuraTheme } from './src/lib/shiki.mjs';

export default defineConfig({
  site: 'https://lumiacgn.github.io',
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    processor: satteri({
      hastPlugins: [satteriHeadingIdsPlugin(), hastHeadingAnchors, hastTableWrap],
    }),
    shikiConfig: {
      theme: sumiZakuraTheme,
      wrap: false,
      transformers: markdownTransformers,
    },
  },
});
