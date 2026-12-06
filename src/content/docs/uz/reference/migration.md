---
title: Boshqa frameworkdan o'tish
description: React/Next.js, Vue/Nuxt va Svelte tushunchalarining Axelon'dagi muqobillari — qadamma-qadam ko'chirish.
---

## Tushunchalar jadvali

| Tushuncha | React / Next.js | Vue / Nuxt | Svelte | **Axelon** |
|---|---|---|---|---|
| Komponent fayli | `.jsx` | `.vue` | `.svelte` | `.axl` |
| Holat | `useState` | `ref` | `let` / `$state` | `state()` |
| Hisoblangan | `useMemo` | `computed` | `$derived` | `computed()` |
| Effekt | `useEffect` | `watchEffect` | `$effect` | `effect()` / `watch()` |
| Shart | `{cond && …}` | `v-if` | `{#if}` | `<if condition="…">` |
| Ro'yxat | `.map()` | `v-for` | `{#each}` | `<for each="x in xs" key="x.id">` |
| Hodisa | `onClick={f}` | `@click` | `on:click` | `on:click="f"` |
| Ikki tomonlama | — | `v-model` | `bind:value` | `bind:value` |
| Slot | `children` | `<slot>` | `<slot>` | `<slot>` / `<fill slot>` |
| Kontekst | `createContext` | `provide/inject` | `setContext` | `provide/inject` + `createToken` |
| Fayl marshrut | `app/page.tsx` | `pages/index.vue` | `+page.svelte` | `routes/page.axl` |
| Layout | `layout.tsx` | `layouts/` | `+layout.svelte` | `_layout.axl` |
| Server ma'lumoti | `async` server component / loader | `useFetch` | `+page.server.js load` | `export async function load()` |
| API | `route.ts` | `server/api` | `+server.js` | `src/api/*.js` |
| Head | `metadata` | `useHead` | `<svelte:head>` | `useHead()` / `<config>` |

## Qadamlar

1. `npm create axelon@latest` bilan yangi loyiha — eski loyihaning yonida.
2. Global CSS va `public/` fayllarini ko'chiring.
3. Eng oddiy sahifalardan boshlang: JSX → template, `useState` → `state`.
4. Ma'lumot yuklashni `load()` ga, server endpoint'larni `src/api/` ga ko'chiring.
5. Har bir ko'chirilgan sahifani `axelon build` bilan tekshiring — kompilyator noma'lum nomlar va kalitsiz ro'yxatlarni aniq ko'rsatadi.

## React'dan: misol

```axl
<script>
import { state, computed } from '@axelon/core'
// React: const [items, setItems] = useState([]); const done = useMemo(() => items.filter(i => i.done).length, [items])
const items = state([])
const done = computed(() => items.value.filter(i => i.done).length)
function add(title) { items.value = [...items.value, { id: Date.now(), title, done: false }] }
</script>

<template>
  <p>{{ done.value }} / {{ items.value.length }}</p>
  <button on:click="add('Yangi')">Qo'shish</button>
</template>
```

Farqlar: bog'liqlik ro'yxati yo'q (avtomatik kuzatiladi), komponent funksiyasi bir marta ishlaydi (har renderda emas), qiymatlar `.value` orqali.
