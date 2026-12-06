---
title: Asinxron ma'lumot resource()
description: resource() — yuklash, kalit, bekor qilish, server render va hydration, refresh va optimistik mutate.
---

`resource(loader, { key })` — asinxron ma'lumot uchun reaktiv quti: yuklanish holati, natija, xato va bekor qilish bitta obyektda.

```axl
<script>
import { state, resource } from '@axelon/core'
const userId = state(1)
const user = resource(async ({ key, signal }) => {
  const res = await fetch(`/api/users/${key}`, { signal })
  if (!res.ok) throw new Error(`Foydalanuvchi topilmadi (${res.status})`)
  return res.json()
}, { key: () => userId.value })
function next() { userId.value += 1 }
</script>

<template>
  <await resource="user">
    <pending><p>Yuklanmoqda…</p></pending>
    <then let:u><h2>{{ u.name }}</h2></then>
    <catch let:e><p role="alert">{{ e.message }}</p></catch>
  </await>
  <button on:click="next">Keyingisi</button>
</template>
```

## Loader

`loader({ key, signal })` — `Promise` yoki oddiy qiymat qaytaradi.

| Argument | Ma'nosi |
|---|---|
| `key` | `key()` funksiyasi qaytargan joriy qiymat |
| `signal` | Yangi yuklash boshlanganda yoki komponent yo'q qilinganda bekor qilinadi — `fetch` ga bering |

## Kalit

`key: () => …` — natijaga ta'sir qiladigan **hamma** qiymatlarni qaytarsin. Ular o'zgarganda resource o'zi qayta yuklanadi, eski so'rov bekor qilinadi:

```js
import { state, resource } from '@axelon/core'
const page = state(1)
const sort = state('new')
const posts = resource(({ key, signal }) =>
  fetch(`/api/posts?page=${key.page}&sort=${key.sort}`, { signal }).then(r => r.json()),
  { key: () => ({ page: page.value, sort: sort.value }) })
```

Kalit server va brauzer o'rtasida natijani uzatish uchun ham ishlatiladi: server yuklagan natija sahifaga yoziladi va brauzer **qayta so'ramaydi**. Batafsil: [`<await>`](/docs/syntax/await).

## Xususiyatlar va metodlar

| | |
|---|---|
| `value` | Natija yoki `undefined` (oldingi natija yangi yuklash paytida saqlanadi) |
| `status` | `'idle'` · `'pending'` · `'success'` · `'error'` |
| `pending` | Yuklanayotgan bo'lsa `true` |
| `error` | Oxirgi xato |
| `settled` | Joriy yuklash tugaganda bajariladigan `Promise` |
| `refresh()` | Shu kalit bilan qayta yuklash |
| `mutate(qiymat)` | Natijani darhol o'zgartirish (optimistik yangilash) |
| `initial` (sozlama) | Birinchi yuklashgacha qiymat |

## Optimistik yangilash

```axl
<script>
import { resource } from '@axelon/core'
const todos = resource(({ signal }) => fetch('/api/todos', { signal }).then(r => r.json()), { key: () => 'todos' })
async function add(title) {
  const temp = { id: `tmp-${Date.now()}`, title, done: false }
  todos.mutate([...(todos.value ?? []), temp])
  const res = await fetch('/api/todos', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title }) })
  if (!res.ok) todos.refresh()
}
</script>

<template>
  <button on:click="add('Yangi vazifa')">Qo'shish</button>
  <p>{{ todos.value?.length ?? 0 }} ta vazifa</p>
</template>
```

## Serverda fetch('/api/…')

Server render paytida `fetch('/api/me')` kabi **nisbiy** manzillar joriy so'rovning manziliga nisbatan ochiladi, tashrif buyuruvchining cookie'si esa faqat o'z serveringizga uzatiladi. Shu sabab login holatiga bog'liq resource'lar ham serverda to'g'ri HTML beradi. Bunday ichki so'rovlar rate limit'ga hisoblanmaydi.

## resource yoki load()

| | `load()` | `resource()` |
|---|---|---|
| Qayerda | Faqat sahifa faylida | Istalgan komponentda |
| Ishlaydi | Faqat serverda | Server va brauzerda |
| Bazaga to'g'ridan-to'g'ri | Ha | Yo'q (API orqali) |
| SEO `title` | Ha | `useHead` bilan |
| Qayta yuklash | Navigatsiyada | Kalit o'zgarganda, `refresh()` |
