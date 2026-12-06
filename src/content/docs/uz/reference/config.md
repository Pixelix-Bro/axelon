---
title: Konfiguratsiya
description: axelon.config.mjs ning barcha kalitlari — sayt, render, marshrutlar, xavfsizlik, i18n, redirects, headers, plaginlar va ilovalar.
---

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  title: 'Kulol',
  siteUrl: 'https://kulol.uz',
})
```

Fayl nomi: `axelon.config.mjs`, `.js` yoki `.ts`. Obyekt yoki funksiya eksport qilish mumkin:

```js
import { defineConfig } from '@axelon/cli/config'
export default defineConfig(({ mode }) => ({ title: mode === 'production' ? 'Kulol' : 'Kulol (dev)' }))
```

Noma'lum kalit yoki noto'g'ri qiymat — aniq xato bilan to'xtaydi. Development'da config yoki `.env` o'zgarsa, server qayta ishga tushadi.

## Sayt va SEO

| Kalit | Turi | |
|---|---|---|
| `title` | string | Sayt nomi; sahifa sarlavhalari `Sahifa · title` |
| `description` | string | Standart meta tavsif |
| `lang` | string | `<html lang>` (default `en`) |
| `siteUrl` | string | Haqiqiy domen: kanonik URL, OG, sitemap, Host ro'yxati |
| `image` | string | Standart Open Graph rasmi |
| `locale` | string | `og:locale`, masalan `uz_UZ` |
| `twitter` | string | `twitter:site`, masalan `@kulol` |

## Render va marshrutlar

| Kalit | | |
|---|---|---|
| `render` | `'ssr' \| 'ssg' \| 'csr'` | Standart rejim |
| `routes` | `{ '/blog/**': { render: 'ssg' } }` | Yo'l bo'yicha rejim |
| `i18n` | `{ locales: ['uz','en'], defaultLocale: 'uz' }` | [Ko'p tillilik](/docs/routing/i18n) |
| `redirects` | `[{ source, destination, permanent }]` | [Yo'naltirishlar](/docs/routing/redirects) |
| `headers` | `[{ source, headers: { … } }]` | Yo'l bo'yicha javob sarlavhalari |

## Server

| Kalit | Default | |
|---|---|---|
| `port` | `PORT` yoki 3000 | |
| `host` | `localhost` | |
| `allowedHosts` | `[]` | Qo'shimcha domenlar; `.kulol.uz` — subdomenlar bilan |
| `trustProxy` | `false` | `X-Forwarded-*` ga ishonish |
| `security.csrf` | `true` | |
| `security.rateLimit` | `{ windowMs: 60000, max: 300 }` | `false` — o'chirish |
| `logs` | `'split'` | `'all'` — SSR loglari terminalda ham |
| `plugins` | `[]` | [Plaginlar](/docs/server/plugins) |
| `apps` | — | `{ server, origins }` — [Ilova ↔ server](/docs/platforms/app-server) |

## Papkalar va stillar

| Kalit | Default | |
|---|---|---|
| `srcDir` | `src` | |
| `publicDir` | `public` | |
| `outDir` | `.axelon` | |
| `styles` | avtomatik `src/styles/app.*` | Global CSS/SCSS ro'yxati |
| `tailwind` | `false` | [Tailwind v4](/docs/styling/tailwind-scss) |
| `images` | `true` | `<Image>` optimizatsiyasi |

## Misol: to'liq

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  title: 'Kulol',
  description: "Qo'lda yasalgan sopol idishlar.",
  lang: 'uz',
  siteUrl: process.env.SITE_URL ?? 'http://localhost:3000',
  image: '/og.png',
  render: 'ssr',
  routes: { '/blog/**': { render: 'ssg' } },
  i18n: { locales: ['uz', 'ru'], defaultLocale: 'uz' },
  redirects: [{ source: '/shop/:slug', destination: '/products/:slug', permanent: true }],
  headers: [{ source: '/api/public/*', headers: { 'x-robots-tag': 'noindex' } }],
  trustProxy: true,
  security: { rateLimit: { windowMs: 60_000, max: 600 } },
})
```

Komponent darajasidagi `<config>` kalitlari: `name`, `render`, `title`, `description`, `image`, `robots`, `noindex`, `sitemap`, `inheritAttrs`, `hydrate`, `client` — [Config bloki](/docs/syntax/config).
