---
title: SVG va ikonkalar
description: Template ichida SVG — dinamik atributlar, gradient id'lari, ikonka komponenti va currentColor.
---

SVG template'da oddiy HTML kabi yoziladi. Kompilyator SVG ichidagi teglarni (`<svg>`, `<path>`, `<linearGradient>` …) avtomatik to'g'ri nom maydoni bilan yaratadi — `xmlns` yozish shart emas.

```axl
<script>
import { state } from '@axelon/core'
const progress = state(64)
</script>

<template>
  <svg width="120" height="120" viewBox="0 0 120 120">
    <circle cx="60" cy="60" r="52" fill="none" stroke="#27272a" stroke-width="10" />
    <circle cx="60" cy="60" r="52" fill="none" stroke="#ff3b30" stroke-width="10" stroke-linecap="round"
      :stroke-dasharray="`${progress.value * 3.27} 327`" transform="rotate(-90 60 60)" />
    <text x="60" y="66" text-anchor="middle" font-size="20" fill="currentColor">{{ progress.value }}%</text>
  </svg>
</template>
```

## camelCase teglar va atributlar

`linearGradient`, `clipPath`, `foreignObject`, `viewBox`, `preserveAspectRatio` — katta-kichik harf aynan saqlanadi va hydration paytida to'g'ri solishtiriladi.

## Noyob id: useId()

Bir sahifada komponent bir necha marta ishlatilsa, gradient `id` lari to'qnashadi. `useId()` har bir nusxa uchun noyob va server bilan brauzerda bir xil id beradi:

```axl
<script>
import { useId } from '@axelon/core'
const gid = useId('grad')
const fill = `url(#${gid})`
</script>

<template>
  <svg width="64" height="64" viewBox="0 0 64 64">
    <defs>
      <linearGradient :id="gid" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ff3b30" />
        <stop offset="1" stop-color="#7f1d1d" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="14" :fill="fill" />
  </svg>
</template>
```

## Ikonka komponenti

Ikonkalarni bitta komponentga yig'ish qulay. `stroke="currentColor"` — ikonka atrofdagi matn rangini oladi:

```axl title="src/components/Icon.axl"
<script>
import { computed } from '@axelon/core'
const ICONS = {
  check: ['m5 12 5 5 9-10'],
  close: ['M6 6l12 12M18 6 6 18'],
  search: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', 'm20 20-4-4'],
}
const props = defineProps({ name: undefined, size: 18 })
const paths = computed(() => ICONS[props.name] ?? [])
</script>

<template>
  <svg :width="props.size" :height="props.size" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <for each="d, i in paths.value" key="i"><path :d="d" /></for>
  </svg>
</template>
```

```axl
<script>
import Icon from '../components/Icon.axl'
</script>

<template>
  <button><Icon name="search" /> Qidirish</button>
</template>
```

::: tip Qulaylik
Faqat bezak bo'lgan ikonkaga `aria-hidden="true"` qo'ying. Yolg'iz ikonkali tugmaga esa `aria-label` bering: `<button aria-label="Yopish"><Icon name="close" /></button>`.
:::

## Tashqi SVG fayl

Katta yoki o'zgarmaydigan SVG'ni `public/` ga qo'yib, `<img>` bilan ulang: `<img src="/logo.svg" alt="Logo" width="120" height="32" />`. Bu holda SVG ichidagi rang `currentColor` dan foydalana olmaydi.
