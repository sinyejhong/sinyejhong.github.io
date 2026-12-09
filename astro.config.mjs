// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Card covers (first image of each item) get a smaller WebP copy for the cards at
// public/thumbs/<image path>.webp. It covers 1200 x 760 px: three times the usual card
// (about 400 px wide), 1.7 times the widest (717 px, one column on a 640-767 px screen).
function coverThumbs() {
  return {
    name: 'cover-thumbs',
    hooks: {
      'astro:config:setup': async ({ logger }) => {
        const covers = new Set(['news', 'engagements', 'gallery', 'awards'].flatMap((name) =>
          JSON.parse(fs.readFileSync(`src/data/${name}.json`, 'utf8').replace(/^\uFEFF/, '')).map((item) => item.images?.[0])));
        await Promise.all([...covers].filter((src) => /^\/images\/.*\.(jpe?g|png|webp)$/i.test(src) && !src.includes('..')).map(async (src) => {
          try {
            const from = path.join('public', src);
            const to = path.join('public/thumbs', `${src}.webp`);
            const { mtime, size } = fs.statSync(from);
            if (Math.abs((fs.statSync(to, { throwIfNoEntry: false })?.mtimeMs ?? 0) - mtime.getTime()) < 1000) return;
            fs.mkdirSync(path.dirname(to), { recursive: true });
            const out = await sharp(from)
              .rotate()
              .resize({ width: 1200, height: 760, fit: 'outside', withoutEnlargement: true })
              .keepIccProfile()
              .webp({ quality: 80 })
              .toFile(to);
            // Kept only if smaller; the original's time stamp marks it up to date (to the
            // second: some file systems round it)
            if (out.size < size) fs.utimesSync(to, mtime, mtime);
            else fs.rmSync(to);
          } catch (e) {
            logger.warn(`${src}: no thumbnail (${e})`);
          }
        }));
      },
    },
  };
}

// Alias /sitemap.xml -> /sitemap-index.xml so crawlers/tools that probe the
// conventional /sitemap.xml path still get a valid sitemap (Astro emits
// sitemap-index.xml by default). Runs after the sitemap integration.
function sitemapAlias() {
  return {
    name: 'sitemap-alias',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const from = new URL('sitemap-index.xml', dir);
        const to = new URL('sitemap.xml', dir);
        if (fs.existsSync(from)) {
          fs.copyFileSync(from, to);
          logger.info('Created sitemap.xml alias -> sitemap-index.xml');
        } else {
          logger.warn('sitemap-index.xml not found; skipped sitemap.xml alias');
        }
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://sinyejhong.github.io',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
    build: {
      // NewsCarousel's client script (about 5 KB, no imports) is inlined instead of being emitted
      // as a separate module: an external module in the middle of the page delays every script
      // after it (hero, mobile menu) until it has downloaded. Everything else keeps Vite's default.
      // The component is used on the home page only; if another page starts using it, an external
      // (cacheable) file may be the better trade-off again.
      assetsInlineLimit: (filePath) =>
        /(?:^|\/)NewsCarousel\.astro_astro_type_script_index_0_lang\.[\w-]+\.js$/.test(filePath)
          ? true
          : undefined,
    },
  },
  integrations: [coverThumbs(), sitemap(), sitemapAlias()]
});