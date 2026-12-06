---
title: "Darslik: blog"
description: SSG blog — Markdown maqolalar, ro'yxat, dinamik sahifa, entries(), SEO, 404 va statik eksport.
---

Bu darslikda statik blog quramiz: maqolalar `content/posts/*.md` fayllarida, sahifalar build vaqtida yaratiladi, natija istalgan statik hostingga joylanadi.

::: steps
### Loyiha

```bash
npm create axelon@latest blog -- --yes --web static
cd blog
mkdir -p content/posts
```

### Maqolalar

Har bir maqola — sarlavha qatori va matn:

```md title="content/posts/salom-dunyo.md"
---
title: Salom, dunyo
date: 2026-12-01
summary: Birinchi maqola — blog qanday qurilgani haqida.
---

Bu **birinchi** maqola.
```

### Maqolalarni o'qiydigan modul

```js title="src/server/posts.js"
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const DIR = 'content/posts'

function parse(slug, raw) {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw)
  const meta = Object.fromEntries((m?.[1] ?? '').split('\n').filter(Boolean).map(l => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]))
  return { slug, title: meta.title ?? slug, date: meta.date ?? '', summary: meta.summary ?? '', body: (m?.[2] ?? raw).trim() }
}

export async function listPosts() {
  const files = (await readdir(DIR)).filter(f => f.endsWith('.md'))
  const posts = await Promise.all(files.map(async f => parse(f.slice(0, -3), await readFile(join(DIR, f), 'utf8'))))
  return posts.sort((a, b) => b.date.localeCompare(a.date))
}

export async function getPost(slug) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null // yo'l bilan hiyla qilib bo'lmasin
  try { return parse(slug, await readFile(join(DIR, `${slug}.md`), 'utf8')) } catch { return null }
}
```

Fayl `src/server/` da — brauzerga hech qachon tushmaydi, `node:fs` xavfsiz.

### Ro'yxat sahifasi

```axl title="src/routes/page.axl"
<script>
import { listPosts } from '../server/posts.js'

export async function load() {
  return { title: 'Blog', posts: await listPosts() }
}

const props = defineProps({ data: undefined })
</script>

<config>
{ "render": "ssg", "description": "Axelon bilan qurilgan statik blog — maqolalar va eslatmalar." }
</config>

<template>
  <h1>Blog</h1>
  <for each="p in props.data.posts" key="p.slug">
    <article class="card">
      <h2><a :href="`/blog/${p.slug}`">{{ p.title }}</a></h2>
      <time :datetime="p.date">{{ p.date }}</time>
      <p>{{ p.summary }}</p>
    </article>
    <empty><p>Hali maqola yo'q.</p></empty>
  </for>
</template>

<style scoped>
.card { padding: 1.25rem 1.5rem; margin: 1rem 0; border-radius: 18px; background: rgba(255, 255, 255, .04); border: 1px solid rgba(255, 255, 255, .08); }
time { opacity: .6; font-size: .9rem; }
</style>
```

### Maqola sahifasi

```axl title="src/routes/blog/[slug]/page.axl"
<script>
import { HttpError } from '@axelon/server'
import { useHead } from '@axelon/core'
import { listPosts, getPost } from '../../../server/posts.js'

export async function entries() {
  return (await listPosts()).map(p => ({ slug: p.slug }))
}

export async function load({ params }) {
  const post = await getPost(params.slug)
  if (post === null) throw new HttpError(404, 'Maqola topilmadi')
  return { title: post.title, post }
}

const props = defineProps({ data: undefined })
useHead(() => ({ description: props.data.post.summary, type: 'article' }))
</script>

<config>
{ "render": "ssg" }
</config>

<template>
  <article>
    <h1>{{ props.data.post.title }}</h1>
    <time :datetime="props.data.post.date">{{ props.data.post.date }}</time>
    <div class="body">{{ props.data.post.body }}</div>
    <a href="/">← Barcha maqolalar</a>
  </article>
</template>

<style scoped>
.body { white-space: pre-wrap; line-height: 1.8; margin: 2rem 0; }
</style>
```

Matn `{{ }}` bilan — xavfsiz, HTML sifatida emas. Markdown'ni HTML'ga aylantirish kerak bo'lsa, ishonchli kutubxona bilan **serverda** aylantirib, natijani `unsafe:html` bilan chiqaring ([Xom HTML](/docs/syntax/raw-html)).

### Build va eksport

```bash
npm run build          # har bir maqola uchun HTML, sitemap.xml, SEO tekshiruvi
npx axelon export dist # statik sayt
npx serve dist
```

`entries()` qaytargan har bir `slug` uchun sahifa yaratiladi va `sitemap.xml` ga qo'shiladi. Yangi maqola — yangi `.md` fayl va qayta build.
:::

## Keyin

- Teglar sahifasi: `src/routes/tags/[tag]/page.axl` + `entries()`.
- Hosting: [Statik hosting](/docs/deploy/static).
- Ko'p tillilik: [i18n](/docs/routing/i18n).
