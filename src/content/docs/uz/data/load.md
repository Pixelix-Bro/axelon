---
title: Sahifa ma'lumoti load()
description: load() — sahifa uchun ma'lumotni serverda yuklash, argumentlar, title, parallel so'rovlar va xavfsizlik.
---

![](/docs-img/load-data.svg "load() serverda ishlaydi → natija sahifaga data prop bo'lib keladi")

`load()` — sahifa faylidan eksport qilinadigan funksiya. U **faqat serverda** ishlaydi: bazaga, maxfiy kalitlarga, fayl tizimiga to'g'ridan-to'g'ri murojaat qilish mumkin. Natija sahifaga `data` prop bo'lib keladi.

```axl title="src/routes/blog/page.axl"
<script>
export async function load({ query, signal }) {
  const page = Math.max(1, Number(query.get('page')) || 1)
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`, { signal })
  const posts = await res.json()
  return { title: 'Blog', page, posts }
}

const props = defineProps({ data: undefined })
</script>

<template>
  <h1>Blog — {{ props.data.page }}-sahifa</h1>
  <ul>
    <for each="p in props.data.posts" key="p.id"><li><a :href="`/blog/${p.id}`">{{ p.title }}</a></li></for>
  </ul>
  <a :href="`/blog?page=${props.data.page + 1}`">Keyingi</a>
</template>
```

## Argumentlar

| Argument | Ma'nosi |
|---|---|
| `params` | URL'dagi dinamik qismlar (`{ slug }`) |
| `query` | `URLSearchParams` — `?page=2` → `query.get('page')` |
| `url` | To'liq `URL` obyekti |
| `signal` | Foydalanuvchi sahifani tark etsa bekor bo'ladi — `fetch` ga bering |
| `ctx` | Server so'rovi: `ctx.cookie()`, `ctx.redirect()`, `ctx.header()`, `ctx.ip` ([Server](/docs/server/middleware)) |

## Qaytariladigan qiymat

- JSON'ga aylanadigan oddiy obyekt bo'lsin: matn, raqam, massiv, obyekt, `null`. `Date`, `Map`, klass nusxalari brauzerga oddiy qiymat bo'lib boradi.
- `title` maydoni bo'lsa — sahifa sarlavhasi: `Blog · Sayt nomi`.
- Natija HTML ichiga yoziladi va brauzerga yuboriladi. **Parol xeshi, token, ichki ID'larni qaytarmang** — faqat sahifaga kerak bo'lganini.

## Parallel so'rovlar

Bir-biriga bog'liq bo'lmagan so'rovlarni ketma-ket emas, bir vaqtda yuboring:

```js
export async function load({ params, signal }) {
  const [user, posts] = await Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`, { signal }).then(r => r.json()),
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${params.id}`, { signal }).then(r => r.json()),
  ])
  return { title: user.name, user, posts }
}
```

Yoki [PULSE](/docs/data/pulse) bilan: `parallel({ user: …, posts: … })`.

## O'z API'ingizga murojaat

`load()` ichida `fetch('/api/me')` kabi **nisbiy** manzil ishlaydi: so'rov shu serverga boradi va tashrif buyuruvchining cookie'si uzatiladi. Lekin bitta jarayon ichida HTTP orqali aylanib o'tishdan ko'ra, umumiy funksiyani to'g'ridan-to'g'ri chaqirish tezroq:

```js
// src/server/posts.js — load() ham, src/api/posts.js ham shuni import qiladi
export async function listPosts(page) { return [] }
```

## Qachon ishlaydi

| Holat | load() |
|---|---|
| Sahifa birinchi ochilganda | Serverda, HTML'dan oldin |
| Sayt ichidagi havola bosilganda | Serverda (brauzer JSON oladi) |
| [Oldindan yuklash](/docs/routing/prefetch) | Bosishdan oldin ham chaqirilishi mumkin |
| `render: 'ssg'` | Build vaqtida, har bir `entries()` uchun bir marta |

`load()` yon ta'sirsiz bo'lsin — faqat o'qish. Yozish [API marshrutlari](/docs/data/api-routes) da.

## Xatolar va yo'naltirish

- `throw new HttpError(404, '…')` → 404 sahifa ([Xatolar](/docs/routing/errors))
- `ctx.redirect('/login')` + `return null` → yo'naltirish ([Yo'naltirishlar](/docs/routing/redirects))
