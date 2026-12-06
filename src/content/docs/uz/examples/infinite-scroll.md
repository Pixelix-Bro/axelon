---
title: "Misol: cheksiz skroll"
description: IntersectionObserver bilan pastga yetganda keyingi qismni yuklash — birinchi qism serverda, tozalash va xato holati.
---

```axl title="src/routes/feed/page.axl"
<script>
import { state, ref, onMount } from '@axelon/core'

const SIZE = 12
async function fetchPage(page, signal) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/photos?_page=${page}&_limit=${SIZE}`, { signal })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

// birinchi qism serverda — HTML darhol to'la, SEO uchun ham
export async function load({ signal }) {
  return { title: 'Lenta', first: await fetchPage(1, signal) }
}

const props = defineProps({ data: undefined })
const items = state(props.data.first)
const page = state(1)
const loading = state(false)
const finished = state(props.data.first.length < SIZE)
const error = state('')
const sentinel = ref()

async function more() {
  if (loading.value || finished.value) return
  loading.value = true
  error.value = ''
  try {
    const next = await fetchPage(page.value + 1)
    page.value += 1
    items.value = [...items.value, ...next]
    if (next.length < SIZE) finished.value = true
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

onMount(() => {
  const io = new IntersectionObserver(entries => { if (entries[0]?.isIntersecting) more() }, { rootMargin: '600px' })
  if (sentinel.value) io.observe(sentinel.value)
  return () => io.disconnect()
})
</script>

<template>
  <h1>Lenta</h1>
  <ul class="grid">
    <for each="p in items.value" key="p.id"><li><img :src="p.thumbnailUrl" :alt="p.title" width="150" height="150" loading="lazy" /></li></for>
  </ul>
  <div ref="sentinel" class="sentinel" aria-hidden="true"></div>
  <p class="status" aria-live="polite">
    <if condition="loading.value">Yuklanmoqda…<else-if condition="finished.value">Hammasi shu.</else-if></if>
  </p>
  <if condition="error.value"><p role="alert">Xato: {{ error.value }} <button on:click="more">Qayta urinish</button></p></if>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: .75rem; list-style: none; padding: 0; }
img { width: 100%; height: auto; border-radius: 12px; }
.sentinel { height: 1px; }
</style>
```

**Nimani ko'rsatadi:** `rootMargin: '600px'` — foydalanuvchi oxiriga yetmasdan oldin yuklash boshlanadi; `loading` bayrog'i ikki marta yuklashni to'xtatadi; observer `onMount` qaytargan funksiyada uziladi. CSP: rasm tashqi domendan (`img-src https:` ruxsat), lekin `fetch` brauzerdan tashqi domenga **ruxsat etilmagan** (`connect-src 'self'`) — productionda `fetchPage` ni o'z `src/api/` marshrutingizga yo'naltiring.
