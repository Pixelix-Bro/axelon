---
title: Yo'naltirishlar
description: Konfiguratsiyadagi redirects, load() ichida ctx.redirect(), navigate() va ochiq yo'naltirishdan himoya.
---

Uch xil yo'naltirish bor — qaysi birini tanlash vaziyatga bog'liq.

| Qayerda | Qachon |
|---|---|
| `axelon.config.mjs` → `redirects` | Doimiy qoidalar: eski URL → yangi URL |
| `load()` ichida `ctx.redirect()` | Shartli: login qilinmagan, huquq yo'q |
| Brauzerda `navigate()` | Foydalanuvchi harakatidan keyin |

## 1. Konfiguratsiyada

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  redirects: [
    { source: '/old-blog/:slug', destination: '/blog/:slug', permanent: true },
    { source: '/docs/v1/:path*', destination: '/docs/:path*', permanent: true },
    { source: '/promo', destination: '/pricing', permanent: false },
    { source: '/github', destination: 'https://github.com/axelon', permanent: false },
  ],
})
```

| Belgi | Ma'nosi |
|---|---|
| `:slug` | Bitta segment |
| `:path*` | Qolgan butun yo'l |
| `permanent: true` | **308** — qidiruv tizimlari yangi URL'ni eslab qoladi |
| `permanent: false` | **307** — vaqtinchalik |

## 2. load() ichida

```axl title="src/routes/dashboard/page.axl"
<script>
export async function load({ ctx, url }) {
  const session = ctx.cookie('session')
  if (!session) {
    ctx.redirect('/login?next=' + encodeURIComponent(url.pathname))
    return null
  }
  return { title: 'Boshqaruv paneli' }
}

const props = defineProps({ data: undefined })
</script>

<template>
  <h1>{{ props.data?.title }}</h1>
</template>
```

- Birinchi ochilishda server **302** javob beradi.
- Sayt ichidagi havola orqali kelinganda brauzer router'i yo'naltirishni o'zi bajaradi — sahifa qayta yuklanmaydi.
- `ctx.redirect()` dan keyin `return` qiling — sahifa chizilmaydi.
- Kod tanlash: `ctx.redirect('/new', 301)` — 301, 302, 303, 307, 308.

## 3. Brauzerda

```js
import { navigate } from '@axelon/core'
await navigate('/dashboard', { replace: true })
```

Batafsil: [Navigatsiya](/docs/routing/navigation).

## Ochiq yo'naltirishdan himoya

`ctx.redirect()` faqat **shu saytning** yo'llarini qabul qiladi (`/` bilan boshlanadigan, `//` emas). `?next=https://yomon.uz` kabi hiyla xato beradi. Boshqa domenga ataylab yo'naltirish:

```js
// load() ichida
ctx.redirect('https://pay.example.com/checkout', 303, { external: true })
```

`?next=` qiymatini qaytarishdan oldin ham tekshiring: `/` bilan boshlanib `//` bilan boshlanmasligi kerak.
