---
title: "Misol: mavzu almashtirgich"
description: Yorug', qorong'i va tizim mavzusi — CSS o'zgaruvchilari, saqlash va miltillashsiz yuklash.
---

Tokenlar va miltillashsiz yuklash skripti — [Mavzular](/docs/styling/theming) sahifasida. Bu yerda uch holatli almashtirgich:

```axl title="src/components/ThemeSwitch.axl"
<script>
import { state, onMount } from '@axelon/core'

const OPTIONS = [
  { id: 'system', label: 'Tizim', icon: '◐' },
  { id: 'light', label: 'Yorug‘', icon: '☀' },
  { id: 'dark', label: 'Qorong‘i', icon: '☾' },
]
const choice = state('system')
let media

function apply() {
  const dark = choice.value === 'dark' || (choice.value === 'system' && media?.matches !== false)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
}

onMount(() => {
  media = matchMedia('(prefers-color-scheme: dark)')
  try { choice.value = localStorage.getItem('theme') ?? 'system' } catch { /* yopiq rejim */ }
  apply()
  media.addEventListener('change', apply)
  return () => media.removeEventListener('change', apply)
})

function pick(id) {
  choice.value = id
  try { id === 'system' ? localStorage.removeItem('theme') : localStorage.setItem('theme', id) } catch { /* yopiq rejim */ }
  apply()
}
</script>

<template>
  <div class="switch" role="radiogroup" aria-label="Mavzu">
    <for each="o in OPTIONS" key="o.id">
      <button role="radio" :aria-checked="choice.value === o.id" class:on="choice.value === o.id" on:click="pick(o.id)" :title="o.label">
        <span aria-hidden="true">{{ o.icon }}</span>
        <span class="sr">{{ o.label }}</span>
      </button>
    </for>
  </div>
</template>

<style scoped>
.switch { display: inline-flex; padding: 4px; gap: 2px; border-radius: 999px; background: rgba(127, 127, 127, .12); border: 1px solid rgba(127, 127, 127, .2); }
button { width: 2.2rem; height: 2.2rem; border: 0; border-radius: 999px; background: transparent; color: inherit; cursor: pointer; }
button.on { background: #ff2d20; color: #fff; box-shadow: 0 0 18px rgba(255, 45, 32, .45); }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
</style>
```

**Nimani ko'rsatadi:** serverda ham bir xil HTML chiqadi (`choice` boshlang'ichi — `'system'`), haqiqiy qiymat `onMount` da o'qiladi — hydration nomuvofiqligi yo'q. Tizim mavzusi o'zgarsa (kechqurun avtomatik qorong'i) — `change` hodisasi bilan darhol qo'llanadi; komponent yo'q qilinganda tinglovchi olib tashlanadi.
