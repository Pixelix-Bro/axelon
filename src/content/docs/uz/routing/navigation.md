---
title: Navigatsiya
description: Oddiy <a> havolalari, brauzer router'i, navigate() bilan koddan o'tish, skroll, fokus va axelon:navigate hodisasi.
---

Axelon'da maxsus `<Link>` komponenti yo'q — **oddiy `<a href>`** yetarli. Brauzer router'i sayt ichidagi havolalarni o'zi ushlaydi: sahifa qayta yuklanmaydi, faqat yangi sahifaning ma'lumoti (`load()` natijasi) olinadi va kerakli qism chiziladi.

```axl
<template>
  <nav>
    <a href="/">Bosh sahifa</a>
    <a href="/blog">Blog</a>
    <a href="/blog/salom-dunyo#izohlar">Izohlar</a>
  </nav>
</template>
```

JavaScript o'chirilgan bo'lsa ham havolalar ishlaydi — oddiy sahifa o'tishi bo'ladi.

## Router qaysi havolalarni ushlamaydi

| Holat | Natija |
|---|---|
| Boshqa domen | Oddiy o'tish |
| `target="_blank"` yoki `download` | Brauzer o'zi |
| `data-reload` atributi | Sahifa to'liq qayta yuklanadi |
| Ctrl/Cmd/Shift/Alt bilan bosish, o'rta tugma | Yangi tab va h.k. — brauzer o'zi |
| Faqat `#hash` o'zgargan | Brauzer o'zi skroll qiladi |
| URL hech bir marshrutga mos emas | Oddiy o'tish (server 404 ko'rsatadi) |

```axl
<template>
  <a href="/logout" data-reload>Chiqish</a>
  <a href="/report.pdf" download>Hisobot</a>
</template>
```

## Koddan o'tish: navigate()

Forma yuborilgandan keyin yoki login'dan so'ng:

```axl
<script>
import { state, navigate } from '@axelon/core'
const email = state('')
const error = state('')
async function login() {
  const res = await fetch('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: email.value }) })
  if (!res.ok) { error.value = 'Kirish muvaffaqiyatsiz'; return }
  await navigate('/dashboard')
}
</script>

<template>
  <form on:submit.prevent="login">
    <input type="email" bind:value="email.value" required />
    <button>Kirish</button>
    <if condition="error.value"><p role="alert">{{ error.value }}</p></if>
  </form>
</template>
```

| Chaqiruv | Ma'nosi |
|---|---|
| `navigate('/path')` | Tarixga yangi yozuv qo'shib o'tadi |
| `navigate('/path', { replace: true })` | Joriy yozuvni almashtiradi ("Orqaga" eski sahifaga qaytmaydi) |
| `navigate('https://boshqa.uz')` | Boshqa domen — oddiy o'tish |

`navigate()` faqat brauzerda ishlaydi. Serverda (`load()` ichida) [`ctx.redirect()`](/docs/routing/redirects) ishlating.

## Skroll va fokus

- Yangi sahifa — tepadan boshlanadi; `#hash` bo'lsa — o'sha elementga.
- "Orqaga"/"Oldinga" — oldingi skroll joyi tiklanadi.
- Har o'tishdan keyin sahifadagi `<h1>` ga fokus o'tadi va ekran o'quvchi yangi sarlavhani e'lon qiladi — qulaylik uchun muhim. Shuning uchun har sahifada bitta `<h1>` bo'lsin.

## axelon:navigate hodisasi

Analitika yoki boshqa skriptlar uchun har bir ichki o'tishdan keyin `window` da hodisa chiqadi:

```js
addEventListener('axelon:navigate', e => {
  console.log('Sahifa:', e.detail.path, 'vaqt:', Math.round(e.detail.ms), 'ms')
})
```

Birinchi sahifa yuklanishi bu hodisani chiqarmaydi — u odatiy `load` hodisasi.
