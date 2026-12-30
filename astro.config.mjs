// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  site: 'https://laurenebeckman.com',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/blog') && !page.includes('/mockups'),
    }),
  ],

  redirects: {
    '/blog': '/',
    '/blog/first-post': '/',
    '/blog/second-post': '/',
    '/blog/third-post': '/',
    '/blog/markdown-style-guide': '/',
    '/blog/using-mdx': '/',
  },

  fonts: [
      {
          provider: fontProviders.google(),
          name: 'Playfair Display',
          cssVariable: '--font-serif',
          weights: ['400', '700'],
      },
      {
          provider: fontProviders.google(),
          name: 'Inter',
          cssVariable: '--font-sans',
          weights: ['400', '500', '600', '700'],
      },
      {
          provider: fontProviders.google(),
          name: 'Fraunces',
          cssVariable: '--font-fraunces',
          weights: ['400', '500', '600', '700'],
          styles: ['normal', 'italic'],
          fallbacks: ['Georgia', 'serif'],
      },
      {
          provider: fontProviders.google(),
          name: 'Source Serif 4',
          cssVariable: '--font-source-serif',
          weights: ['400', '600', '700'],
          styles: ['normal', 'italic'],
          fallbacks: ['Georgia', 'serif'],
      },
      {
          provider: fontProviders.google(),
          name: 'Newsreader',
          cssVariable: '--font-newsreader',
          weights: ['400', '500', '600', '700'],
          styles: ['normal', 'italic'],
          fallbacks: ['Georgia', 'serif'],
      },
      {
          provider: fontProviders.google(),
          name: 'Outfit',
          cssVariable: '--font-outfit',
          weights: ['300', '400', '500', '600'],
          fallbacks: ['system-ui', 'sans-serif'],
      },
      {
          provider: fontProviders.google(),
          name: 'Allura',
          cssVariable: '--font-allura',
          weights: ['400'],
          styles: ['normal'],
          fallbacks: ['cursive'],
      },
      {
          provider: fontProviders.google(),
          name: 'Italianno',
          cssVariable: '--font-italianno',
          weights: ['400'],
          styles: ['normal'],
          fallbacks: ['cursive'],
      },
      {
          provider: fontProviders.google(),
          name: 'Pinyon Script',
          cssVariable: '--font-pinyon',
          weights: ['400'],
          styles: ['normal'],
          fallbacks: ['cursive'],
      },
    ],

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: vercel(),
});
