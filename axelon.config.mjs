import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  title: 'Axelon',
  description: 'Axelon — web, mobile and desktop framework: .axl components, fine-grained reactivity, server rendering, routing and a secure backend.',
  lang: 'uz',
  // Uzbek at "/", English at "/en", Russian at "/ru" (pages live in src/routes/[[lang]])
  i18n: { locales: ['uz', 'en', 'ru'], defaultLocale: 'uz' },
  // set SITE_URL to the real domain when deploying (canonical URLs, Open Graph, hreflang, sitemap)
  siteUrl: process.env['SITE_URL'] ?? 'http://localhost:3000',
  render: 'ssg',
  // default social preview (Open Graph / Twitter card) for every page
  image: '/brand/og.png',
  plugins: [
    {
      name: 'head-extras',
      // saved light/dark theme applied before the first paint (an external file, allowed by the CSP) + font preloads
      transformHtml: html => html.replace(/(<meta name="viewport"[^>]*>)/i, '$1<script src="/theme.js"></script><meta name="theme-color" content="#0b0b0d"><link rel="apple-touch-icon" href="/apple-touch-icon.png">'
        + '<link rel="preload" href="/fonts/inter-400.woff" as="font" type="font/woff" crossorigin>'
        + '<link rel="preload" href="/fonts/inter-600.woff" as="font" type="font/woff" crossorigin>'
        + '<link rel="preload" href="/fonts/anton.woff" as="font" type="font/woff" crossorigin>'),
    },
  ],
})
