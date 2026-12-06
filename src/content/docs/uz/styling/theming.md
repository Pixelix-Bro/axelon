---
title: Mavzular va dark rejim
description: CSS o'zgaruvchilari bilan yorug'/qorong'i mavzu, tanlovni saqlash, miltillashsiz yuklash va brend ranglari.
---

Eng sodda va tez yo'l — **CSS o'zgaruvchilari** va `<html data-theme>` atributi.

## 1. Tokenlar

```css title="src/styles/app.css"
:root {
  --bg: #0a0a0b;
  --surface: rgba(255, 255, 255, .04);
  --fg: #f4f4f5;
  --muted: #a1a1aa;
  --accent: #ff2d20;
  color-scheme: dark;
}

:root[data-theme="light"] {
  --bg: #ffffff;
  --surface: rgba(0, 0, 0, .03);
  --fg: #18181b;
  --muted: #52525b;
  --accent: #d9140b;
  color-scheme: light;
}

body { background: var(--bg); color: var(--fg); }
```

Komponentlar faqat o'zgaruvchilarni ishlatadi:

```axl
<template>
  <div class="card"><slot /></div>
</template>

<style scoped>
.card { background: var(--surface); color: var(--fg); border: 1px solid color-mix(in oklab, var(--fg) 10%, transparent); }
</style>
```

## 2. Almashtirgich

```axl title="src/components/ThemeToggle.axl"
<script>
import { state, onMount } from '@axelon/core'
const theme = state('dark')

onMount(() => {
  theme.value = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
})

function toggle() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme.value
  try { localStorage.setItem('theme', theme.value) } catch { /* yopiq rejim */ }
}
</script>

<template>
  <button on:click="toggle" :aria-label="theme.value === 'dark' ? 'Yorug‘ mavzu' : 'Qorong‘i mavzu'">
    {{ theme.value === 'dark' ? '☀' : '☾' }}
  </button>
</template>
```

## 3. Miltillashsiz yuklash

Saqlangan mavzu sahifa chizilishidan **oldin** qo'llanishi kerak, aks holda bir lahza qorong'i ko'rinib, keyin yorug'ga o'tadi. Kichik skriptni `public/` ga qo'ying va `<head>` ga ulang:

```js title="public/theme.js"
try {
  const saved = localStorage.getItem('theme')
  const light = saved ? saved === 'light' : matchMedia('(prefers-color-scheme: light)').matches
  if (light) document.documentElement.dataset.theme = 'light'
} catch { /* yopiq rejim */ }
```

Uni har bir sahifaning `<head>` iga plugin orqali qo'shing (bu sayt ham aynan shunday qiladi):

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  plugins: [
    {
      name: 'theme-script',
      transformHtml: html => html.replace(/(<meta name="viewport"[^>]*>)/i, '$1<script src="/theme.js"></script>'),
    },
  ],
})
```

Skript tashqi fayl bo'lgani uchun qat'iy [CSP](/docs/server/csp) bilan mos keladi. Template ichida `<script>` yozib bo'lmaydi (`AXL1105`) — bu XSS'dan himoya.

## Axelon CSS bilan

```css
@import "axelon";
@dark class;
```

`dark:bg-zinc-900` kabi variantlar `<html class="dark">` ga qaraydi — almashtirgichda `classList.toggle('dark')` qiling.

## Brend

Bu sayt brendi: asosiy rang **qizil `#FF2D20`**, matn `#FFFFFF` / `#A1A1AA`, fon `#0A0A0B`. Glass effektlar: `backdrop-filter: blur()` + yarim shaffof fon + yupqa yorug' chegara + qizil `box-shadow`.
