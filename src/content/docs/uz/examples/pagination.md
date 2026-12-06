---
title: "Misol: sahifalash"
description: Server tomonida sahifalash — load() va ?page=, SEO uchun oddiy havolalar, raqamlar oralig'i.
---

```axl title="src/routes/posts/page.axl"
<script>
import { HttpError } from '@axelon/server'

const PER_PAGE = 10
const ALL = Array.from({ length: 87 }, (_, i) => ({ id: i + 1, title: `Maqola №${i + 1}` }))

export function load({ query }) {
  const total = Math.ceil(ALL.length / PER_PAGE)
  const page = Number(query.get('page') ?? 1)
  if (!Number.isInteger(page) || page < 1 || page > total) throw new HttpError(404, 'Bunday sahifa yo‘q')
  const items = ALL.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const from = Math.max(1, page - 2)
  const pages = Array.from({ length: Math.min(5, total - from + 1) }, (_, i) => from + i)
  return { title: page === 1 ? 'Maqolalar' : `Maqolalar — ${page}-sahifa`, page, total, items, pages }
}

const props = defineProps({ data: undefined })
const href = n => (n === 1 ? '/posts' : `/posts?page=${n}`)
</script>

<template>
  <h1>{{ props.data.title }}</h1>
  <ul>
    <for each="p in props.data.items" key="p.id"><li><a :href="`/posts/${p.id}`">{{ p.title }}</a></li></for>
  </ul>

  <nav class="pager" aria-label="Sahifalar">
    <if condition="props.data.page > 1"><a :href="href(props.data.page - 1)" rel="prev">← Oldingi</a></if>
    <for each="n in props.data.pages" key="n">
      <a :href="href(n)" class:current="n === props.data.page" :aria-current="n === props.data.page ? 'page' : undefined">{{ n }}</a>
    </for>
    <if condition="props.data.page < props.data.total"><a :href="href(props.data.page + 1)" rel="next">Keyingi →</a></if>
  </nav>
</template>

<style scoped>
.pager { display: flex; gap: .4rem; flex-wrap: wrap; margin-top: 2rem; }
.pager a { padding: .4rem .8rem; border-radius: 10px; border: 1px solid rgba(255, 255, 255, .1); text-decoration: none; }
.pager a.current { background: #ff2d20; border-color: #ff2d20; color: #fff; }
</style>
```

**Nima uchun havolalar, tugma emas:** har bir sahifa o'z URL'iga ega — qidiruv tizimlari indekslaydi, ulashish va "Orqaga" ishlaydi. Brauzer router'i havolani ushlaydi va faqat yangi `load()` ma'lumotini oladi, keyingi sahifa sichqoncha olib borilganda oldindan yuklanadi. Noto'g'ri raqam (`?page=999`) — haqiqiy 404.
