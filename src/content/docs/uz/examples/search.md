---
title: "Misol: jonli qidiruv"
description: Yozish bilan qidirish — debounce, bekor qilinadigan so'rovlar, URL'da holat va uch holatli natija.
---

## API

```js title="src/api/search.js"
import { v, validateQuery } from '@axelon/server'

const ITEMS = ['Toshkent', 'Samarqand', 'Buxoro', 'Xiva', 'Namangan', 'Andijon', "Farg'ona", 'Qarshi', 'Termiz', 'Nukus', 'Jizzax', 'Navoiy', 'Guliston', 'Urganch']
const Q = v.object({ q: v.string().trim().max(50).default('') })

export function GET(ctx) {
  const { q } = validateQuery(ctx, Q)
  const needle = q.toLocaleLowerCase('uz')
  return needle === '' ? [] : ITEMS.filter(x => x.toLocaleLowerCase('uz').includes(needle)).slice(0, 10)
}
```

## Sahifa

```axl title="src/routes/search/page.axl"
<script>
import { state, resource, watch } from '@axelon/core'

export function load({ query }) {
  return { title: 'Qidiruv', q: query.get('q') ?? '' }
}

const props = defineProps({ data: undefined })
const query = state(props.data.q)
const term = state(props.data.q)
let timer

// 250 ms tinchlikdan keyin qidiramiz va URL'ni yangilaymiz (ulashsa bo'ladi)
watch(() => query.value, value => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    term.value = value.trim()
    const url = value.trim() === '' ? location.pathname : `${location.pathname}?q=${encodeURIComponent(value.trim())}`
    history.replaceState(history.state, '', url)
  }, 250)
})

const results = resource(
  ({ key, signal }) => (key === '' ? [] : fetch(`/api/search?q=${encodeURIComponent(key)}`, { signal }).then(r => r.json())),
  { key: () => term.value },
)
</script>

<template>
  <section class="search">
    <h1>Shaharlar</h1>
    <input type="search" bind:value="query.value" placeholder="Shahar nomi…" aria-label="Qidiruv" autofocus />
    <p class="status" aria-live="polite">
      <if condition="results.pending">Qidirilmoqda…<else-if condition="term.value !== ''">{{ results.value?.length ?? 0 }} ta natija</else-if></if>
    </p>
    <if condition="results.error">
      <p role="alert">Xato: {{ results.error.message }}</p>
      <else>
        <ul><for each="r in results.value ?? []" key="r"><li>{{ r }}</li></for></ul>
      </else>
    </if>
  </section>
</template>

<style scoped>
.search { max-width: 30rem; margin: 3rem auto; }
input { width: 100%; padding: .8rem 1rem; border-radius: 14px; border: 1px solid rgba(255, 255, 255, .12); background: rgba(255, 255, 255, .04); color: inherit; }
input:focus { outline: none; border-color: #ff2d20; box-shadow: 0 0 0 4px rgba(255, 45, 32, .18); }
</style>
```

**Nimani ko'rsatadi:** `?q=` bilan ochilsa, natija **serverda** chiziladi (kalitli `resource`) va brauzer qayta so'ramaydi; yozish davomida eski so'rovlar avtomatik bekor qilinadi (`signal`).
