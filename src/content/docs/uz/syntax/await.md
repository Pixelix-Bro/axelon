---
title: Asinxron ma'lumot <await>
description: resource() natijasini <await>, <pending>, <then> va <catch> bilan ko'rsatish; serverda kutish va hydration.
---

Komponent ichida tarmoqdan yoki bazadan ma'lumot kerak bo'lsa, `resource()` va `<await>` birga ishlatiladi:

```axl
<script>
import { resource } from '@axelon/core'
const user = resource(async ({ signal }) => {
  const res = await fetch('/api/me', { signal })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}, { key: () => 'me' })
</script>

<template>
  <await resource="user">
    <pending><p>Yuklanmoqda…</p></pending>
    <then let:u><p>Salom, {{ u.name }}!</p></then>
    <catch let:e><p class="error">Xato: {{ e.message }}</p></catch>
  </await>
</template>
```

| Teg | Qachon ko'rinadi | `let:` |
|---|---|---|
| `<pending>` | Ma'lumot kelguncha (birinchi yuklash) | — |
| `<then let:x>` | Muvaffaqiyatli bo'lsa | `x` — natija |
| `<catch let:e>` | Xato bo'lsa | `e` — xato obyekti |

`resource="user"` — `<script>` dagi **resource o'zgaruvchisining nomi** (ifoda emas). Uchala ichki teg ham ixtiyoriy.

## Serverda nima bo'ladi

Resource **serverda ham ishlaydi** va sahifa HTML'i tayyor ma'lumot bilan yuboriladi. Farq `key` da:

| | `key` bilan | `key` siz |
|---|---|---|
| Serverda | Yuklanadi va kutiladi | Yuklanadi va kutiladi |
| Natija brauzerga | Sahifaga yozib qo'yiladi, brauzer **qayta so'ramaydi** | Uzatilmaydi — brauzer **yana bir marta** yuklaydi |
| Kalit o'zgarsa | O'zi qayta yuklanadi | Qayta yuklanmaydi (`refresh()` bilan) |

Shuning uchun deyarli har doim `key` bering.

![](/docs-img/hydration.svg "Server natijani HTML ichida yuboradi, brauzer uni qayta so'ramasdan qabul qiladi")

::: tip Sahifa ma'lumoti uchun load()
Sahifa uchun asosiy ma'lumot (maqola, mahsulot) bo'lsa — [`load()`](/docs/data/load) qulayroq: u faqat serverda ishlaydi va SEO uchun `title` beradi. `resource` — komponent ichidagi, o'zgaruvchan yoki foydalanuvchiga bog'liq ma'lumot uchun.
:::

## Qayta yuklash va kalit

`key` ichida o'qilgan holat o'zgarsa, resource o'zi qayta yuklanadi. Oldingi so'rov `signal` orqali bekor qilinadi:

```axl
<script>
import { state, resource } from '@axelon/core'
const page = state(1)
const posts = resource(async ({ key, signal }) => {
  const res = await fetch(`/api/posts?page=${key}`, { signal })
  return res.json()
}, { key: () => page.value })
function next() { page.value += 1 }
</script>

<template>
  <await resource="posts">
    <pending><p>Yuklanmoqda…</p></pending>
    <then let:list>
      <ul><for each="p in list" key="p.id"><li>{{ p.title }}</li></for></ul>
    </then>
  </await>
  <button on:click="next">Keyingi sahifa</button>
</template>
```

Qo'lda yangilash: `posts.refresh()`. Natijani darhol o'zgartirish (optimistik yangilash): `posts.mutate(newValue)`.

## Holatni template'da tekshirish

`<await>` ishlatmasdan ham resource xususiyatlarini o'qish mumkin:

| Xususiyat | Qiymat |
|---|---|
| `user.value` | Natija yoki `undefined` |
| `user.status` | `'idle'`, `'pending'`, `'success'`, `'error'` |
| `user.pending` | Yuklanayotgan bo'lsa `true` |
| `user.error` | Xato yoki `undefined` |

```axl
<script>
import { resource } from '@axelon/core'
const stats = resource(() => fetch('/api/stats').then(r => r.json()), { key: () => 'stats' })
</script>

<template>
  <p class:muted="stats.pending">Foydalanuvchilar: {{ stats.value?.users ?? '…' }}</p>
</template>
```

Batafsil: [`resource()`](/docs/reactivity/resource).
