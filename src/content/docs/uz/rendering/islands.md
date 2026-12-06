---
title: Orollar (islands)
description: Asosan statik sahifada faqat kerakli komponentlarni jonlantirish — client true, visible va idle.
---

![](/docs-img/islands.svg "Statik sahifa ichida mustaqil jonlanadigan orollar")

Maqola, landing yoki hujjat sahifasi asosan statik. Unga butun ilova JS'ini yuborish shart emas — faqat "Like" tugmasi yoki izohlar bloki jonli bo'lsa bas. **Orollar** aynan shu.

## 1. Sahifani serverga qoldiring

```axl title="src/routes/article/page.axl"
<script>
import LikeButton from '../../components/LikeButton.axl'
import Comments from '../../components/Comments.axl'
</script>

<config>
{ "title": "Maqola", "client": false }
</config>

<template>
  <h1>Axelon bilan tanishuv</h1>
  <p>Uzun matn — faqat HTML…</p>
  <LikeButton :start="5" />
  <Comments />
</template>
```

## 2. Komponentni orol qiling

```axl title="src/components/LikeButton.axl"
<script>
import { state } from '@axelon/core'
const props = defineProps({ start: 0 })
const n = state(props.start)
function like() { n.value += 1 }
</script>

<config>
{ "client": true }
</config>

<template>
  <button on:click="like">♥ {{ n.value }}</button>
</template>
```

```axl title="src/components/Comments.axl"
<script>
import { resource } from '@axelon/core'
const list = resource(({ signal }) => fetch('/api/comments', { signal }).then(r => r.json()), { key: () => 'comments' })
</script>

<config>
{ "client": "visible" }
</config>

<template>
  <section>
    <h2>Izohlar</h2>
    <for each="c in list.value ?? []" key="c.id"><p>{{ c.text }}</p></for>
  </section>
</template>
```

## client qiymatlari

| Qiymat | Qachon jonlanadi |
|---|---|
| `true` | Sahifa yuklanishi bilan |
| `"visible"` | Ekranga yaqinlashganda (200px oldin) — kodi ham shunda yuklanadi |
| `"idle"` | Brauzer bo'sh qolganda |

## Natija

- Sahifa uchun umumiy ilova skripti yuborilmaydi — faqat kichik orol yuklovchisi va orollarning o'z kodi.
- Har bir orol **mustaqil** jonlanadi; biri sekin bo'lsa, boshqasini kutmaydi.
- Orol server chizgan tugmani qayta yaratmaydi — uni qabul qiladi.
- `client` belgilanmagan komponentlar sof HTML bo'lib qoladi.

## Cheklovlar

- Orolga props JSON bo'lib uzatiladi: funksiya, `state` yoki slot berib bo'lmaydi.
- Orollar o'zaro holatni faqat [global store](/docs/reactivity/stores) yoki brauzer hodisalari orqali bo'lishadi.
- Orollar faqat `{ "client": false }` sahifada ishlaydi; oddiy sahifada butun sahifa baribir jonlanadi.
