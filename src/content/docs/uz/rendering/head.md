---
title: Head boshqaruvi useHead()
description: useHead() bilan title, description, Open Graph, kanonik URL, qo'shimcha meta/link teglari va JSON-LD.
---

`useHead()` — komponent ichidan `<head>` ni boshqarish. Serverda HTML'ga yoziladi, sahifalar orasida o'tganda yangilanadi va **takrorlanmaydi**.

```axl
<script>
import { useHead } from '@axelon/core'
const props = defineProps({ data: undefined })

useHead(() => ({
  title: props.data.product.name,
  description: props.data.product.summary,
  image: props.data.product.image,
  type: 'product',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: props.data.product.name,
    offers: { '@type': 'Offer', price: props.data.product.price, priceCurrency: 'UZS' },
  },
}))
</script>

<template>
  <h1>{{ props.data.product.name }}</h1>
</template>
```

Funksiya berilsa — reaktiv: ichidagi qiymatlar o'zgarsa, head ham yangilanadi.

## Maydonlar

| Maydon | Natija |
|---|---|
| `title` | `<title>` (sayt shabloni bilan) |
| `titleTemplate` | `'%s — Do‘kon'` — shablonni almashtirish |
| `description` | `meta description`, `og:description` |
| `canonical` | `<link rel="canonical">` (yo'l yoki to'liq URL) |
| `image`, `imageAlt` | `og:image`, `twitter:image` |
| `type` | `og:type` (default `website`) |
| `robots` / `noindex` | `meta robots` |
| `siteName`, `locale`, `twitterSite` | Open Graph / Twitter |
| `alternates` | `hreflang` havolalari |
| `meta` | `[{ name, content }]` yoki `[{ property, content }]` |
| `link` | `[{ rel, href, … }]` — preload, `as`, `fetchpriority` ham |
| `jsonLd` | `<script type="application/ld+json">` — xavfsiz ekranlanadi |

## Qo'shimcha teglar

```js
import { useHead } from '@axelon/core'
useHead({
  meta: [{ name: 'theme-color', content: '#ff2d20' }],
  link: [{ rel: 'preload', href: '/fonts/inter.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' }],
})
```

## Ustunlik

Bir nechta komponent `useHead` chaqirsa, qiymatlar daraxt tartibida birlashtiriladi: tashqi layout → sahifa → uning bolalari. Oddiy maydonlarda (`title`, `description`…) **keyingisi yutadi**, ya'ni layout default beradi, sahifa uni almashtiradi. `meta`, `link`, `jsonLd` ro'yxatlari qo'shiladi, takrorlar olib tashlanadi.

## Qachon nima

| Vaziyat | Usul |
|---|---|
| Doimiy sarlavha | `<config>` → `title` |
| Ma'lumotga bog'liq sarlavha | `load()` → `title` |
| Rasm, JSON-LD, maxsus teglar | `useHead` |
